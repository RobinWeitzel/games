import type { GameRules } from '../../ui/game/rules';

export const RULES: GameRules = [
  {
    header: 'Goal',
    rules: [
      'Fill the 9×9 grid so that every row, every column and every 3×3 box contains each number from 1 to 9 exactly once.',
      'Some numbers are given at the start. They can’t be changed. Every puzzle has exactly one solution and can be solved by logic, without guessing.',
    ],
  },
  {
    header: 'Playing',
    rules: [
      'Tap a cell, then tap a number to place it. Erase clears the cell.',
      'A wrong number is shown in red and underlined, and counts as a mistake.',
      'Touch and hold a number to lock it. Then every cell you tap gets that number. Tap the number again to stop.',
      'A finished row, column or box flashes. The puzzle is solved when every cell is filled correctly.',
    ],
  },
  {
    header: 'Tools',
    rules: [
      'Notes: numbers you tap become small pencil marks instead, so you can keep track of candidates.',
      'Auto notes fills in every possible candidate for all empty cells.',
      'Autofill: while it’s on, any cell left with a single note is filled in for you.',
      'Undo takes back your last move. Hint fills in a correct number and counts as an assist.',
      'Restart (the circular arrow next to Pause) clears every number you entered and all notes so you can start the same puzzle over. The timer, mistakes and hints are kept.',
    ],
  },
  {
    header: 'Modes',
    rules: [
      'Medium: most numbers have only one possible place, but in a few places you also need notes, for example when a number’s only places in a box are all in one row, or two cells share the same two notes.',
      'Hard: needs those techniques again and again, with fewer numbers given.',
      'Expert: adds patterns across the grid, such as triples, X-Wing, Swordfish and XY-Wing.',
      'Master: adds chains, where you follow “if not here, then there” from cell to cell to rule out a number. No guessing is needed.',
      'The Daily Challenge is the same puzzle for everyone on a day. Solve it every day to build a streak.',
      'With the mistake limit (Settings), the game is over after 3 mistakes. Games with hints never count as best times.',
    ],
  },
];
