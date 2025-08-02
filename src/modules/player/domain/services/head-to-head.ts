import { HeadToHead, MatchResult } from '../models';
import { PlayerStatsCalculator } from './player-stats-calculator';

export class HeadToHeadService {
  constructor(private calculator: PlayerStatsCalculator) {}

  createEmptyHeadToHead(player1Id: string, player2Id: string): HeadToHead {
    return {
      id: this.generateId(player1Id, player2Id),
      player1Id,
      player2Id,
      totalMatches: 0,
      player1Wins: 0,
      player2Wins: 0,
      draws: 0,
      player1Goals: 0,
      player2Goals: 0,
    };
  }

  updateFromMatch(
    h2h: HeadToHead,
    matchResult: MatchResult,
    isPlayer1: boolean,
  ): HeadToHead {
    const player1Score = isPlayer1
      ? matchResult.playerScore
      : matchResult.opponentScore;

    const player2Score = isPlayer1
      ? matchResult.opponentScore
      : matchResult.playerScore;
      
    const result = this.calculator.determineMatchResult(
      player1Score,
      player2Score,
    );

    return {
      ...h2h,
      totalMatches: h2h.totalMatches + 1,
      player1Wins: h2h.player1Wins + (result === 'win' ? 1 : 0),
      player2Wins: h2h.player2Wins + (result === 'loss' ? 1 : 0),
      draws: h2h.draws + (result === 'draw' ? 1 : 0),
      player1Goals: h2h.player1Goals + player1Score,
      player2Goals: h2h.player2Goals + player2Score,
      lastMatchDate: matchResult.date,
      lastMatchScore: `${player1Score}-${player2Score}`,
      lastMatchWinnerId:
        result === 'win'
          ? h2h.player1Id
          : result === 'loss'
            ? h2h.player2Id
            : undefined,
    };
  }

  private generateId(player1Id: string, player2Id: string): string {
    // Always generate consistent ID regardless of order
    return [player1Id, player2Id].sort().join('_');
  }
}
