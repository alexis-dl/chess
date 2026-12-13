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
  // ----- queen endings -----
  {
    id: 'endgame-queen-pawn-seventh',
    section: 'endgame',
    endgameTheme: 'queen',
    course: 'essential-endgames',
    title: {
      en: '16. Queen against a pawn on the seventh rank',
      fr: '16. Dame contre pion en 7e rangée',
    },
    summary: {
      en: 'Against a b, d, e or g-pawn, the queen wins: checks until the king stands in front of its pawn.',
      fr: 'Contre un pion b, d, e ou g, la dame gagne : des échecs jusqu’à ce que le roi se place devant son pion.',
    },
    steps: [
      {
        title: { en: 'The winning method', fr: 'La méthode de gain' },
        text: {
          en: [
            'The queen gives checks and pins until the black king has to stand in front of its own pawn, on g1. That gives White one free move: the white king comes one step closer.',
            '1.Qf4+ Ke2 2.Qg3 Kf1 3.Qf3+ Kg1 4.Kg7! Kh2 5.Qf2 Kh1 6.Qh4+ Kg1 and the same cycle starts again, until the white king is close enough to mate.',
          ],
          fr: [
            'La dame donne des échecs et cloue le pion jusqu’à ce que le roi noir doive se placer devant son propre pion, en g1. Cela donne un temps libre aux Blancs : le roi blanc se rapproche d’un pas.',
            '1.Df4+ Re2 2.Dg3 Rf1 3.Df3+ Rg1 4.Rg7 ! Rh2 5.Df2 Rh1 6.Dh4+ Rg1 et le même cycle recommence, jusqu’à ce que le roi blanc soit assez proche pour mater.',
          ],
        },
        fen: '6K1/8/3Q4/8/8/8/5kp1/8 w - - 0 1',
        moves: ['d6f4', 'f2e2', 'f4g3', 'e2f1', 'g3f3', 'f1g1', 'g8g7', 'g1h2', 'f3f2', 'h2h1', 'f2h4', 'h1g1'],
        shapes: [{ circle: 'g1', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win against the g-pawn', fr: 'Gagnez contre le pion g' },
        goal: 'win',
        fen: '6K1/8/3Q4/8/8/8/5kp1/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Force the king in front of the pawn, then bring your king one step closer.',
          fr: 'Forcez le roi devant son pion, puis rapprochez votre roi d’un pas.',
        },
      },
    ],
  },
  {
    id: 'endgame-queen-rook-pawn',
    section: 'endgame',
    endgameTheme: 'queen',
    course: 'essential-endgames',
    title: {
      en: '17. Queen against a rook pawn on the seventh rank',
      fr: '17. Dame contre pion-tour en 7e rangée',
    },
    summary: {
      en: 'Almost always a draw: the king hides in the corner and stalemate saves it.',
      fr: 'Presque toujours nulle : le roi se cache dans le coin et le pat le sauve.',
    },
    steps: [
      {
        title: { en: 'Stalemate in the corner', fr: 'Le pat dans le coin' },
        text: {
          en: [
            'Here the queen is on Black’s side. The method of the previous lesson does not work: once the white king is pushed into the corner h8, in front of its pawn, it is stalemate, and the black king cannot use the free move to come closer.',
            '1...Qg3+ 2.Kf7 Qc7+ 3.Kg8 Qd8+ 4.Kg7: Black gets nowhere, and if the queen ever takes the pawn with the king on h8, it is stalemate.',
          ],
          fr: [
            'Ici la dame est dans le camp noir. La méthode de la leçon précédente ne marche pas : une fois le roi blanc repoussé dans le coin h8, devant son pion, c’est pat, et le roi noir ne peut pas profiter du temps libre pour se rapprocher.',
            '1...Dg3+ 2.Rf7 Dc7+ 3.Rg8 Dd8+ 4.Rg7 : les Noirs n’avancent pas, et si la dame prend un jour le pion avec le roi en h8, c’est pat.',
          ],
        },
        fen: '8/6KP/8/8/8/3q4/8/2k5 b - - 0 1',
        moves: ['d3g3', 'g7f7', 'g3c7', 'f7g8', 'c7d8', 'g8g7'],
        shapes: [{ circle: 'h8', color: 'green' }],
      },
      {
        title: {
          en: 'The exception: the king is close',
          fr: 'L’exception : le roi est proche',
        },
        text: {
          en: [
            'If the black king is close enough, it can take part in the mate. 1...Kf5! 2.Kg8 Kg6!: Black even lets White promote, because every new queen is mated at once.',
            'Rule: queen against a rook pawn on the seventh rank is a draw, unless the stronger king is already near.',
          ],
          fr: [
            'Si le roi noir est assez proche, il participe au mat. 1...Rf5 ! 2.Rg8 Rg6 ! : les Noirs laissent même les Blancs promouvoir, car la nouvelle dame se fait mater aussitôt.',
            'À retenir : dame contre pion-tour en 7e rangée, c’est nulle, sauf si le roi du camp fort est déjà proche.',
          ],
        },
        fen: '8/6KP/8/4k3/3q4/8/8/8 b - - 0 1',
        moves: ['e5f5', 'g7g8', 'f5g6'],
        shapes: [{ circle: 'g6', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold the draw with the pawn', fr: 'Tenez la nulle avec le pion' },
        goal: 'draw',
        fen: '8/6KP/8/8/8/3q4/8/2k5 b - - 0 1',
        player: 'white',
        hint: {
          en: 'Black moves first. Stay next to your pawn: h8 is your refuge.',
          fr: 'Les Noirs jouent d’abord. Restez près de votre pion : h8 est votre refuge.',
        },
      },
      {
        title: { en: 'Mate with the king close', fr: 'Matez avec le roi proche' },
        goal: 'win',
        fen: '8/6KP/8/4k3/3q4/8/8/8 b - - 0 1',
        player: 'black',
        hint: {
          en: 'Bring the king to g6 first; the promotion does not matter.',
          fr: 'Amenez d’abord le roi en g6 ; la promotion n’a pas d’importance.',
        },
      },
    ],
  },
  {
    id: 'endgame-queen-bishop-pawn',
    section: 'endgame',
    endgameTheme: 'queen',
    course: 'essential-endgames',
    title: {
      en: '18. Queen against a bishop pawn on the seventh rank',
      fr: '18. Dame contre pion-fou en 7e rangée',
    },
    summary: {
      en: 'Another stalemate trick: taking the pawn with the king in the corner is stalemate.',
      fr: 'Un autre piège de pat : prendre le pion avec le roi dans le coin, c’est pat.',
    },
    steps: [
      {
        title: { en: 'The corner again', fr: 'Encore le coin' },
        text: {
          en: [
            'Against a bishop pawn, the defending king can go into the corner instead of in front of its pawn: if the queen takes the pawn, it is stalemate.',
            '1...Qg2+ 2.Kh7 Qf3 3.Kg7: when the stronger king is far away, Black cannot win.',
          ],
          fr: [
            'Contre un pion-fou, le roi défenseur peut aller dans le coin plutôt que devant son pion : si la dame prend le pion, c’est pat.',
            '1...Dg2+ 2.Rh7 Df3 3.Rg7 : quand le roi du camp fort est loin, les Noirs ne peuvent pas gagner.',
          ],
        },
        fen: '8/5PK1/8/8/8/8/q7/k7 b - - 0 1',
        moves: ['a2g2', 'g7h7', 'g2f3', 'h7g7'],
        shapes: [{ circle: 'h8', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Save the bishop pawn', fr: 'Sauvez le pion-fou' },
        goal: 'draw',
        fen: '8/5PK1/8/8/8/8/q7/k7 b - - 0 1',
        player: 'white',
        hint: {
          en: 'Black moves first. Keep close to the pawn, and remember h8.',
          fr: 'Les Noirs jouent d’abord. Restez près du pion, et pensez à h8.',
        },
      },
    ],
  },
  {
    id: 'endgame-queen-trap',
    section: 'endgame',
    endgameTheme: 'queen',
    course: 'essential-endgames',
    title: {
      en: '19. The trap against the bishop pawn',
      fr: '19. Le piège contre le pion-fou',
    },
    summary: {
      en: 'Let the pawn promote: with the right king move, the new queen has no useful check.',
      fr: 'Laisser le pion promouvoir : avec le bon coup de roi, la nouvelle dame n’a aucun échec utile.',
    },
    steps: [
      {
        title: { en: 'Kb3!', fr: 'Rb3 !' },
        text: {
          en: [
            'Black has just promoted on c1. 1.Kb3! threatens mate on b2 or d1, and the new queen has no check to stop it: 1...Qa3+ 2.Kxa3 Kc1 3.Kb3 Kb1 4.Qb2#.',
            'The same trap exists with the king coming to d3: when the stronger king is two moves away, think of letting the pawn queen.',
          ],
          fr: [
            'Les Noirs viennent de promouvoir en c1. 1.Rb3 ! menace mat en b2 ou en d1, et la nouvelle dame n’a aucun échec pour l’empêcher : 1...Da3+ 2.Rxa3 Rc1 3.Rb3 Rb1 4.Db2#.',
            'Le même piège existe avec le roi qui vient en d3 : quand le roi du camp fort est à deux coups, pensez à laisser le pion aller à dame.',
          ],
        },
        fen: '8/8/8/8/2K5/8/4Q3/1kq5 w - - 0 1',
        moves: ['c4b3', 'c1a3', 'b3a3', 'b1c1', 'a3b3', 'c1b1', 'e2b2'],
        shapes: [{ circle: 'b1', color: 'red' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Spring the trap', fr: 'Tendez le piège' },
        goal: 'win',
        fen: '8/8/8/8/2K5/8/4Q3/1kq5 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Your king, not your queen.',
          fr: 'Votre roi, pas votre dame.',
        },
      },
    ],
  },
  {
    id: 'endgame-queen-against-queen',
    section: 'endgame',
    endgameTheme: 'queen',
    course: 'essential-endgames',
    title: {
      en: '20. Queen against queen',
      fr: '20. Dame contre dame',
    },
    summary: {
      en: 'Checks that drive the king to the line of its queen: the skewer wins it.',
      fr: 'Des échecs qui amènent le roi sur la ligne de sa dame : l’enfilade la gagne.',
    },
    steps: [
      {
        title: { en: 'The skewer', fr: 'L’enfilade' },
        text: {
          en: [
            'With the black king and queen on the edge, White checks until the king has to stand on the same line as its queen.',
            '1.Qc5+ Ka2 2.Qc4+ Ka3 3.Qa6+! Kb4 4.Qxa1: the check on the a-file skewers the queen.',
          ],
          fr: [
            'Avec le roi et la dame noirs au bord, les Blancs donnent des échecs jusqu’à ce que le roi doive se placer sur la même ligne que sa dame.',
            '1.Dc5+ Ra2 2.Dc4+ Ra3 3.Da6+ ! Rb4 4.Dxa1 : l’échec sur la colonne a met la dame en enfilade.',
          ],
        },
        fen: '8/8/8/8/8/k2K4/2Q5/q7 w - - 0 1',
        moves: ['c2c5', 'a3a2', 'c5c4', 'a2a3', 'c4a6', 'a3b4', 'a6a1'],
        shapes: [{ from: 'a6', to: 'a1', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win the queen', fr: 'Gagnez la dame' },
        goal: 'win',
        fen: '8/8/8/8/8/k2K4/2Q5/q7 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Check from c5, and look for the moment the king and queen share a line.',
          fr: 'Donnez échec depuis c5, et guettez le moment où roi et dame sont sur la même ligne.',
        },
      },
    ],
  },
  // ----- rook against pawn -----
  {
    id: 'endgame-rook-pawn-count-tempi',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '21. Rook against pawn: count the tempi',
      fr: '21. Tour contre pion : compter les temps',
    },
    summary: {
      en: 'When the kings do not get in each other’s way, counting moves gives the result.',
      fr: 'Quand les rois ne se gênent pas, compter les coups donne le résultat.',
    },
    steps: [
      {
        title: { en: 'White to move wins', fr: 'Trait aux Blancs : gain' },
        text: {
          en: [
            'Count the moves each side needs. White wants to control the promotion square c1 twice (king and rook): 4 king moves and 1 rook move, 5 in all. Black needs 2 king moves and 3 pawn moves to escort the pawn to c1, also 5.',
            'With White to move, White is one tempo ahead: 1.Kg5 Kc5 2.Kf4 Kc6 3.Rd8 Kb5 4.Rc8 Ka6 5.Rxc4, and the pawn is lost.',
          ],
          fr: [
            'Comptez les coups nécessaires à chaque camp. Les Blancs veulent contrôler deux fois la case de promotion c1 (roi et tour) : 4 coups de roi et 1 de tour, 5 en tout. Les Noirs ont besoin de 2 coups de roi et 3 de pion pour escorter le pion jusqu’en c1, 5 aussi.',
            'Les Blancs au trait ont un temps d’avance : 1.Rg5 Rc5 2.Rf4 Rc6 3.Td8 Rb5 4.Tc8 Ra6 5.Txc4, et le pion est perdu.',
          ],
        },
        fen: '4R3/8/7K/8/1kp5/8/8/8 w - - 0 1',
        moves: ['h6g5', 'b4c5', 'g5f4', 'c5c6', 'e8d8', 'c6b5', 'd8c8', 'b5a6', 'c8c4'],
        shapes: [{ circle: 'c4', color: 'green' }],
      },
      {
        title: { en: 'Black to move draws', fr: 'Trait aux Noirs : nulle' },
        text: {
          en: [
            'With Black to move, Black is the one a tempo ahead: 1...c3 2.Rc8 Kb3 3.Kg5 c2 4.Kf4 Kb2, and White has to give the rook for the pawn.',
            'In rook against pawn endings, count the moves before choosing a plan: a single tempo decides.',
          ],
          fr: [
            'Les Noirs au trait, ce sont eux qui ont un temps d’avance : 1...c3 2.Tc8 Rb3 3.Rg5 c2 4.Rf4 Rb2, et les Blancs devront donner la tour pour le pion.',
            'Dans les finales tour contre pion, comptez les coups avant de choisir un plan : un seul temps décide.',
          ],
        },
        fen: '4R3/8/7K/8/1kp5/8/8/8 b - - 0 1',
        moves: ['c4c3', 'e8c8', 'b4b3', 'h6g5', 'c3c2', 'g5f4', 'b3b2', 'c8b8', 'b2c3', 'b8c8'],
        shapes: [{ circle: 'c1', color: 'red' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win the tempo race', fr: 'Gagnez la course aux temps' },
        goal: 'win',
        fen: '4R3/8/7K/8/1kp5/8/8/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Bring the king first, and put the rook behind the pawn.',
          fr: 'Ramenez d’abord le roi, et placez la tour derrière le pion.',
        },
      },
      {
        title: { en: 'Hold with the pawn', fr: 'Tenez avec le pion' },
        goal: 'draw',
        fen: '4R3/8/7K/8/1kp5/8/8/8 b - - 0 1',
        player: 'black',
        hint: {
          en: 'Push at once, with your king next to the pawn.',
          fr: 'Poussez tout de suite, avec votre roi à côté du pion.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-pawn-horizontal-cut',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '22. Cutting the king off along a rank',
      fr: '22. Coupure horizontale du roi',
    },
    summary: {
      en: 'The rook cuts the king off along a rank, while the attacking king comes to win the pawn.',
      fr: 'La tour coupe le roi sur une rangée, pendant que le roi attaquant vient gagner le pion.',
    },
    steps: [
      {
        title: { en: 'The cut on the fifth rank', fr: 'La coupure en 5e rangée' },
        text: {
          en: [
            '1.Rg5! cuts the black king off on the sixth rank: it can no longer come down to escort its pawn. The white king walks over: 1...a4 2.Kg7 Ka6 3.Kf6 Kb6 4.Re5 and so on, and the pawn falls.',
            'This works when the king and its pawn have not yet crossed the middle of the board.',
          ],
          fr: [
            '1.Tg5 ! coupe le roi noir sur la sixième rangée : il ne peut plus descendre escorter son pion. Le roi blanc arrive : 1...a4 2.Rg7 Ra6 3.Rf6 Rb6 4.Te5 et ainsi de suite, et le pion tombe.',
            'Cela marche quand le roi et son pion n’ont pas encore traversé le milieu de l’échiquier.',
          ],
        },
        fen: '7K/6R1/1k6/p7/8/8/8/8 w - - 0 1',
        moves: ['g7g5', 'a5a4', 'h8g7', 'b6a6', 'g7f6', 'a6b6', 'g5e5', 'b6a6', 'f6e7', 'a6b6', 'e7d6', 'b6a6', 'd6c6', 'a4a3'],
        shapes: [{ from: 'g5', to: 'a5', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Cut the king off', fr: 'Coupez le roi' },
        goal: 'win',
        fen: '7K/6R1/1k6/p7/8/8/8/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Cut the king off along a rank first, then bring your king.',
          fr: 'Coupez d’abord le roi sur une rangée, puis amenez votre roi.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-pawn-king-behind',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '23. The attacking king behind the pawn',
      fr: '23. Le roi du camp fort derrière le pion',
    },
    summary: {
      en: 'Outflank the king when it is on the fifth rank; on the fourth, the pawn draws.',
      fr: 'Contourner le roi quand il est en 5e rangée ; en 4e rangée, le pion fait nulle.',
    },
    steps: [
      {
        title: { en: 'Outflanking', fr: 'Le contournement' },
        text: {
          en: [
            'The black king is on the fifth rank. The white king goes around it to reach the pawn from the side, and the rook comes behind the pawn.',
            '1.Kc7 Kd4 2.Kb6 c4 3.Kb5 c3 4.Rc7 Kd3 5.Kb4 Kd4 6.Rxc3.',
          ],
          fr: [
            'Le roi noir est en cinquième rangée. Le roi blanc le contourne pour atteindre le pion par le côté, et la tour se place derrière le pion.',
            '1.Rc7 Rd4 2.Rb6 c4 3.Rb5 c3 4.Tc7 Rd3 5.Rb4 Rd4 6.Txc3.',
          ],
        },
        fen: '8/3K3R/8/2pk4/8/8/8/8 w - - 0 1',
        moves: ['d7c7', 'd5d4', 'c7b6', 'c5c4', 'b6b5', 'c4c3', 'h7c7', 'd4d3', 'b5b4', 'd3d4', 'c7c3'],
        shapes: [{ circle: 'c3', color: 'green' }],
      },
      {
        title: {
          en: 'One rank further: a draw',
          fr: 'Une rangée plus loin : nulle',
        },
        text: {
          en: [
            'With the black king and pawn one rank further (king on the fourth rank), the white king is too late: 1.Rh4+ Kc3 2.Kb5 b3 3.Rh3+ Kc2 4.Kb4 b2 5.Rh2+ Kb1, and Black holds.',
            'At the very end, Black may have to promote to a knight: a queen could be mated, while rook against a knight next to its king is a draw (lesson 8).',
          ],
          fr: [
            'Avec le roi et le pion noirs une rangée plus loin (roi en 4e rangée), le roi blanc arrive trop tard : 1.Th4+ Rc3 2.Rb5 b3 3.Th3+ Rc2 4.Rb4 b2 5.Th2+ Rb1, et les Noirs tiennent.',
            'Tout à la fin, les Noirs doivent parfois promouvoir en cavalier : une dame pourrait se faire mater, alors que tour contre cavalier collé à son roi fait nulle (leçon 8).',
          ],
        },
        fen: '7R/8/2K5/8/1pk5/8/8/8 w - - 0 1',
        moves: ['h8h4', 'c4c3', 'c6b5', 'b4b3', 'h4h3', 'c3c2', 'b5b4', 'b3b2', 'h3h2', 'c2b1'],
        shapes: [{ circle: 'b2', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Outflank the king', fr: 'Contournez le roi' },
        goal: 'win',
        fen: '8/3K3R/8/2pk4/8/8/8/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Go around the black king, and put the rook behind the pawn.',
          fr: 'Contournez le roi noir, et placez la tour derrière le pion.',
        },
      },
      {
        title: { en: 'Escort the pawn', fr: 'Escortez le pion' },
        goal: 'draw',
        fen: '7R/8/2K5/8/1pk5/8/8/8 w - - 0 1',
        player: 'black',
        hint: {
          en: 'White moves first. Keep your king next to the pawn all the way.',
          fr: 'Les Blancs jouent d’abord. Gardez votre roi près du pion jusqu’au bout.',
        },
      },
    ],
  },
  {
    id: 'endgame-rook-pawn-king-on-side',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '24. The attacking king on the side',
      fr: '24. Le roi du camp fort sur le côté',
    },
    summary: {
      en: 'Shoulder-charging, and rook checks that win tempi.',
      fr: 'La charge de l’épaule, et les échecs de tour qui gagnent des temps.',
    },
    steps: [
      {
        title: { en: 'The shoulder charge', fr: 'La charge de l’épaule' },
        text: {
          en: [
            'The white king takes the opposition from the side and pushes the black king away from its pawn with its shoulder: 1.Kg4! Ke3 2.Kg3 d3 3.Re1+ Kd4 4.Kf3 d2, and the rook wins the pawn.',
          ],
          fr: [
            'Le roi blanc prend l’opposition sur le côté et écarte le roi noir de son pion d’un coup d’épaule : 1.Rg4 ! Re3 2.Rg3 d3 3.Te1+ Rd4 4.Rf3 d2, et la tour gagne le pion.',
          ],
        },
        fen: '8/8/8/7K/3pk3/8/8/3R4 w - - 0 1',
        moves: ['h5g4', 'e4e3', 'g4g3', 'd4d3', 'd1e1', 'e3d4', 'g3f3', 'd3d2', 'e1a1', 'd4d3', 'a1d1', 'd3d4', 'd1d2'],
        shapes: [{ circle: 'd2', color: 'green' }],
      },
      {
        title: { en: 'Checks that win tempi', fr: 'Des échecs qui gagnent des temps' },
        text: {
          en: [
            'The rook checks the black king to gain time. The king cannot step onto the g-file in front of its pawn without blocking it, which would give White a free tempo.',
            '1...Ke3 2.Rg8 Kf3 3.Kd3 Kf4 4.Ke2 Ke5 5.Rxg4.',
          ],
          fr: [
            'La tour fait échec au roi noir pour gagner du temps. Le roi ne peut pas se placer sur la colonne g devant son pion sans le bloquer, ce qui offrirait un temps aux Blancs.',
            '1...Re3 2.Tg8 Rf3 3.Rd3 Rf4 4.Re2 Re5 5.Txg4.',
          ],
        },
        fen: '5R2/8/8/8/2K3p1/8/5k2/8 b - - 0 1',
        moves: ['f2e3', 'f8g8', 'e3f3', 'c4d3', 'f3f4', 'd3e2', 'f4e5', 'g8g4'],
        shapes: [{ circle: 'g4', color: 'green' }],
      },
      {
        title: {
          en: 'A check from the side, then from behind',
          fr: 'Un échec latéral, puis par derrière',
        },
        text: {
          en: [
            '1.Ra2+! forces the black king to f3, in opposition to the white king. The rook then goes behind the pawn, and the king can be forced in front of its pawn again: 1...Kf3 2.Ra6 Kf2 3.Rf6+ Ke3 4.Kg3.',
          ],
          fr: [
            '1.Ta2+ ! force le roi noir en f3, en opposition avec le roi blanc. La tour revient ensuite derrière le pion, et le roi pourra de nouveau être forcé devant son pion : 1...Rf3 2.Ta6 Rf2 3.Tf6+ Re3 4.Rg3.',
          ],
        },
        fen: '8/8/8/8/4p3/7K/5k2/R7 w - - 0 1',
        moves: ['a1a2', 'f2f3', 'a2a6', 'f3f2', 'a6f6', 'f2e3', 'h3g3'],
        shapes: [{ from: 'f6', to: 'f1', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Charge with the shoulder', fr: 'Chargez de l’épaule' },
        goal: 'win',
        fen: '8/8/8/7K/3pk3/8/8/3R4 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Take the opposition from the side with your king.',
          fr: 'Prenez l’opposition sur le côté avec votre roi.',
        },
      },
      {
        title: { en: 'Check from the side', fr: 'Échec latéral' },
        goal: 'win',
        fen: '8/8/8/8/4p3/7K/5k2/R7 w - - 0 1',
        player: 'white',
        hint: {
          en: 'A check from the side first, then the rook goes behind the pawn.',
          fr: 'D’abord un échec latéral, puis la tour passe derrière le pion.',
        },
      },
    ],
  },
  // ----- pawns against rook -----
  {
    id: 'endgame-saavedra',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '29. The pawn beats the rook (Saavedra)',
      fr: '29. Le pion gagne contre la tour (Saavedra)',
    },
    summary: {
      en: 'The most famous underpromotion: a rook, not a queen.',
      fr: 'La plus célèbre des sous-promotions : une tour, pas une dame.',
    },
    steps: [
      {
        title: { en: 'Running from the checks', fr: 'Échapper aux échecs' },
        text: {
          en: [
            'Saavedra’s study (1895). The white king walks away from the rook checks towards the pawn: 1.c7 Rd6+ 2.Kb5 Rd5+ 3.Kb4 Rd4+ 4.Kb3 Rd3+ 5.Kc2 Rd4!',
            'Black’s last trick: on 6.c8=Q? Rc4+! 7.Qxc4 it is stalemate. 6.c8=R! instead threatens Ra8#, and after 6...Ra4 7.Kb3 Black loses the rook or gets mated on c1.',
          ],
          fr: [
            'L’étude de Saavedra (1895). Le roi blanc fuit les échecs de la tour en se rapprochant du pion : 1.c7 Td6+ 2.Rb5 Td5+ 3.Rb4 Td4+ 4.Rb3 Td3+ 5.Rc2 Td4 !',
            'Dernier piège des Noirs : sur 6.c8=D ? Tc4+ ! 7.Dxc4 c’est pat. 6.c8=T ! menace au contraire Ta8#, et après 6...Ta4 7.Rb3 les Noirs perdent la tour ou sont matés en c1.',
          ],
        },
        fen: '8/8/1KP5/3r4/8/8/8/k7 w - - 0 1',
        moves: ['c6c7', 'd5d6', 'b6b5', 'd6d5', 'b5b4', 'd5d4', 'b4b3', 'd4d3', 'b3c2', 'd3d4'],
        shapes: [
          { from: 'c7', to: 'c8', color: 'green' },
          { circle: 'c4', color: 'red' },
        ],
      },
    ],
    exercises: [
      {
        title: { en: 'Promote to the right piece', fr: 'Promouvez la bonne pièce' },
        goal: 'win',
        fen: '8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1',
        player: 'white',
        hint: {
          en: 'A queen would be stalemated after ...Rc4+. Think of the corner a8.',
          fr: 'Une dame serait pat après ...Tc4+. Pensez au coin a8.',
        },
      },
    ],
  },
  {
    id: 'endgame-two-pawns-rook',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '30. Two connected pawns against a rook',
      fr: '30. Deux pions liés contre une tour',
    },
    summary: {
      en: 'Without the kings, two connected passed pawns on the sixth rank beat the rook; further back, they fall.',
      fr: 'Sans les rois, deux pions passés liés en 6e rangée battent la tour ; plus loin, ils tombent.',
    },
    steps: [
      {
        title: { en: 'White to move: the pawns win', fr: 'Trait aux Blancs : les pions gagnent' },
        text: {
          en: [
            'The kings are too far to take part. With White to move, 1.b6! and the rook can no longer stop both pawns: 1...Kg4 2.b7 Rb1 3.a7, and one of them queens.',
            'Rule: two connected passed pawns on the sixth rank win against a rook, and so do one on the seventh and the other on the fifth.',
          ],
          fr: [
            'Les rois sont trop loin pour participer. Les Blancs au trait jouent 1.b6 ! et la tour ne peut plus arrêter les deux pions : 1...Rg4 2.b7 Tb1 3.a7, et l’un des deux va à dame.',
            'À retenir : deux pions passés liés en 6e rangée gagnent contre une tour, de même qu’un pion en 7e et l’autre en 5e.',
          ],
        },
        fen: '8/8/P7/1P5k/8/8/7K/5r2 w - - 0 1',
        moves: ['b5b6', 'h5g4', 'b6b7', 'f1b1', 'a6a7'],
        shapes: [{ from: 'a7', to: 'a8', color: 'green' }],
      },
      {
        title: { en: 'Black to move: the rook wins', fr: 'Trait aux Noirs : la tour gagne' },
        text: {
          en: [
            'With Black to move, the rook gets behind the pawns in time: 1...Ra1 2.Kg2 Ra5! 3.Kf3 Rxb5, and the a-pawn falls next.',
            'When the pawns are not advanced enough and the rook attacks them from behind, they are lost. With the rook in front of them (on a8), the pawns are blocked and the race of the kings decides.',
          ],
          fr: [
            'Les Noirs au trait, la tour passe derrière les pions à temps : 1...Ta1 2.Rg2 Ta5 ! 3.Rf3 Txb5, et le pion a tombe ensuite.',
            'Quand les pions ne sont pas assez avancés et que la tour les attaque par derrière, ils sont perdus. Avec la tour devant eux (en a8), les pions sont bloqués et c’est la course des rois qui décide.',
          ],
        },
        fen: '8/8/P7/1P5k/8/8/7K/5r2 b - - 0 1',
        moves: ['f1a1', 'h2g2', 'a1a5', 'g2f3', 'a5b5'],
        shapes: [{ circle: 'b5', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win the pawns with the rook', fr: 'Gagnez les pions avec la tour' },
        goal: 'win',
        fen: '8/8/P7/1P5k/8/8/7K/5r2 b - - 0 1',
        player: 'black',
        hint: {
          en: 'Get behind the pawns, then attack them from the side.',
          fr: 'Passez derrière les pions, puis attaquez-les par le côté.',
        },
      },
    ],
  },

  // ----- rook and pawn against rook -----
  {
    id: 'endgame-philidor',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '52. The Philidor position',
      fr: '52. La position de Philidor',
    },
    summary: {
      en: 'The basic defence: the rook on the third rank, then checks from behind.',
      fr: 'La défense de base : la tour sur la troisième rangée, puis des échecs par derrière.',
    },
    steps: [
      {
        title: { en: 'The rook on the sixth rank', fr: 'La tour sur la sixième rangée' },
        text: {
          en: [
            'The defending king stands on the promotion square, and the rook on the sixth rank (the third rank from Black’s side) keeps the white king out of it.',
            'As long as the pawn stays on e5, the rook waits on the sixth rank. As soon as it advances to e6, the white king has no shelter any more: the rook goes to the first rank and checks from behind. 1...Rh6 2.e6 Rh1! 3.Kf6 Rf1+ 4.Ke5 Re1+.',
          ],
          fr: [
            'Le roi défenseur est sur la case de promotion, et la tour sur la sixième rangée (la troisième vue des Noirs) empêche le roi blanc d’y entrer.',
            'Tant que le pion reste en e5, la tour attend sur la sixième rangée. Dès qu’il avance en e6, le roi blanc n’a plus d’abri : la tour descend sur la première rangée et donne des échecs par derrière. 1...Th6 2.e6 Th1 ! 3.Rf6 Tf1+ 4.Re5 Te1+.',
          ],
        },
        fen: '4k3/1R6/r7/4PK2/8/8/8/8 b - - 0 1',
        moves: ['a6h6', 'e5e6', 'h6h1', 'f5f6', 'h1f1', 'f6e5', 'f1e1'],
        shapes: [{ from: 'e1', to: 'e5', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold the Philidor', fr: 'Tenez la position de Philidor' },
        goal: 'draw',
        fen: '4k3/1R6/r7/4PK2/8/8/8/8 b - - 0 1',
        player: 'black',
        hint: {
          en: 'Keep the rook on the sixth rank until the pawn advances.',
          fr: 'Gardez la tour sur la sixième rangée jusqu’à ce que le pion avance.',
        },
      },
    ],
  },
  {
    id: 'endgame-lucena',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '53. Lucena: building a bridge',
      fr: '53. Lucena : le pont',
    },
    summary: {
      en: 'The basic win: cut the king off, then shelter your king from the checks with the rook.',
      fr: 'Le gain de base : couper le roi, puis abriter son roi des échecs avec la tour.',
    },
    steps: [
      {
        title: { en: 'Building the bridge', fr: 'Construire le pont' },
        text: {
          en: [
            'The white king is stuck in front of its pawn, and the black rook stops it from leaving through the c-file. First, push the black king away: 1.Rd1+ Ke7. Then 2.Rd4!: the rook goes to the fourth rank, where it will block the checks.',
            '2...Rc1 3.Ka7 Ra1+ 4.Kb6 Rb1+ 5.Ka6 Ra1+ 6.Kb5 Rb1+ 7.Rb4: the bridge is built, the checks are over and the pawn queens.',
          ],
          fr: [
            'Le roi blanc est coincé devant son pion, et la tour noire l’empêche de sortir par la colonne c. D’abord, repoussez le roi noir : 1.Td1+ Re7. Puis 2.Td4 ! : la tour se place sur la quatrième rangée, d’où elle bloquera les échecs.',
            '2...Tc1 3.Ra7 Ta1+ 4.Rb6 Tb1+ 5.Ra6 Ta1+ 6.Rb5 Tb1+ 7.Tb4 : le pont est construit, les échecs s’arrêtent et le pion va à dame.',
          ],
        },
        fen: '1K6/1P1k4/8/8/8/8/2r5/5R2 w - - 0 1',
        moves: ['f1d1', 'd7e7', 'd1d4', 'c2c1', 'b8a7', 'c1a1', 'a7b6', 'a1b1', 'b6a6', 'b1a1', 'a6b5', 'a1b1', 'd4b4'],
        shapes: [{ circle: 'b4', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Win the Lucena', fr: 'Gagnez la Lucena' },
        goal: 'win',
        fen: '1K6/1P1k4/8/8/8/8/2r5/5R2 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Cut the king off by one more file, then build the bridge on the fourth rank.',
          fr: 'Coupez le roi d’une colonne de plus, puis construisez le pont sur la quatrième rangée.',
        },
      },
    ],
  },
  {
    id: 'endgame-vancura',
    section: 'endgame',
    endgameTheme: 'rook',
    course: 'essential-endgames',
    title: {
      en: '66. The Vancura defence',
      fr: '66. La défense Vancura',
    },
    summary: {
      en: 'Against a rook pawn with the rook in front of it, attack the pawn from the side.',
      fr: 'Contre un pion-tour avec la tour devant lui, attaquer le pion par le côté.',
    },
    steps: [
      {
        title: { en: 'The rook on the side', fr: 'La tour sur le côté' },
        text: {
          en: [
            'The white rook stands in front of its pawn, and the black rook attacks the pawn from the side, on the sixth rank. The white rook is tied to the defence of the pawn, and the white king cannot come closer without receiving checks from the side.',
            '1...Rf5+ 2.Kc6 Rf6+ 3.Kc5 Rf5+: White gets nowhere. If the pawn advances to a7, the black king on g7 keeps the rook from leaving a8.',
          ],
          fr: [
            'La tour blanche est devant son pion, et la tour noire attaque le pion par le côté, sur la sixième rangée. La tour blanche est attachée à la défense du pion, et le roi blanc ne peut pas se rapprocher sans subir des échecs latéraux.',
            '1...Tf5+ 2.Rc6 Tf6+ 3.Rc5 Tf5+ : les Blancs n’avancent pas. Si le pion va en a7, le roi noir en g7 empêche la tour de quitter a8.',
          ],
        },
        fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1',
        moves: ['f6f5', 'b5c6', 'f5f6', 'c6c5', 'f6f5'],
        shapes: [{ from: 'f6', to: 'a6', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Hold the Vancura', fr: 'Tenez la défense Vancura' },
        goal: 'draw',
        fen: 'R7/6k1/P4r2/1K6/8/8/8/8 b - - 0 1',
        player: 'black',
        hint: {
          en: 'Keep attacking the pawn from the side, and keep your king on g7 or h7.',
          fr: 'Continuez d’attaquer le pion par le côté, et gardez votre roi en g7 ou h7.',
        },
      },
    ],
  },
  {
    id: 'endgame-pawn-breakthrough',
    section: 'endgame',
    endgameTheme: 'pawn',
    course: 'essential-endgames',
    title: {
      en: '92. The pawn breakthrough',
      fr: '92. La rupture de pions',
    },
    summary: {
      en: 'With the kings far away, a pawn sacrifice opens the way for a passed pawn.',
      fr: 'Avec les rois loin, un sacrifice de pion ouvre la voie à un pion passé.',
    },
    steps: [
      {
        title: { en: 'Three against three', fr: 'Trois contre trois' },
        text: {
          en: [
            'White to move: 1.b6! axb6 2.c6! bxc6 3.a6, and the a-pawn cannot be stopped (after 1...cxb6, 2.a6! bxa6 3.c6 works the same way).',
            'With Black to move, 1...b6! stops the breakthrough: the pawns are exchanged and it is a draw.',
          ],
          fr: [
            'Les Blancs au trait : 1.b6 ! axb6 2.c6 ! bxc6 3.a6, et le pion a est imparable (après 1...cxb6, 2.a6 ! bxa6 3.c6 marche de la même façon).',
            'Les Noirs au trait, 1...b6 ! empêche la rupture : les pions s’échangent et c’est nulle.',
          ],
        },
        fen: '8/ppp5/8/PPP5/8/4k3/8/4K3 w - - 0 1',
        moves: ['b5b6', 'a7b6', 'c5c6', 'b7c6', 'a5a6'],
        shapes: [{ from: 'a6', to: 'a8', color: 'green' }],
      },
      {
        title: { en: 'On the kingside', fr: 'Côté roi' },
        text: {
          en: [
            '1.h6! Ke4 2.g6 f4 3.gxh7, and the h-pawn queens. The black king is too far, and the f-pawn is too slow.',
            'With Black to move, 1...f4 2.Kf3 Kf5 3.g6 hxg6 4.h6 Kf6 holds: the black king catches the h-pawn in time.',
          ],
          fr: [
            '1.h6 ! Re4 2.g6 f4 3.gxh7, et le pion h va à dame. Le roi noir est trop loin, et le pion f trop lent.',
            'Les Noirs au trait, 1...f4 2.Rf3 Rf5 3.g6 hxg6 4.h6 Rf6 tient : le roi noir rattrape le pion h à temps.',
          ],
        },
        fen: '8/7p/8/4kpPP/8/8/4K3/8 w - - 0 1',
        moves: ['h5h6', 'e5e4', 'g5g6', 'f5f4', 'g6h7'],
        shapes: [{ from: 'h7', to: 'h8', color: 'green' }],
      },
    ],
    exercises: [
      {
        title: { en: 'Break through on the queenside', fr: 'Percez à l’aile dame' },
        goal: 'win',
        fen: '8/ppp5/8/PPP5/8/4k3/8/4K3 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Sacrifice the middle pawn first.',
          fr: 'Sacrifiez d’abord le pion du milieu.',
        },
      },
      {
        title: { en: 'Break through on the kingside', fr: 'Percez à l’aile roi' },
        goal: 'win',
        fen: '8/7p/8/4kpPP/8/8/4K3/8 w - - 0 1',
        player: 'white',
        hint: {
          en: 'Push the pawn that is not blocked.',
          fr: 'Poussez le pion qui n’est pas bloqué.',
        },
      },
    ],
  },
];
