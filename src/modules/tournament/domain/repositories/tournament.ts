import { Match } from '../models/match';
import { Tournament } from '../models/tournament';

export interface ITournamentRepository {
  save(tournament: Tournament): Promise<void>;
  findById(id: string): Promise<Tournament | null>;
  findAll(): Promise<Tournament[]>;
  update(tournament: Tournament): Promise<void>;
  delete(id: string): Promise<void>;
  saveMatches(matches: Match[]): Promise<void>;
  findMatchesByTournamentId(tournamentId: string): Promise<Match[]>;
  findMatchesByPlayerId(playerId: string): Promise<Match[]>;
  findMatchesBetweenPlayers(
    player1Id: string,
    player2Id: string,
  ): Promise<Match[]>;
  updateMatch(match: Match): Promise<void>;
}
