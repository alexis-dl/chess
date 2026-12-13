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
  // ----- rook against minor piece -----
  {
    id: 'endgame-rook-bishop-wrong-corner',
    section: 'endgame',
    endgameTheme: 'imbalances',
    course: 'essential-endgames',
    title: {
      en: '6. Rook against bishop: the wrong corner',
      fr: '6. Tour contre fou : le mauvais coin',
    },
    summary: {
      en: 'A king in the corner of its bishop’s colour loses: back-rank checks cannot be blocked.',
      fr: 'Un roi dans le coin de la couleur de son fou perd : les échecs du couloir ne peuvent pas être parés.',
    },
    steps: [
      {
        title: { en: 'The wrong corner', fr: 'Le mauvais coin' },
        text: {
          en: [
            'The black bishop moves on dark squares, and h8 is a dark corner. If the black king runs there, a rook check on the back rank cannot be blocked: the square between, g8, is a light square.',
            '1...Kh8? 2.Rf8#. In the wrong corner, every back-rank check is a mate threat.',
          ],
          fr: [
            'Le fou noir se déplace sur les cases noires, et h8 est un coin noir. Si le roi noir s’y réfugie, un échec de la tour sur la dernière rangée ne peut pas être paré : la case intermédiaire, g8, est une case blanche.',
            '1...Rh8 ? 2.Tf8#. Dans le mauvais coin, chaque échec du couloir est une menace de mat.',
          ],
        },
        fen: '6k1/5R2/6K1/8/8/8/8/6b1 b - - 0 1',
        moves: ['g8h8', 'f7f8'],
        shapes: [
          { circle: 'g8', color: 'red' },
          { from: 'f8', to: 'h8', color: 'red' },
        ],
      },
      {
        title: {
          en: 'Hunting the bishop',
          fr: 'La chasse au fou',
        },
        text: {
          en: [
            'Black keeps the king on g8 and moves the bishop, but White combines threats against the bishop with mate threats: 1...Bh2 2.Rf1! Bg3 3.Rg1 Bh4 4.Kh5, and the bishop is lost.',
            'The bishop cannot both escape and keep an eye on the mate squares. There is never a stalemate: the black king can always move in its corner.',
          ],
          fr: [
            'Les Noirs gardent le roi en g8 et déplacent le fou, mais les Blancs combinent les attaques du fou et les menaces de mat : 1...Fh2 2.Tf1 ! Fg3 3.Tg1 Fh4 4.Rh5, et le fou est perdu.',
            'Le fou ne peut pas à la fois fuir et surveiller les cases de mat. Il n’y a jamais de pat : le roi noir peut toujours bouger dans son coin.',
          ],
        },
        fen: '6k1/5R2/6K1/8/8/8/8/6b1 b - - 0 1',
        moves: ['g1h2', 'f7f1', 'h2g3', 'f1g1', 'g3h4', 'g6h5', 'g8f7', 'h5h4'],
        shapes: [{ circle: 'h4', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win against the bishop', fr: 'Gagnez contre le fou' },
        goal: 'win',
        fen: '6k1/5R2/6K1/8/8/8/8/6b1 b - - 0 1',
        player: 'white',
        hint: {
          en: 'Attack the bishop with the rook while keeping your king on g6.',
          fr: 'Attaquez le fou avec la tour en gardant votre roi en g6.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-bishop-right-corner',
    section: 'endgame',
    endgameTheme: 'imbalances',
    course: 'essential-endgames',
    title: {
      en: '7. Rook against bishop: the right corner',
      fr: '7. Tour contre fou : le bon coin',
    },
    summary: {
      en: 'In the corner of the other colour, the bishop blocks the checks and stalemate saves the day.',
      fr: 'Dans le coin de l’autre couleur, le fou pare les échecs et le pat sauve la partie.',
    },
    steps: [
      {
        title: { en: 'The bishop as a shield', fr: 'Le fou en bouclier' },
        text: {
          en: [
            'Now the bishop moves on light squares, and the king is in the dark corner h8: g8 is a light square, where the bishop can block a check on the back rank.',
            '1...Be6 2.Rb8+ Bg8 3.Rf8: the bishop is pinned, the white king takes g7 and h7, and it is stalemate. White cannot keep the pin and make progress.',
          ],
          fr: [
            'Cette fois le fou se déplace sur les cases blanches, et le roi est dans le coin noir h8 : g8 est une case blanche, où le fou peut parer un échec sur la dernière rangée.',
            '1...Fe6 2.Tb8+ Fg8 3.Tf8 : le fou est cloué, le roi blanc prend g7 et h7, et c’est pat. Les Blancs ne peuvent pas garder le clouage et progresser.',
          ],
        },
        fen: '7k/1R6/7K/8/2b5/8/8/8 b - - 0 1',
        moves: ['c4e6', 'b7b8', 'e6g8', 'b8f8'],
        shapes: [
          { circle: 'g8', color: 'green' },
          { circle: 'h8', color: 'green' },
        ],
      },
      {
        title: { en: 'The drawing rule', fr: 'La règle de la nulle' },
        text: {
          en: [
            'Rule: with rook against bishop, the defending king must head for the corner of the colour opposite to its bishop. There, it is a draw; in the other corner, it loses.',
            'In the middle of the board, the king and bishop stay close together and the king slides towards the right corner.',
          ],
          fr: [
            'À retenir : avec tour contre fou, le roi défenseur doit filer vers le coin de la couleur opposée à son fou. Là, c’est nulle ; dans l’autre coin, il perd.',
            'Au centre de l’échiquier, le roi et le fou restent groupés et le roi glisse vers le bon coin.',
          ],
        },
        fen: '7k/1R6/7K/8/2b5/8/8/8 b - - 0 1',
        moves: ['h8g8', 'h6g6', 'g8f8'],
        shapes: [{ circle: 'h8', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold the right corner', fr: 'Tenez le bon coin' },
        goal: 'draw',
        fen: '7k/1R6/7K/8/2b5/8/8/8 b - - 0 1',
        player: 'black',
        hint: {
          en: 'Keep the bishop ready to block on g8, and never leave it where the rook can take it.',
          fr: 'Gardez le fou prêt à parer en g8, et ne le laissez jamais à portée de la tour.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-knight-edge',
    section: 'endgame',
    endgameTheme: 'imbalances',
    course: 'essential-endgames',
    title: {
      en: '8. Rook against knight: on the edge',
      fr: '8. Tour contre cavalier : à la bande',
    },
    summary: {
      en: 'King and knight stay together on the edge: a draw, as long as the knight is not pinned.',
      fr: 'Roi et cavalier restent groupés à la bande : nulle, tant que le cavalier n’est pas cloué.',
    },
    steps: [
      {
        title: { en: 'Stay together', fr: 'Rester groupés' },
        text: {
          en: [
            'With White to move, it is a draw: the knight stays next to its king and covers the squares in front of it, so that there is no back-rank mate.',
            '1.Nf2+ Ke3 2.Nd1+ Kf3 3.Nc3 Rc2 4.Nd1 Re2+ 5.Kf1: the knight comes back to the king every time.',
          ],
          fr: [
            'Les Blancs au trait, c’est nulle : le cavalier reste à côté de son roi et couvre les cases devant lui, pour éviter le mat du couloir.',
            '1.Cf2+ Re3 2.Cd1+ Rf3 3.Cc3 Tc2 4.Cd1 Te2+ 5.Rf1 : le cavalier revient chaque fois près du roi.',
          ],
        },
        fen: '8/8/8/8/8/3k4/r7/3NK3 w - - 0 1',
        moves: ['d1f2', 'd3e3', 'f2d1', 'e3f3', 'd1c3', 'a2c2', 'c3d1', 'c2e2', 'e1f1'],
        shapes: [{ circle: 'd1', color: 'green' }],
      },
      {
        title: { en: 'Beware of the pin', fr: 'Gare au clouage' },
        text: {
          en: [
            'Same position with Black to move: 1...Ra1! pins the knight against the king. 2.Kf2 Rxd1, and the knight is lost: Black wins.',
            'Staying together is not enough: the knight must not stand on the same line as its king when the rook can pin it.',
          ],
          fr: [
            'Même position avec les Noirs au trait : 1...Ta1 ! cloue le cavalier contre le roi. 2.Rf2 Txd1, et le cavalier est perdu : les Noirs gagnent.',
            'Rester groupés ne suffit pas : le cavalier ne doit pas se trouver sur la même ligne que son roi quand la tour peut le clouer.',
          ],
        },
        fen: '8/8/8/8/8/3k4/r7/3NK3 b - - 0 1',
        moves: ['a2a1', 'e1f2', 'a1d1'],
        shapes: [{ from: 'a1', to: 'd1', color: 'red' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold with king and knight', fr: 'Tenez avec roi et cavalier' },
        goal: 'draw',
        fen: '8/8/8/8/8/3k4/r7/3NK3 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Keep the knight next to your king, and off the lines where the rook could pin it.',
          fr: 'Gardez le cavalier près de votre roi, et hors des lignes où la tour pourrait le clouer.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-knight-corner',
    section: 'endgame',
    endgameTheme: 'imbalances',
    course: 'essential-endgames',
    title: {
      en: '9. Rook against knight: in the corner',
      fr: '9. Tour contre cavalier : dans le coin',
    },
    summary: {
      en: 'Pushed into the corner, king and knight lose: the knight runs out of squares.',
      fr: 'Repoussés dans le coin, roi et cavalier perdent : le cavalier manque de cases.',
    },
    steps: [
      {
        title: { en: 'No room in the corner', fr: 'Pas de place dans le coin' },
        text: {
          en: [
            'In the corner, the knight has very few squares, and the king even fewer. With Black to move, 1...Rh2# at once.',
            'With White to move, it is still lost: 1.Nf3 Kxf3 2.Kg1 Rb1+ 3.Kh2 Ra1 4.Kh3 Rh1#. The defender must avoid the corner at all costs.',
          ],
          fr: [
            'Dans le coin, le cavalier a très peu de cases, et le roi encore moins. Les Noirs au trait jouent 1...Th2# tout de suite.',
            'Les Blancs au trait, c’est perdu quand même : 1.Cf3 Rxf3 2.Rg1 Tb1+ 3.Rh2 Ta1 4.Rh3 Th1#. Le défenseur doit éviter le coin à tout prix.',
          ],
        },
        fen: '8/8/8/8/8/6k1/1r6/6NK w - - 0 1',
        moves: ['g1f3', 'g3f3', 'h1g1', 'b2b1', 'g1h2', 'b1a1', 'h2h3', 'a1h1'],
        shapes: [{ circle: 'h3', color: 'red' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Mate in the corner', fr: 'Matez dans le coin' },
        goal: 'win',
        fen: '8/8/8/8/8/6k1/1r6/6NK w - - 0 1',
        player: 'black',
        hint: {
          en: 'White moves first. Take the knight if it is offered, then mate on the edge.',
          fr: 'Les Blancs jouent d’abord. Prenez le cavalier s’il s’offre, puis matez à la bande.',
        },
      },
    ],
  },
  // ----- knight against pawn -----
  {
    id: 'endgame-knight-pawn-knight-pawn',
    section: 'endgame',
    endgameTheme: 'minor-piece',
    course: 'essential-endgames',
    title: {
      en: '11. Knight against a knight pawn on the seventh rank',
      fr: '11. Cavalier contre pion-cavalier en 7e rangée',
    },
    summary: {
      en: 'Near the edge, the knight lacks the squares to control the promotion square: the pawn queens.',
      fr: 'Près du bord, le cavalier manque de cases pour contrôler la case de promotion : le pion passe.',
    },
    steps: [
      {
        title: { en: 'No room for the knight', fr: 'Pas de place pour le cavalier' },
        text: {
          en: [
            'Against a central pawn on the seventh rank, a knight can often hold by controlling the promotion square from the side and forking the king if it leaves. Against a knight pawn, the edge of the board gets in the way.',
            'Here 1.Kg3 Kc2 and the pawn queens next move: from e4, the knight can reach neither b1 nor a square giving a fork. White is lost.',
          ],
          fr: [
            'Contre un pion central en 7e rangée, un cavalier peut souvent tenir en contrôlant la case de promotion par le côté et en faisant une fourchette si le roi s’en va. Contre un pion-cavalier, le bord de l’échiquier le gêne.',
            'Ici 1.Rg3 Rc2 et le pion va à dame au coup suivant : depuis e4, le cavalier n’atteint ni b1 ni une case de fourchette. Les Blancs sont perdus.',
          ],
        },
        fen: '8/8/8/8/4N3/8/1p5K/1k6 w - - 0 1',
        moves: ['h2g3', 'b1c2'],
        shapes: [{ from: 'b2', to: 'b1', color: 'red' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Queen the knight pawn', fr: 'Menez le pion-cavalier à dame' },
        goal: 'win',
        fen: '8/8/8/8/4N3/8/1p5K/1k6 w - - 0 1',
        player: 'black',
        hint: {
          en: 'White moves first. Free b1 for the pawn, and watch out for knight forks.',
          fr: 'Les Blancs jouent d’abord. Libérez b1 pour le pion, et méfiez-vous des fourchettes.',
        },
      },
    ],
  },
  {
    id: 'endgame-knight-rook-pawn-sixth',
    section: 'endgame',
    endgameTheme: 'minor-piece',
    course: 'essential-endgames',
    title: {
      en: '12. Knight against a rook pawn on the sixth rank',
      fr: '12. Cavalier contre pion-tour en 6e rangée',
    },
    summary: {
      en: 'The knight holds by circling around the pawn: the carousel.',
      fr: 'Le cavalier tient en tournant autour du pion : le carrousel.',
    },
    steps: [
      {
        title: { en: 'The carousel', fr: 'Le carrousel' },
        text: {
          en: [
            'The white king is far away, but the knight holds alone: 1.Ng4+! and it keeps circling on g4, e3, f1 and h2, always controlling the square in front of the pawn or giving check.',
            'The knight draws against a rook pawn on the sixth rank if it can stand in front of it, or at least enter this circuit. On f3 instead, it would be lost.',
          ],
          fr: [
            'Le roi blanc est loin, mais le cavalier tient seul : 1.Cg4+ ! et il tourne en g4, e3, f1 et h2, en contrôlant toujours la case devant le pion ou en donnant échec.',
            'Le cavalier annule contre un pion-tour en 6e rangée s’il peut se placer devant lui, ou au moins entrer dans ce circuit. En f3, il aurait perdu.',
          ],
        },
        fen: '8/8/K7/4N3/8/7p/7k/8 w - - 0 1',
        moves: ['e5g4', 'h2g3', 'g4e3', 'g3f4', 'e3f1', 'f4f3', 'f1h2', 'f3f2', 'h2g4'],
        shapes: [
          { circle: 'g4', color: 'green' },
          { circle: 'e3', color: 'green' },
          { circle: 'f1', color: 'green' },
          { circle: 'h2', color: 'green' },
        ],
      },
    ],
    exercises: [
      {
        title: { en: 'Turn the carousel', fr: 'Faites tourner le carrousel' },
        goal: 'draw',
        fen: '8/8/K7/4N3/8/7p/7k/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Start with a check, then keep the knight on the g4-e3-f1-h2 circuit.',
          fr: 'Commencez par un échec, puis gardez le cavalier sur le circuit g4-e3-f1-h2.',
        },
      },
    ],
  },
  {
    id: 'endgame-knight-rook-pawn-seventh',
    section: 'endgame',
    endgameTheme: 'minor-piece',
    course: 'essential-endgames',
    title: {
      en: '13. Knight against a rook pawn on the seventh rank',
      fr: '13. Cavalier contre pion-tour en 7e rangée',
    },
    summary: {
      en: 'Alone, the knight cannot stop it, but a barrier can hold until the king comes back.',
      fr: 'Seul, le cavalier ne peut pas l’arrêter, mais une barrière peut tenir jusqu’au retour du roi.',
    },
    steps: [
      {
        title: { en: 'The barrier', fr: 'La barrière' },
        text: {
          en: [
            'The knight on g3 controls e2 and e4: the black king cannot go straight to g2 and has to walk around this barrier. Meanwhile, the white king comes back.',
            '1.Ka7 Kd4 2.Kb6 Ke5 3.Kc5 Kf4 4.Nh1 Kf3 5.Kd4 Kg2 6.Ke3 Kxh1 7.Kf2: the black king is shut in the corner, stalemate.',
          ],
          fr: [
            'Le cavalier g3 contrôle e2 et e4 : le roi noir ne peut pas aller directement en g2 et doit contourner cette barrière. Pendant ce temps, le roi blanc revient.',
            '1.Ra7 Rd4 2.Rb6 Re5 3.Rc5 Rf4 4.Ch1 Rf3 5.Rd4 Rg2 6.Re3 Rxh1 7.Rf2 : le roi noir est enfermé dans le coin, pat.',
          ],
        },
        fen: 'K7/8/8/8/8/3k2N1/7p/8 w - - 0 1',
        moves: ['a8a7', 'd3d4', 'a7b6', 'd4e5', 'b6c5', 'e5f4', 'g3h1', 'f4f3', 'c5d4', 'f3g2', 'd4e3', 'g2h1', 'e3f2'],
        shapes: [{ circle: 'h1', color: 'green' }],
      },
      {
        title: { en: 'The knight in the corner', fr: 'Le cavalier dans le coin' },
        text: {
          en: [
            'With the knight on h1, in front of the pawn, and the white king close by, Black can do nothing: taking the knight shuts the black king in the corner.',
            'Rule: the knight alone cannot stop a rook pawn on the seventh rank, but its barrier can buy the time the king needs to come back.',
          ],
          fr: [
            'Avec le cavalier en h1, devant le pion, et le roi blanc tout près, les Noirs ne peuvent rien : prendre le cavalier enferme le roi noir dans le coin.',
            'À retenir : le cavalier seul ne peut pas arrêter un pion-tour en 7e rangée, mais sa barrière peut faire gagner le temps nécessaire au retour du roi.',
          ],
        },
        fen: '8/8/8/8/8/4K3/6kp/7N b - - 0 1',
        moves: ['g2g1', 'e3e2', 'g1g2', 'e2e3'],
        shapes: [{ circle: 'h1', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold with the barrier', fr: 'Tenez avec la barrière' },
        goal: 'draw',
        fen: 'K7/8/8/8/8/3k2N1/7p/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Bring the king back at once; the knight goes to h1 only when it has to.',
          fr: 'Ramenez le roi tout de suite ; le cavalier ne va en h1 que lorsqu’il le faut.',
        },
      },
    ],
  },
  {
    id: 'endgame-knight-mates',
    section: 'endgame',
    endgameTheme: 'minor-piece',
    course: 'essential-endgames',
    title: {
      en: '14. The knight mates against a pawn',
      fr: '14. Le cavalier fait mat contre un pion',
    },
    summary: {
      en: 'A rare case: the pawn blocks its own king, and the knight mates.',
      fr: 'Un cas rare : le pion bloque son propre roi, et le cavalier fait mat.',
    },
    steps: [
      {
        title: { en: 'Forced to push', fr: 'Obligé de pousser' },
        text: {
          en: [
            'The black king is stuck in the corner. 1.Nc1! takes away its last move: Black has to push 1...a2, and the pawn now blocks a2.',
            '2.Nb3#. With a pawn, Black loses where a lone king would only be stalemated.',
          ],
          fr: [
            'Le roi noir est coincé dans le coin. 1.Cc1 ! lui enlève son dernier coup : les Noirs doivent pousser 1...a2, et le pion bouche maintenant a2.',
            '2.Cb3#. Avec un pion, les Noirs perdent là où un roi seul serait seulement pat.',
          ],
        },
        fen: '8/8/8/8/8/p7/2K1N3/k7 w - - 0 1',
        moves: ['e2c1', 'a3a2', 'c1b3'],
        shapes: [{ circle: 'a1', color: 'red' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Mate with the knight', fr: 'Matez avec le cavalier' },
        goal: 'win',
        fen: '8/8/8/8/8/p7/2K1N3/k7 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Leave Black only the pawn move.',
          fr: 'Ne laissez aux Noirs que le coup de pion.',
        },
      },
    ],
  },
  {
    id: 'endgame-knight-idiot-square',
    section: 'endgame',
    endgameTheme: 'minor-piece',
    course: 'essential-endgames',
    title: {
      en: '15. The knight’s worst square',
      fr: '15. La case idiote du cavalier',
    },
    summary: {
      en: 'On b7 (or b2, g2, g7), the knight is so badly placed that it cannot stop a rook pawn.',
      fr: 'En b7 (ou b2, g2, g7), le cavalier est si mal placé qu’il ne peut pas arrêter un pion-tour.',
    },
    steps: [
      {
        title: { en: 'The worst square', fr: 'La pire case' },
        text: {
          en: [
            'b7, b2, g2 and g7, next to the corners, are the knight’s worst squares: from there it controls almost nothing useful.',
            'By the rule of the square, the black king on d8 could catch the a-pawn, but the knight is in the way and cannot help: 1.a6 Kd7 2.a7, and the pawn queens.',
          ],
          fr: [
            'b7, b2, g2 et g7, à côté des coins, sont les pires cases du cavalier : de là, il ne contrôle presque rien d’utile.',
            'D’après la règle du carré, le roi noir d8 pourrait rattraper le pion a, mais le cavalier le gêne sans pouvoir aider : 1.a6 Rd7 2.a7, et le pion va à dame.',
          ],
        },
        fen: '3k4/1n6/8/P7/8/8/8/7K w - - 0 1',
        moves: ['a5a6', 'd8d7', 'a6a7'],
        shapes: [
          { from: 'a7', to: 'a8', color: 'green' },
          { circle: 'b7', color: 'red' },
        ],
      },
    ],
    exercises: [
      {
        title: { en: 'Beat the idiot knight', fr: 'Battez le cavalier idiot' },
        goal: 'win',
        fen: '3k4/1n6/8/P7/8/8/8/7K w - - 0 1',
        player: 'white',
        hint: {
          en: 'Push the pawn: the knight cannot reach a8 in time.',
          fr: 'Poussez le pion : le cavalier ne peut pas atteindre a8 à temps.',
        },
      },
    ],
  },
];
