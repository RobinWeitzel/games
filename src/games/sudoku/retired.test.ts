import { describe, expect, it } from 'vitest';
import { DIFFICULTIES } from './engine/generator';
import { dailyDifficulty } from './puzzles';
import { sudoku } from './index';
import { savedGame, sudokuStats } from './storage';

describe('retired easy level', () => {
  it('is no longer offered, also not as a daily', () => {
    expect(DIFFICULTIES).not.toContain('easy');
    for (let d = 1; d <= 7; d++) expect(DIFFICULTIES).toContain(dailyDifficulty(`2027-02-0${d}`));
  });

  it('still opens a saved easy game and keeps its old results', () => {
    localStorage.setItem(
      'games/game/sudoku/save',
      JSON.stringify({
        v: 1,
        data: { mode: 'easy', difficulty: 'easy', status: 'playing', puzzle: Array(81).fill(0), solution: Array(81).fill(1), values: Array(81).fill(0), touched: true, elapsedMs: 5000, hints: 0 },
      }),
    );
    const old = { played: 3, won: 2, bestTimeMs: 90000, winTimeTotalMs: 200000, currentStreak: 1, bestStreak: 2, history: [] };
    localStorage.setItem('games/game/sudoku/stats', JSON.stringify({ v: 1, data: { easy: old } }));

    expect(savedGame.get()?.mode).toBe('easy');
    expect(sudoku.resume!.describe()?.label).toBe('Easy');
    sudokuStats.record('master', { outcome: 'won', timeMs: 1000, assists: 0 });
    expect(JSON.parse(localStorage.getItem('games/game/sudoku/stats')!).data.easy).toEqual(old);
  });
});
