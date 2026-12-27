import { Grid } from './board';
import { Grade, UNSOLVED_LEVEL, grade } from './grader';
import { countSolutions, randomFullGrid } from './solver';
import { Rng, shuffle } from '../../../core/random';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert' | 'master';
/** Difficulties on offer. 'easy' was retired: saved games may still have it, so it stays a valid id. */
export const DIFFICULTIES: Difficulty[] = ['medium', 'hard', 'expert', 'master'];

export interface Puzzle {
  puzzle: Grid;
  solution: Grid;
  difficulty: Difficulty;
  /** Grade level actually achieved (1..4, see grader.ts). */
  level: number;
}

/**
 * Remove givens in random (symmetric) order while the solution stays unique.
 * Stops when `minClues` is reached or `accept` rejects a removal.
 */
function dig(solution: Grid, rng: Rng, minClues: number, accept?: (g: Grid) => boolean): Grid {
  const puzzle = solution.slice();
  let clues = 81;
  const order = shuffle([...Array(41).keys()], rng); // pairs (i, 80 - i); 40 is the centre
  for (const i of order) {
    const j = 80 - i;
    const removing = i === j ? 1 : 2;
    if (clues - removing < minClues) continue;
    const a = puzzle[i];
    const b = puzzle[j];
    puzzle[i] = 0;
    puzzle[j] = 0;
    if (countSolutions(puzzle, 2) === 1 && (!accept || accept(puzzle))) {
      clues -= removing;
    } else {
      puzzle[i] = a;
      puzzle[j] = b;
    }
  }
  return puzzle;
}

/**
 * What a puzzle of each difficulty must look like. The hardest technique alone says little: a
 * puzzle that needs one X-Wing and is singles otherwise feels easy. So the number of steps that
 * need more than singles counts too.
 */
export interface Spec {
  /** Level of the hardest technique needed (see grader.ts). */
  level: number;
  /** Never dig below this many givens. */
  minClues: number;
  /** Fewest / most steps that need more than singles. */
  minSteps: number;
  maxSteps: number;
  /** Fewest steps that need a technique of exactly `level`. */
  minHardest: number;
}

export const SPECS: Record<Difficulty, Spec> = {
  easy: { level: 1, minClues: 34, minSteps: 0, maxSteps: 0, minHardest: 0 },
  medium: { level: 2, minClues: 28, minSteps: 1, maxSteps: 3, minHardest: 1 },
  hard: { level: 2, minClues: 17, minSteps: 5, maxSteps: Infinity, minHardest: 5 },
  expert: { level: 3, minClues: 17, minSteps: 5, maxSteps: Infinity, minHardest: 2 },
  master: { level: 4, minClues: 17, minSteps: 8, maxSteps: Infinity, minHardest: 3 },
};

/** How far a graded puzzle is from the spec; 0 = it fits. Puzzles that need guessing are the worst. */
function distance(g: Grade, spec: Spec): number {
  if (g.level === UNSOLVED_LEVEL) return 1000;
  return (
    Math.abs(g.level - spec.level) * 100 +
    Math.max(0, spec.minSteps - g.advancedSteps) +
    Math.max(0, g.advancedSteps - spec.maxSteps) +
    Math.max(0, spec.minHardest - g.hardestSteps)
  );
}

/** Generate a puzzle of the requested difficulty. Deterministic for a given rng. */
export function generate(difficulty: Difficulty, rng: Rng, maxAttempts = 1000): Puzzle {
  const spec = SPECS[difficulty];
  // Easy puzzles stay solvable with singles while digging, the others are graded when done.
  const accept = spec.level === 1 ? (g: Grid) => grade(g, 1).solved : undefined;
  let best: Puzzle | null = null;
  let bestDistance = Infinity;
  for (let n = 0; n < maxAttempts && bestDistance > 0; n++) {
    const solution = randomFullGrid(rng);
    const puzzle = dig(solution, rng, spec.minClues, accept);
    const g = grade(puzzle);
    const d = distance(g, spec);
    if (d < bestDistance) {
      best = { puzzle, solution, difficulty, level: g.level };
      bestDistance = d;
    }
  }
  return best!;
}
