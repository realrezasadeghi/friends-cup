export interface PlayerStats {
  playerId: string;
  totalMatches: number;
  wins: number;
  draws: number;
  losses: number;
  goalsScored: number;
  goalsConceded: number;
  tournamentsWon: number;
  tournamentsParticipated: number;
  winRate: number;
  averageGoalsPerMatch: number;
  cleanSheets: number;
  biggestWin: {
    opponentId: string;
    score: string;
    date: Date;
  } | null;
  currentStreak: {
    type: 'win' | 'draw' | 'loss' | 'unbeaten';
    count: number;
  };
}