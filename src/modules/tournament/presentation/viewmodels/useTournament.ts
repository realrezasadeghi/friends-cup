import { useInjection } from '@/src/shared/presentation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import {
  ICreateTournamentUseCase,
  IDeleteTournamentUseCase,
  IFindAllTournamentUseCase,
} from '../../application/';
import { TournamentStatus } from '../../domain';

export const useTournamentViewModel = () => {
  const createTournamentUseCase = useInjection<ICreateTournamentUseCase>(
    'CreateTournamentUseCase',
  );

  const deleteTournamentUseCase = useInjection<IDeleteTournamentUseCase>(
    'DeleteTournamentUseCase',
  );

  const findAllTournament =
    useInjection<IFindAllTournamentUseCase>('FindAllTournament');

  const {
    data: tournaments,
    refetch: refetchTournament,
    isLoading: isTournamentsLoading,
  } = useQuery({
    queryKey: ['find-all-tournament'],
    initialData: [],
    queryFn: () => findAllTournament.execute(),
  });

  const { mutateAsync: deleteTournament, isPending: isTournamentDeleting } =
    useMutation({
      mutationFn: deleteTournamentUseCase.execute,
      onSuccess() {
        refetchTournament();
      },
    });

  const { mutateAsync: createTournament, isPending: isTournamentCreating } =
    useMutation({
      mutationFn: createTournamentUseCase.execute,
      onSuccess() {
        refetchTournament();
      },
    });

  const statistics = useMemo(() => {
    if (!tournaments) return { active: 0, completed: 0, total: 0 };

    return {
      total: tournaments.length,
      active: tournaments.filter((t) => t.status === TournamentStatus.ACTIVE)
        .length,
      completed: tournaments.filter(
        (t) => t.status === TournamentStatus.COMPLETED,
      ).length,
    };
  }, [tournaments]);

  return {
    statistics,
    tournaments,
    createTournament,
    deleteTournament,
    isTournamentsLoading,
    refetchTournament,
    isTournamentCreating,
    isTournamentDeleting,
  };
};
