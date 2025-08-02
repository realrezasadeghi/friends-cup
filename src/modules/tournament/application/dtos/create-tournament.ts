import { TournamentSettings, TournamentType } from "../../domain/models";

export interface CreateTournamentDto {
  name: string;
  description?: string;
  type: TournamentType;
  participantIds: string[];
  settings: TournamentSettings;
}