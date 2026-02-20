import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserId, MilestoneId } from '../backend';

export function useAddUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addUser(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

export function useCompleteMilestone() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, milestoneId }: { userId: UserId; milestoneId: MilestoneId }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.completeMilestone(userId, milestoneId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['milestones'] });
    },
  });
}

export function useCheckMilestoneCompletion(userId: UserId | null, milestoneId: MilestoneId) {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['milestones', userId?.toString() ?? null, milestoneId.toString()],
    queryFn: async () => {
      if (!actor || !userId) return false;
      return actor.checkMilestoneCompletion(userId, milestoneId);
    },
    enabled: !!actor && !isFetching && userId !== null,
  });
}
