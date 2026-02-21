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

export function useGetSubscriberCount() {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['subscriberCount'],
    queryFn: async () => {
      if (!actor) return BigInt(92);
      return actor.getSubscriberCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Refetch every 5 seconds for real-time updates
  });
}

export function useSubscribe() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.subscribe();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriberCount'] });
    },
  });
}

export function useUpdateSubscriberCount() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newCount: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateSubscriberCount(newCount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriberCount'] });
    },
  });
}
