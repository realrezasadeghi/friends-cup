export enum TournamentType {
  ROUND_ROBIN = 'ROUND_ROBIN',
  KNOCKOUT = 'KNOCKOUT',
  LEAGUE = 'LEAGUE',
  GROUP_KNOCKOUT = 'GROUP_KNOCKOUT',
}

export enum TournamentStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface TournamentSettings {
  pointsForWin: number;
  pointsForDraw: number;
  pointsForLoss: number;
  useAwayGoals: boolean;
  numberOfLegs: 1 | 2;
}

export interface Tournament {
  id: string;
  name: string;
  description?: string;
  type: TournamentType;
  status: TournamentStatus;
  participantIds: string[];
  settings: TournamentSettings;
  createdAt: Date;
  updatedAt: Date;
}
