import type { Lesson } from './lesson.model';

/**
 * "Essential endgames" course (see courses.ts): the theoretical endgames
 * every player should know, chapter by chapter. Every position and line was
 * checked with Stockfish (who wins, with either side to move), and every line
 * is checked by lessons.spec.ts.
 */
export const ESSENTIAL_ENDGAME_LESSONS: Lesson[] = [
  // ----- pawn endings -----
  {
    id: 'endgame-rule-of-the-square',
    section: 'endgame',
    endgameTheme: 'pawn',
    course: 'essential-endgames',
    title: { en: '1. The rule of the square', fr: '1. La règle du carré' },
    summary: {
      en: 'Can the king catch a passed pawn on its own? Count without counting.',
      fr: 'Le roi peut-il rattraper seul un pion passé ? Compter sans compter.',
    },
    steps: [
      {
        title: { en: 'The square of the pawn', fr: 'Le carré du pion' },
        text: {
          en: [
            'Draw a square from the pawn to its promotion rank: here b4–b8, so b4, b8, f8 and f4 (green). If the defending king can step into this square on its move, it catches the pawn.',
            'With Black to move, the king on g6 steps into the square with ...Kf7 and walks in front of the pawn: it arrives on c7, next to b8, just in time.',
          ],
          fr: [
            'Tracez un carré depuis le pion jusqu’à sa rangée de promotion : ici b4–b8, donc b4, b8, f8 et f4 (en vert). Si le roi qui défend peut entrer dans ce carré à son tour de jouer, il rattrape le pion.',
            'Les Noirs au trait, le roi g6 entre dans le carré par ...Rf7 et marche devant le pion : il arrive en c7, à côté de b8, juste à temps.',
          ],
        },
        fen: '8/8/6k1/8/1P6/8/8/7K b - - 0 1',
        moves: ['g6f7', 'b4b5', 'f7e7', 'b5b6', 'e7d7', 'b6b7', 'd7c7'],
        shapes: [
          { circle: 'b8', color: 'green' },
          { circle: 'c7', color: 'green' },
        ],
      },
      {
        title: {
          en: 'With White to move, the square shrinks',
          fr: 'Blancs au trait, le carré rétrécit',
        },
        text: {
          en: [
            'Same position, but White moves first: 1.b5! The square is now b5–b8–e8–e5, and the king on g6 cannot step into it any more. The pawn runs through.',
            'When it is the pawn’s side to move, draw the square from the square in front of the pawn. A pawn still on its starting rank counts from one square further, since it can advance two squares.',
          ],
          fr: [
            'Même position, mais les Blancs jouent d’abord : 1.b5 ! Le carré devient b5–b8–e8–e5, et le roi g6 ne peut plus y entrer. Le pion passe.',
            'Quand c’est au camp du pion de jouer, traçez le carré depuis la case devant le pion. Un pion encore sur sa case de départ compte une case plus loin, puisqu’il peut avancer de deux cases.',
          ],
        },
        fen: '8/8/6k1/8/1P6/8/8/7K w - - 0 1',
        moves: ['b4b5', 'g6f6', 'b5b6', 'f6e6', 'b6b7'],
        shapes: [
          { from: 'b7', to: 'b8', color: 'green' },
          { circle: 'e6', color: 'red' },
        ],
      },
    ],
    exercises: [
      {
        title: { en: 'Push the pawn home', fr: 'Menez le pion à dame' },
        goal: 'win',
        fen: '8/8/6k1/8/1P6/8/8/7K w - - 0 1',
        player: 'white',
        hint: {
          en: 'The king on g6 is outside the square of the pawn once it has moved.',
          fr: 'Le roi g6 est hors du carré du pion dès qu’il a avancé.',
        },
      },
      {
        title: { en: 'Catch the pawn', fr: 'Rattrapez le pion' },
        goal: 'draw',
        fen: '8/8/6k1/8/1P6/8/8/7K b - - 0 1',
        player: 'black',
        hint: {
          en: 'Step into the square of the pawn, and stay in it.',
          fr: 'Entrez dans le carré du pion, et restez-y.',
        },
      },
    ],
  },
  {
    id: 'endgame-opposition-sixth-rank',
    section: 'endgame',
    endgameTheme: 'pawn',
    course: 'essential-endgames',
    title: {
      en: '2. The king on the sixth rank',
      fr: '2. Le roi en sixième rangée',
    },
    summary: {
      en: 'King and pawn against king: a king in front of its pawn on the sixth rank always wins.',
      fr: 'Roi et pion contre roi : un roi devant son pion en sixième rangée gagne toujours.',
    },
    steps: [
      {
        title: { en: 'The opposition', fr: 'L’opposition' },
        text: {
          en: [
            'The kings face each other with one square between them: they are in opposition. The side that has to move must step aside and let the other king through.',
            'Here Black must move and give way: 1...Kf8 2.Kd7! and the e-pawn walks to e8, escorted by its king.',
          ],
          fr: [
            'Les rois se font face avec une case entre eux : ils sont en opposition. Le camp qui doit jouer est obligé de s’écarter et de laisser passer l’autre roi.',
            'Ici les Noirs doivent jouer et céder le passage : 1...Rf8 2.Rd7 ! et le pion e marche jusqu’en e8, escorté par son roi.',
          ],
        },
        fen: '4k3/8/4K3/4P3/8/8/8/8 b - - 0 1',
        moves: ['e8f8', 'e6d7', 'f8f7', 'e5e6', 'f7f6', 'e6e7'],
        shapes: [{ circle: 'e8', color: 'green' }],
      },
      {
        title: {
          en: 'Even with White to move',
          fr: 'Même avec les Blancs au trait',
        },
        text: {
          en: [
            'With the king on the sixth rank in front of its pawn, White wins whoever is to move: 1.Kf6 Kd8 2.e6 Ke8 3.e7, and the king on f6 protects the pawn’s path.',
            'Rule: when the attacking king reaches the sixth rank in front of its pawn (not a rook pawn), the game is won. Taking the opposition on the sixth rank is the goal of most king and pawn endings.',
          ],
          fr: [
            'Avec le roi en sixième rangée devant son pion, les Blancs gagnent quel que soit le trait : 1.Rf6 Rd8 2.e6 Re8 3.e7, et le roi f6 protège le chemin du pion.',
            'À retenir : quand le roi attaquant atteint la sixième rangée devant son pion (sauf pion-tour), la partie est gagnée. Prendre l’opposition sur la sixième rangée est le but de la plupart des finales de roi et pion.',
          ],
        },
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        moves: ['e6f6', 'e8d8', 'e5e6', 'd8e8', 'e6e7'],
        shapes: [{ from: 'e7', to: 'e8', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win with the king on the sixth rank', fr: 'Gagnez avec le roi en sixième rangée' },
        goal: 'win',
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Keep your king in front of the pawn until the black king steps aside.',
          fr: 'Gardez votre roi devant le pion jusqu’à ce que le roi noir s’écarte.',
        },
      },
    ],
  },
  {
    id: 'endgame-key-squares',
    section: 'endgame',
    endgameTheme: 'pawn',
    course: 'essential-endgames',
    title: { en: '3. The key squares', fr: '3. Les cases clés' },
    summary: {
      en: 'Three squares decide the game: if the king reaches one of them, the pawn queens.',
      fr: 'Trois cases décident de la partie : si le roi en atteint une, le pion va à dame.',
    },
    steps: [
      {
        title: { en: 'Reach a key square', fr: 'Atteindre une case clé' },
        text: {
          en: [
            'The key squares of a pawn are the squares where its king wins, whoever is to move. For a pawn that has not reached the fifth rank, they are the three squares two ranks in front of it: c6, d6 and e6 for the d4 pawn.',
            'Black to move must give way, and the white king reaches a key square: 1...Kc7 2.Ke6! The rest is the sixth-rank technique of the previous lesson.',
          ],
          fr: [
            'Les cases clés d’un pion sont les cases où son roi gagne, quel que soit le trait. Pour un pion qui n’a pas atteint la cinquième rangée, ce sont les trois cases deux rangées devant lui : c6, d6 et e6 pour le pion d4.',
            'Les Noirs au trait doivent céder le passage, et le roi blanc atteint une case clé : 1...Rc7 2.Re6 ! La suite est la technique de la sixième rangée, vue dans la leçon précédente.',
          ],
        },
        fen: '8/3k4/8/3K4/3P4/8/8/8 b - - 0 1',
        moves: ['d7c7', 'd5e6', 'c7d8', 'e6d6', 'd8c8', 'd6e7', 'c8c7', 'd4d5'],
        shapes: [
          { circle: 'c6', color: 'green' },
          { circle: 'd6', color: 'green' },
          { circle: 'e6', color: 'green' },
        ],
      },
      {
        title: {
          en: 'The opposition guards the key squares',
          fr: 'L’opposition garde les cases clés',
        },
        text: {
          en: [
            'Same position with White to move: it is a draw. Whatever the white king does, the black king answers in opposition and keeps it away from c6, d6 and e6: 1.Kc5 Kc7 2.Kd5 Kd7.',
            'Once the pawn reaches the fifth rank, the key squares are the three squares right in front of it (c6, d6 and e6 for a pawn on d5): the king wins more easily.',
          ],
          fr: [
            'Même position avec les Blancs au trait : c’est nulle. Quoi que fasse le roi blanc, le roi noir lui répond en opposition et le tient loin de c6, d6 et e6 : 1.Rc5 Rc7 2.Rd5 Rd7.',
            'Une fois le pion en cinquième rangée, les cases clés sont les trois cases juste devant lui (c6, d6 et e6 pour un pion en d5) : le roi gagne plus facilement.',
          ],
        },
        fen: '8/3k4/8/3K4/3P4/8/8/8 w - - 0 1',
        moves: ['d5c5', 'd7c7', 'c5d5', 'c7d7'],
        shapes: [
          { circle: 'c6', color: 'red' },
          { circle: 'd6', color: 'red' },
          { circle: 'e6', color: 'red' },
        ],
      },
    ],
    exercises: [
      {
        title: { en: 'Reach a key square', fr: 'Atteignez une case clé' },
        goal: 'win',
        fen: '8/3k4/8/3K4/3P4/8/8/8 b - - 0 1',
        player: 'white',
        hint: {
          en: 'Black moves first and must give way: aim for c6, d6 or e6.',
          fr: 'Les Noirs jouent d’abord et doivent céder : visez c6, d6 ou e6.',
        },
      },
      {
        title: { en: 'Defend with the opposition', fr: 'Défendez avec l’opposition' },
        goal: 'draw',
        fen: '8/3k4/8/3K4/3P4/8/8/8 w - - 0 1',
        player: 'black',
        hint: {
          en: 'Answer every king move by taking the opposition.',
          fr: 'Répondez à chaque coup du roi blanc en prenant l’opposition.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-pawn',
    section: 'endgame',
    endgameTheme: 'pawn',
    course: 'essential-endgames',
    title: {
      en: '4. The rook pawn: king in front',
      fr: '4. Le pion-tour : le roi devant',
    },
    summary: {
      en: 'Against a rook pawn, a king in the corner holds the draw, however many pawns.',
      fr: 'Contre un pion-tour, un roi dans le coin tient la nulle, quel que soit le nombre de pions.',
    },
    steps: [
      {
        title: { en: 'Stalemate in the corner', fr: 'Le pat dans le coin' },
        text: {
          en: [
            'A rook pawn cannot be escorted: the attacking king has no room to step aside, and the defending king, once in the corner, can never be driven out.',
            '1.h6 Kg8 2.h7+ Kh8 3.Kh6: stalemate. If White does not push, the black king simply goes back and forth between g8 and h8.',
          ],
          fr: [
            'Un pion-tour ne peut pas être escorté : le roi attaquant n’a pas la place de s’écarter, et le roi défenseur, une fois dans le coin, ne peut plus en être délogé.',
            '1.h6 Rg8 2.h7+ Rh8 3.Rh6 : pat. Si les Blancs ne poussent pas, le roi noir fait simplement des allers-retours entre g8 et h8.',
          ],
        },
        fen: '7k/8/6K1/7P/8/8/8/8 w - - 0 1',
        moves: ['h5h6', 'h8g8', 'h6h7', 'g8h8', 'g6h6'],
        shapes: [{ circle: 'h8', color: 'green' }],
      },
      {
        title: {
          en: 'The number of pawns changes nothing',
          fr: 'Le nombre de pions ne change rien',
        },
        text: {
          en: [
            'Even with two rook pawns, it is still a draw: the pawns can only push the black king into stalemate, never out of the corner.',
            'Rule: against one or more rook pawns, the defending king that reaches the corner in front of them draws.',
          ],
          fr: [
            'Même avec deux pions-tours, c’est toujours nulle : les pions ne peuvent que pousser le roi noir au pat, jamais hors du coin.',
            'À retenir : contre un ou plusieurs pions-tours, le roi défenseur qui atteint le coin devant eux fait nulle.',
          ],
        },
        fen: '7k/8/6K1/7P/7P/8/8/8 w - - 0 1',
        moves: ['h5h6', 'h8g8', 'h4h5', 'g8h8'],
        shapes: [{ circle: 'h8', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold the corner', fr: 'Tenez le coin' },
        goal: 'draw',
        fen: '7k/8/6K1/7P/8/8/8/8 w - - 0 1',
        player: 'black',
        hint: {
          en: 'Stay on g8 and h8: White can only stalemate you.',
          fr: 'Restez en g8 et h8 : les Blancs ne peuvent que vous faire pat.',
        },
      },
    ],
  },
  {
    id: 'endgame-shut-in-king',
    section: 'endgame',
    endgameTheme: 'pawn',
    course: 'essential-endgames',
    title: {
      en: '5. Shutting in the stronger king',
      fr: '5. L’enfermement du roi du camp fort',
    },
    summary: {
      en: 'The defending king locks the attacker’s king in front of its own rook pawn.',
      fr: 'Le roi défenseur enferme le roi attaquant devant son propre pion-tour.',
    },
    steps: [
      {
        title: {
          en: 'A king stuck in front of its pawn',
          fr: 'Un roi coincé devant son pion',
        },
        text: {
          en: [
            'Here Black is the stronger side, but the black king stands in front of its own pawn. The white king on c2 takes b1, b2 and b3: the black king can only go back and forth between a1 and a2.',
            '1...Ka1 2.Kc1 a2 3.Kc2: stalemate. White only has to keep the black king shut in, by keeping its own king on c1 or c2.',
          ],
          fr: [
            'Ici les Noirs sont le camp fort, mais le roi noir est devant son propre pion. Le roi blanc c2 prend b1, b2 et b3 : le roi noir ne peut qu’aller et venir entre a1 et a2.',
            '1...Ra1 2.Rc1 a2 3.Rc2 : pat. Les Blancs n’ont qu’à garder le roi noir enfermé, en laissant leur roi en c1 ou en c2.',
          ],
        },
        fen: '8/8/8/8/8/p7/k1K5/8 b - - 0 1',
        moves: ['a2a1', 'c2c1', 'a3a2', 'c1c2'],
        shapes: [
          { circle: 'b1', color: 'red' },
          { circle: 'b2', color: 'red' },
          { circle: 'b3', color: 'red' },
        ],
      },
    ],
    exercises: [
      {
        title: { en: 'Keep the king shut in', fr: 'Gardez le roi enfermé' },
        goal: 'draw',
        fen: '8/8/8/8/8/p7/k1K5/8 b - - 0 1',
        player: 'white',
        hint: {
          en: 'Your king only needs c1 and c2.',
          fr: 'Votre roi n’a besoin que de c1 et c2.',
        },
      },
    ],
  },
];
