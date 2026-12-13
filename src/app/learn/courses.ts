import type { Color } from '../chess-game/piece.model';
import { Localized } from '../i18n/localized';
import type { LearnSectionId } from './learn.component';

export interface CourseGroup {
  title: Localized;
  /** Ids of the lessons (lesson.model.ts), in reading order. */
  lessons: string[];
}

/**
 * A set of lessons on one subject (an opening...), shown as one card in its
 * section and on its own page. Its lessons have `course` set to its id, and
 * are listed only here (checked by lessons.spec.ts).
 */
export interface Course {
  id: string;
  section: LearnSectionId;
  title: Localized;
  summary: Localized;
  /** Side shown at the bottom of the board in its lessons (white by default). */
  orientation?: Color;
  groups: CourseGroup[];
}

export const COURSES: Course[] = [
  {
    id: 'caro-kann',
    section: 'opening',
    title: { en: 'Caro-Kann Defense', fr: 'Défense Caro-Kann' },
    summary: {
      en: '1.e4 c6: a solid defense for Black. The main variations and the sidelines to know.',
      fr: '1.e4 c6 : une défense solide pour les Noirs. Les variantes principales et les sidelines à connaître.',
    },
    // a repertoire for Black
    orientation: 'black',
    groups: [
      {
        title: { en: 'Main variations', fr: 'Variantes principales' },
        lessons: [
          'caro-kann-advance',
          'caro-kann-exchange',
          'caro-kann-classical',
        ],
      },
      {
        title: { en: 'Sidelines', fr: 'Sidelines' },
        lessons: [
          'caro-kann-fantasy',
          'caro-kann-two-knights',
          'caro-kann-sidelines',
        ],
      },
    ],
  },
  {
    id: 'essential-endgames',
    section: 'endgame',
    title: { en: 'Essential endgames', fr: 'Finales essentielles' },
    summary: {
      en: 'The theoretical endgames to know, chapter by chapter. To go further: “100 Endgames You Must Know” by Jesús de la Villa.',
      fr: 'Les finales théoriques à connaître, chapitre par chapitre. Pour aller plus loin : « 100 finales qu’il faut connaître » de Jesús de la Villa.',
    },
    groups: [
      {
        title: { en: 'Pawn endings', fr: 'Finales de pions' },
        lessons: [
          'endgame-rule-of-the-square',
          'endgame-opposition-sixth-rank',
          'endgame-key-squares',
          'endgame-rook-pawn',
          'endgame-shut-in-king',
          'endgame-pawn-breakthrough',
        ],
      },
      {
        title: {
          en: 'Rook against minor piece',
          fr: 'Tour contre pièce mineure',
        },
        lessons: [
          'endgame-rook-bishop-wrong-corner',
          'endgame-rook-bishop-right-corner',
          'endgame-rook-knight-edge',
          'endgame-rook-knight-corner',
        ],
      },
      {
        title: { en: 'Knight against pawn', fr: 'Cavalier contre pion' },
        lessons: [
          'endgame-knight-pawn-knight-pawn',
          'endgame-knight-rook-pawn-sixth',
          'endgame-knight-rook-pawn-seventh',
          'endgame-knight-mates',
          'endgame-knight-idiot-square',
        ],
      },
      {
        title: { en: 'Queen endings', fr: 'Finales de dame' },
        lessons: [
          'endgame-queen-pawn-seventh',
          'endgame-queen-rook-pawn',
          'endgame-queen-bishop-pawn',
          'endgame-queen-trap',
          'endgame-queen-against-queen',
        ],
      },
      {
        title: { en: 'Rook against pawn', fr: 'Tour contre pion' },
        lessons: [
          'endgame-rook-pawn-count-tempi',
          'endgame-rook-pawn-horizontal-cut',
          'endgame-rook-pawn-king-behind',
          'endgame-rook-pawn-king-on-side',
        ],
      },
      {
        title: { en: 'Pawns against rook', fr: 'Pions contre tour' },
        lessons: ['endgame-saavedra', 'endgame-two-pawns-rook'],
      },
      {
        title: {
          en: 'Rook and pawn against rook',
          fr: 'Tour et pion contre tour',
        },
        lessons: ['endgame-philidor', 'endgame-lucena', 'endgame-vancura'],
      },
    ],
  },
  // announced: shown as "coming soon" until it has lessons
  {
    id: 'jobava-london',
    section: 'opening',
    title: { en: 'Jobava London', fr: 'Jobava London' },
    summary: {
      en: '1.d4, 2.Nc3 and 3.Bf4: an aggressive system for White.',
      fr: '1.d4, 2.Cc3 et 3.Ff4 : un système agressif pour les Blancs.',
    },
    groups: [],
  },
];
