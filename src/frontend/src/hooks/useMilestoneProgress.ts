import { useGetSubscriberCount, useSubscribe, useCompleteMilestone, useAddUser } from './useQueries';
import { useState, useEffect } from 'react';
import type { UserId } from '../backend';

const STORAGE_KEY = 'pizzapug_user_id';
const SUBSCRIBER_GOAL = 1000;

export function useMilestoneProgress() {
  const [userId, setUserId] = useState<UserId | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  const addUserMutation = useAddUser();
  const subscribeMutation = useSubscribe();
  const completeMilestoneMutation = useCompleteMilestone();
  const { data: subscriberCount, isLoading: isLoadingCount, error } = useGetSubscriberCount();

  // Initialize user on mount
  useEffect(() => {
    const initUser = async () => {
      const storedUserId = localStorage.getItem(STORAGE_KEY);

      if (storedUserId) {
        setUserId(BigInt(storedUserId));
      } else {
        // Create a new user
        try {
          const newUserId = await addUserMutation.mutateAsync('Anonymous User');
          setUserId(newUserId);
          localStorage.setItem(STORAGE_KEY, newUserId.toString());
        } catch (error) {
          console.error('Failed to create user:', error);
        }
      }
      setIsInitialized(true);
    };

    initUser();
  }, []);

  const handleSubscribe = async () => {
    try {
      await subscribeMutation.mutateAsync();
    } catch (error) {
      console.error('Failed to subscribe:', error);
    }
  };

  const handleNewsletter = async () => {
    if (!userId) return;

    try {
      await completeMilestoneMutation.mutateAsync({ userId, milestoneId: BigInt(2) });
    } catch (error) {
      console.error('Failed to complete newsletter milestone:', error);
    }
  };

  const currentCount = subscriberCount ? Number(subscriberCount) : 92;
  const progress = Math.min((currentCount / SUBSCRIBER_GOAL) * 100, 100);

  return {
    subscriberCount: currentCount,
    subscriberGoal: SUBSCRIBER_GOAL,
    progress,
    handleSubscribe,
    handleNewsletter,
    isInitialized,
    isLoading: subscribeMutation.isPending || completeMilestoneMutation.isPending,
    isLoadingCount,
    error,
  };
}
