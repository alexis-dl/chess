import {
  ChangeDetectionStrategy,
  Component,
  DoCheck,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
} from '@angular/core';
import { ChessUtilsService } from '../../chess-game/chess-utils.service';
import { Chessboard } from '../../chess-game/chessboard.model';
import { parseFen, toFen } from '../../chess-game/fen';
import { formatMoveList } from '../../chess-game/move-list';
import { Color, toPieceName } from '../../chess-game/piece.model';
import { RulesService } from '../../chess-game/rules.service';
import { EngineQueueService } from '../../game-analysis/engine-queue.service';
import { TranslationKey } from '../../i18n/translations';
import { EngineLine } from '../../puzzles/generator/batch-engine';
import { parseUci } from '../../puzzles/puzzle-moves';
import type { LessonExercise } from '../lessons/lesson.model';

/** Depth of the engine, as opponent and as judge (endgames need depth). */
const DEPTH = 20;
/** From the player's point of view, about +3: a won position. */
const WON_CP = 300;
/** Moves the player must hold a drawn position to pass a draw exercise. */
const HOLD_MOVES = 12;
/** Moves the player has to win a won position. */
const MAX_MOVES = 40;
const OPPONENT_DELAY_MS = 300;

type Outcome = 'win' | 'draw' | 'loss';
type ExerciseState = 'thinking' | 'playing' | 'passed' | 'failed';

/**
 * An endgame exercise against Stockfish: the player plays its side, the
 * engine the other one, and judges every move of the player (a move that
 * spoils the result fails the exercise).
 */
@Component({
  selector: 'app-lesson-exercise',
  templateUrl: './lesson-exercise.component.html',
  styleUrls: ['./lesson-exercise.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class LessonExerciseComponent implements OnChanges, DoCheck, OnDestroy {
  @Input({ required: true }) exercise!: LessonExercise;
  /** Already passed before (shown, the player may play again). */
  @Input() passedBefore = false;
  @Output() passed = new EventEmitter<void>();

  chessBoard!: Chessboard;
  state: ExerciseState = 'thinking';
  /** Why the exercise ended (translation key). */
  reason: TranslationKey | null = null;
  movesText = '';

  private fullmoveNumber = 1;
  private playerMoves = 0;
  private processedPlies = 0;
  /** Incremented by each reset: late engine answers are ignored. */
  private run = 0;
  private timeout?: ReturnType<typeof setTimeout>;

  constructor(
    private rules: RulesService,
    private utils: ChessUtilsService,
    readonly engine: EngineQueueService
  ) {}

  get player(): Color {
    return this.exercise.player;
  }

  get canMove(): boolean {
    return (
      this.state === 'playing' &&
      this.chessBoard.getCurrentPlayerColor() === this.player
    );
  }

  get goalKey(): TranslationKey {
    return `exercise.goal.${this.exercise.goal}.${this.player}`;
  }

  /** A new exercise starts over (not a change of passedBefore). */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['exercise']) {
      this.reset();
    }
  }

  ngOnDestroy(): void {
    this.run++;
    clearTimeout(this.timeout);
  }

  /** Detect the player's moves on the board. */
  ngDoCheck(): void {
    const plies = this.chessBoard.getHistory().length;
    if (plies === this.processedPlies) {
      return;
    }
    this.processedPlies = plies;
    this.movesText = formatMoveList(
      this.chessBoard.getHistory(),
      this.fullmoveNumber
    )
      .map(item => item.label)
      .join(' ');
    const last = this.chessBoard.getHistory()[plies - 1];
    const mover: Color = last?.stateBefore.isWhiteTurn ? 'white' : 'black';
    if (this.state === 'playing' && mover === this.player) {
      this.playerMoves++;
      void this.afterPlayerMove();
    }
  }

  reset(): void {
    this.run++;
    clearTimeout(this.timeout);
    const { state, fullmoveNumber } = parseFen(this.exercise.fen);
    this.chessBoard = new Chessboard(this.utils, state);
    this.fullmoveNumber = fullmoveNumber;
    this.playerMoves = 0;
    this.processedPlies = 0;
    this.movesText = '';
    this.reason = null;
    this.state = 'playing';
    if (this.chessBoard.getCurrentPlayerColor() !== this.player) {
      void this.opponentMove(); // the engine moves first
    }
  }

  private async afterPlayerMove(): Promise<void> {
    const run = this.run;
    const ended = this.gameEnd();
    if (ended) {
      this.finish(ended === 'player-mates' ? 'win' : 'draw');
      return;
    }
    this.state = 'thinking';
    let lines: EngineLine[];
    try {
      lines = await this.engine.evaluate(this.fen(), DEPTH);
    } catch {
      if (run === this.run) {
        this.end('failed', 'exercise.reason.engine');
      }
      return;
    }
    if (run !== this.run) {
      return;
    }
    // the engine is to move: its score, from the player's point of view
    const outcome = this.outcome(lines[0]);
    const goal = this.exercise.goal;
    if (goal === 'win' && outcome !== 'win') {
      this.end('failed', 'exercise.reason.spoiledWin');
      return;
    }
    if (goal === 'draw' && outcome === 'loss') {
      this.end('failed', 'exercise.reason.losing');
      return;
    }
    if (goal === 'win' && this.opponentCannotWin()) {
      this.end('passed', 'exercise.reason.bareKing');
      return;
    }
    if (goal === 'win' && this.hasNewQueen()) {
      this.end('passed', 'exercise.reason.queened');
      return;
    }
    if (goal === 'draw' && this.opponentCannotWin()) {
      this.end('passed', 'exercise.reason.nothingLeft');
      return;
    }
    if (goal === 'draw' && this.playerMoves >= HOLD_MOVES) {
      this.end('passed', 'exercise.reason.held');
      return;
    }
    if (goal === 'win' && this.playerMoves >= MAX_MOVES) {
      this.end('failed', 'exercise.reason.tooSlow');
      return;
    }
    this.timeout = setTimeout(
      () => void this.opponentMove(lines[0]?.pv[0]),
      OPPONENT_DELAY_MS
    );
  }

  /** The engine plays its best move (searched now if not given). */
  private async opponentMove(move?: string): Promise<void> {
    const run = this.run;
    this.state = 'thinking';
    if (!move) {
      try {
        move = (await this.engine.evaluate(this.fen(), DEPTH))[0]?.pv[0];
      } catch {
        move = undefined;
      }
      if (run !== this.run) {
        return;
      }
    }
    if (!move) {
      this.end('failed', 'exercise.reason.engine');
      return;
    }
    const { from, to, promotion } = parseUci(move);
    const piece = promotion
      ? toPieceName(this.chessBoard.getCurrentPlayerColor(), promotion)
      : undefined;
    this.rules.playMoveWithPromotion(from, to, this.chessBoard, piece);
    // the engine's move is not the player's: not checked in ngDoCheck
    this.processedPlies = this.chessBoard.getHistory().length - 1;
    const ended = this.gameEnd();
    if (ended) {
      this.finish(ended === 'opponent-mates' ? 'loss' : 'draw');
      return;
    }
    this.state = 'playing';
  }

  /** The game is over: judge it by the exercise's goal. */
  private finish(result: Outcome): void {
    const goal = this.exercise.goal;
    if (result === 'win' && goal === 'win') {
      this.end('passed', 'exercise.reason.mate');
    } else if (result === 'draw' && goal === 'draw') {
      this.end('passed', 'exercise.reason.drawn');
    } else if (result === 'draw') {
      this.end('failed', 'exercise.reason.spoiledWin');
    } else {
      this.end('failed', 'exercise.reason.losing');
    }
  }

  private end(state: 'passed' | 'failed', reason: TranslationKey): void {
    this.state = state;
    this.reason = reason;
    if (state === 'passed') {
      this.passed.emit();
    }
  }

  private outcome(line: EngineLine | undefined): Outcome {
    if (!line) {
      return 'draw';
    }
    // the engine's point of view, reversed
    if (line.mate !== null) {
      return line.mate > 0 ? 'loss' : 'win';
    }
    const cp = -(line.cp ?? 0);
    return cp >= WON_CP ? 'win' : cp <= -WON_CP ? 'loss' : 'draw';
  }

  /** Mate or a draw on the board (stalemate, repetition, material...). */
  private gameEnd(): 'player-mates' | 'opponent-mates' | 'draw' | null {
    const board = this.chessBoard;
    if (this.rules.getAvailableMoves(board).length === 0) {
      if (!this.rules.isInCheck(board)) {
        return 'draw';
      }
      return board.getCurrentPlayerColor() === this.player
        ? 'opponent-mates'
        : 'player-mates';
    }
    return this.rules.getDrawReason(board) ? 'draw' : null;
  }

  /** The player has more queens than at the start (a pawn has queened). */
  private hasNewQueen(): boolean {
    const queen = toPieceName(this.player, 'queen');
    const count = (pieces: (string | null)[][]) =>
      pieces.flat().filter(square => square === queen).length;
    return (
      count(this.chessBoard.saveState().pieces) >
      count(parseFen(this.exercise.fen).state.pieces)
    );
  }

  /** The opponent has nothing but its king left. */
  private opponentCannotWin(): boolean {
    const opponent = this.player === 'white' ? 'black' : 'white';
    return this.chessBoard
      .saveState()
      .pieces.flat()
      .every(square => !square || !square.startsWith(opponent) || square.endsWith('king'));
  }

  private fen(): string {
    const plies = this.chessBoard.getHistory().length;
    const whiteStarted = parseFen(this.exercise.fen).state.isWhiteTurn;
    return toFen(
      this.chessBoard.saveState(),
      this.fullmoveNumber + Math.floor((plies + (whiteStarted ? 0 : 1)) / 2)
    );
  }
}
