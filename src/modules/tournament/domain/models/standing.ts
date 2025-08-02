export interface Standing {
  tournamentId: string;
  participantId: string;
  position: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: MatchResultType[]; // Last 5 matches
  updatedAt: Date;
}

export enum MatchResultType {
  WIN = 'W',
  DRAW = 'D',
  LOSS = 'L',
}