export interface HeadToHead {
  id: string;
  player1Id: string;
  player2Id: string;
  totalMatches: number;
  player1Wins: number;
  player2Wins: number;
  draws: number;
  player1Goals: number;
  player2Goals: number;
  lastMatchDate?: Date;
  lastMatchScore?: string;
  lastMatchWinnerId?: string;
}