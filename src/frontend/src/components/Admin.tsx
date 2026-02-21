import { useState, FormEvent, useEffect } from 'react';
import { useGetSubscriberCount, useUpdateSubscriberCount } from '../hooks/useQueries';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner';
import { Loader2, RefreshCw } from 'lucide-react';

export default function Admin() {
  const { data: currentCount, isLoading: isLoadingCount, refetch } = useGetSubscriberCount();
  const updateMutation = useUpdateSubscriberCount();
  const [inputValue, setInputValue] = useState('');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Auto-refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [refetch]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const newCount = parseInt(inputValue, 10);

    if (isNaN(newCount) || newCount < 0) {
      toast.error('Please enter a valid positive number');
      return;
    }

    updateMutation.mutate(BigInt(newCount), {
      onSuccess: () => {
        toast.success('Subscriber count updated successfully!');
        setInputValue('');
        setLastUpdate(new Date());
      },
      onError: (error) => {
        toast.error(`Failed to update: ${error.message}`);
      },
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="fixed top-4 right-4 z-50 w-80 max-w-[calc(100vw-2rem)]">
      <Card className="border-2 border-primary/20 shadow-2xl bg-background/95 backdrop-blur-sm">
        <CardHeader className="space-y-1 pb-3">
          <CardTitle className="text-lg font-bold text-primary">
            Admin Panel
          </CardTitle>
          <CardDescription className="text-xs">
            Auto-updates every 5 seconds
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="space-y-4">
            <div className="p-3 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-muted-foreground">Current Subscriber Count</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <RefreshCw className="h-3 w-3 animate-spin" />
                  <span>{formatTime(lastUpdate)}</span>
                </div>
              </div>
              {isLoadingCount ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-3 w-3 animate-spin text-primary" />
                  <span className="text-xs text-muted-foreground">Loading...</span>
                </div>
              ) : (
                <p className="text-2xl font-bold text-primary">
                  {currentCount?.toString() ?? '92'}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="subscriberCount" className="text-xs font-medium">
                  New Subscriber Count
                </Label>
                <Input
                  id="subscriberCount"
                  type="number"
                  min="0"
                  placeholder="Enter new count"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={updateMutation.isPending}
                  className="text-sm h-9"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={updateMutation.isPending || !inputValue}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-9 text-sm"
              >
                {updateMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                    Updating...
                  </>
                ) : (
                  'Update Count'
                )}
              </Button>
            </form>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
