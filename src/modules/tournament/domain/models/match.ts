export enum MatchStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  POSTPONED = 'POSTPONED',
  CANCELLED = 'CANCELLED',
}

export interface Match {
  id: string;
  tournamentId: string;
  round: number;
  homeParticipantId: string;
  awayParticipantId: string;
  homeScore?: number;
  awayScore?: number;
  scheduledDate?: Date;
  playedDate?: Date;
  status: MatchStatus;
  isOvertime?: boolean;
  homePenalties?: number;
  awayPenalties?: number;
}
