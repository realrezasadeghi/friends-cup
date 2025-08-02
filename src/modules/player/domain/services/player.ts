import { MatchResult, PlayerStats } from '../models';
import { PlayerStatsCalculator } from './player-stats-calculator';

export class PlayerStatsService {
  constructor(private calculator: PlayerStatsCalculator) {}

  createEmptyStats(playerId: string): PlayerStats {
    return {
      playerId,
      totalMatches: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsScored: 0,
      goalsConceded: 0,
      tournamentsWon: 0,
      tournamentsParticipated: 0,
      winRate: 0,
      averageGoalsPerMatch: 0,
      cleanSheets: 0,
      biggestWin: null,
      currentStreak: { type: 'unbeaten', count: 0 },
    };
  }

  updateStatsFromMatch(
    currentStats: PlayerStats,
    matchResult: MatchResult,
  ): PlayerStats {
    const result = this.calculator.determineMatchResult(
      matchResult.playerScore,
      matchResult.opponentScore,
    );

    const updatedStats = {
      ...currentStats,
      totalMatches: currentStats.totalMatches + 1,
      wins: currentStats.wins + (result === 'win' ? 1 : 0),
      draws: currentStats.draws + (result === 'draw' ? 1 : 0),
      losses: currentStats.losses + (result === 'loss' ? 1 : 0),
      goalsScored: currentStats.goalsScored + matchResult.playerScore,
      goalsConceded: currentStats.goalsConceded + matchResult.opponentScore,
      cleanSheets:
        currentStats.cleanSheets + (matchResult.opponentScore === 0 ? 1 : 0),
      currentStreak: this.calculator.updateStreak(
        currentStats.currentStreak,
        result,
      ),
    };

    // Update calculated fields
    updatedStats.winRate = this.calculator.calculateWinRate(
      updatedStats.wins,
      updatedStats.totalMatches,
    );
    updatedStats.averageGoalsPerMatch = this.calculator.calculateAverageGoals(
      updatedStats.goalsScored,
      updatedStats.totalMatches,
    );

    // Update biggest win if applicable
    if (result === 'win') {
      const goalDiff = matchResult.playerScore - matchResult.opponentScore;
      const currentBiggestDiff = currentStats.biggestWin
        ? parseInt(currentStats.biggestWin.score.split('-')[0]) -
          parseInt(currentStats.biggestWin.score.split('-')[1])
        : 0;

      if (goalDiff > currentBiggestDiff) {
        updatedStats.biggestWin = {
          opponentId: matchResult.opponentId,
          score: `${matchResult.playerScore}-${matchResult.opponentScore}`,
          date: matchResult.date,
        };
      }
    }

    return updatedStats;
  }
}
