import z from 'zod';
import { TournamentType } from '../../domain';

export const createTournamentSchema = z.object({
  name: z.string().min(3,'Name must be 3 characters'),
  description: z.string().optional(),
  type: z.enum<TournamentType[]>([
    TournamentType.ROUND_ROBIN,
    TournamentType.KNOCKOUT,
    TournamentType.LEAGUE,
    TournamentType.GROUP_KNOCKOUT,
  ]),
  participantIds: z.array(z.string()),
  settings: z.object({
    pointsForWin: z.number(),
    pointsForDraw: z.number(),
    pointsForLoss: z.number(),
    useAwayGoals: z.boolean(),
    numberOfLegs: z.union([z.literal(1), z.literal(2)]),
  }),
});
