import { PlayerStats } from '../models';

export class PlayerStatsCalculator {
  calculateWinRate(wins: number, totalMatches: number): number {
    return totalMatches === 0 ? 0 : (wins / totalMatches) * 100;
  }

  calculateAverageGoals(goalsScored: number, totalMatches: number): number {
    return totalMatches === 0
      ? 0
      : Number((goalsScored / totalMatches).toFixed(2));
  }

  calculateGoalDifference(goalsScored: number, goalsConceded: number): number {
    return goalsScored - goalsConceded;
  }

  determineMatchResult(
    playerScore: number,
    opponentScore: number,
  ): 'win' | 'draw' | 'loss' {
    return playerScore > opponentScore
      ? 'win'
      : playerScore < opponentScore
        ? 'loss'
        : 'draw';
  }

  updateStreak(
    currentStreak: PlayerStats['currentStreak'],
    newResult: 'win' | 'draw' | 'loss',
  ): PlayerStats['currentStreak'] {
    const streakMap = {
      win: {
        win: { type: 'win' as const, count: currentStreak.count + 1 },
        draw: { type: 'win' as const, count: 1 },
        loss: { type: 'win' as const, count: 1 },
        unbeaten: { type: 'win' as const, count: currentStreak.count + 1 },
      },
      draw: {
        win: { type: 'draw' as const, count: 1 },
        draw: { type: 'draw' as const, count: currentStreak.count + 1 },
        loss: { type: 'draw' as const, count: 1 },
        unbeaten: { type: 'unbeaten' as const, count: currentStreak.count + 1 },
      },
      loss: {
        win: { type: 'loss' as const, count: 1 },
        draw: { type: 'loss' as const, count: 1 },
        loss: { type: 'loss' as const, count: currentStreak.count + 1 },
        unbeaten: { type: 'loss' as const, count: 1 },
      },
    };

    return (
      streakMap[newResult][currentStreak.type] || { type: newResult, count: 1 }
    );
  }
}
