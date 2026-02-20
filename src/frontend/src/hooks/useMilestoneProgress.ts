import { useState, useEffect } from 'react';
import { useCompleteMilestone, useAddUser } from './useQueries';
import type { UserId } from '../backend';

const STORAGE_KEY = 'pizzapug_user_id';
const STORAGE_PROGRESS_KEY = 'pizzapug_progress';

export function useMilestoneProgress() {
  const [userId, setUserId] = useState<UserId | null>(null);
  const [progress, setProgress] = useState(85); // Start at 85% as specified
  const [isInitialized, setIsInitialized] = useState(false);

  const addUserMutation = useAddUser();
  const completeMilestoneMutation = useCompleteMilestone();

  // Initialize user on mount
  useEffect(() => {
    const initUser = async () => {
      const storedUserId = localStorage.getItem(STORAGE_KEY);
      const storedProgress = localStorage.getItem(STORAGE_PROGRESS_KEY);

      if (storedProgress) {
        setProgress(parseInt(storedProgress, 10));
      }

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

  const incrementProgress = async (milestoneId: 1 | 2) => {
    if (!userId) return;

    try {
      // Complete milestone in backend
      await completeMilestoneMutation.mutateAsync({ userId, milestoneId: BigInt(milestoneId) });

      // Increment progress locally (each action adds 5%)
      const newProgress = Math.min(progress + 5, 100);
      setProgress(newProgress);
      localStorage.setItem(STORAGE_PROGRESS_KEY, newProgress.toString());
    } catch (error) {
      console.error('Failed to complete milestone:', error);
    }
  };

  const handleSubscribe = () => incrementProgress(1);
  const handleNewsletter = () => incrementProgress(2);

  return {
    progress,
    handleSubscribe,
    handleNewsletter,
    isInitialized,
    isLoading: completeMilestoneMutation.isPending,
  };
}
