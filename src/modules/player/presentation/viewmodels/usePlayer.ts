import { useInjection } from '@/src/shared/presentation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { IFindAllPlayerUseCase } from '../../application';
import { ICreatePlayerUseCase } from '../../application/usecases/create-player';

export const usePlayerViewModel = () => {
  const findAllPlayerUseCase = useInjection<IFindAllPlayerUseCase>(
    'FindAllPlayerUseCase',
  );

  const createPlayerUseCase = useInjection<ICreatePlayerUseCase>(
    'CreatePlayerUseCase',
  );

  const { data: players, isLoading: isPlayersLoading } = useQuery({
    initialData: [],
    queryKey: ['find-all-player'],
    queryFn: findAllPlayerUseCase.execute,
  });

  const { mutateAsync: createPlayer, isPending: isPlayerCreating } =
    useMutation({
      mutationFn: createPlayerUseCase.execute,
    });

  return {
    players: players,
    createPlayer,
    isPlayersLoading,
    isPlayerCreating,
  };
};
