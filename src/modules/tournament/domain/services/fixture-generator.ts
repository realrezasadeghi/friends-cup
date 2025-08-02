import { Match, MatchStatus } from '../models/match';

export class FixtureGenerator {
  generateRoundRobin(
    participantIds: string[],
  ): Omit<Match, 'id' | 'tournamentId'>[] {
    const n = participantIds.length;
    const fixtures: Omit<Match, 'id' | 'tournamentId'>[] = [];

    const teams = [...participantIds];
    if (n % 2 !== 0) {
      teams.push('BYE');
    }

    const totalRounds = teams.length - 1;

    for (let round = 0; round < totalRounds; round++) {
      for (let i = 0; i < teams.length / 2; i++) {
        const home = teams[i];
        const away = teams[teams.length - 1 - i];

        if (home !== 'BYE' && away !== 'BYE') {
          fixtures.push({
            round: round + 1,
            homeParticipantId: home,
            awayParticipantId: away,
            status: MatchStatus.SCHEDULED,
          });
        }
      }

      teams.splice(1, 0, teams.pop()!);
    }

    return fixtures;
  }

  generateKnockout(
    participantIds: string[],
  ): Omit<Match, 'id' | 'tournamentId'>[] {
    const fixtures: Omit<Match, 'id' | 'tournamentId'>[] = [];
    let currentRound = [...participantIds];
    let round = 1;

    while (currentRound.length > 1) {
      const roundFixtures: typeof fixtures = [];

      for (let i = 0; i < currentRound.length; i += 2) {
        if (i + 1 < currentRound.length) {
          roundFixtures.push({
            round,
            status: MatchStatus.SCHEDULED,
            homeParticipantId: currentRound[i],
            awayParticipantId: currentRound[i + 1],
          });
        }
      }

      fixtures.push(...roundFixtures);
      currentRound = new Array(Math.ceil(currentRound.length / 2)).fill('TBD');
      round++;
    }

    return fixtures;
  }
}
