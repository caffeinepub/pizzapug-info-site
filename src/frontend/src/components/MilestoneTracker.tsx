import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Youtube, Mail, Loader2 } from 'lucide-react';
import { useMilestoneProgress } from '../hooks/useMilestoneProgress';

export default function MilestoneTracker() {
  const { 
    subscriberCount, 
    subscriberGoal, 
    progress, 
    handleSubscribe, 
    handleNewsletter, 
    isLoading,
    isLoadingCount 
  } = useMilestoneProgress();

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-background via-muted to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmEwMDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMyIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground mb-4">
              Help Frankie Get His{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pizza-sauce via-pizza-cheese to-pizza-crust">
                Golden Crust
              </span>
            </h2>
          </div>

          {/* Progress Bar Section */}
          <div className="bg-card rounded-3xl shadow-2xl p-8 md:p-12 border-4 border-pizza-cheese/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pizza-cheese/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-pizza-sauce/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative">
              {/* Subscriber Count Display */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-pizza-sauce/10 via-pizza-cheese/10 to-pizza-crust/10 px-8 py-4 rounded-full border-2 border-pizza-cheese/30">
                  {isLoadingCount ? (
                    <Loader2 className="w-5 h-5 animate-spin text-pizza-cheese" />
                  ) : (
                    <>
                      <span className="text-3xl md:text-4xl font-black text-pizza-sauce">
                        {subscriberCount}
                      </span>
                      <span className="text-xl md:text-2xl font-bold text-muted-foreground">/</span>
                      <span className="text-2xl md:text-3xl font-bold text-foreground">
                        {subscriberGoal}
                      </span>
                      <span className="text-lg md:text-xl font-semibold text-muted-foreground">
                        Subscribers
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Progress visualization */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img 
                      src="/assets/generated/frankie-running.dim_200x200.png" 
                      alt="Frankie running"
                      className="w-16 h-16 md:w-20 md:h-20 object-contain animate-bounce"
                      style={{
                        transform: `translateX(${progress * 0.8}%)`,
                        transition: 'transform 0.5s ease-out'
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <img 
                      src="/assets/generated/pepperoni-pizza-goal.dim_400x400.png" 
                      alt="Pepperoni pizza goal"
                      className="w-20 h-20 md:w-24 md:h-24 object-contain"
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <Progress 
                    value={progress} 
                    className="h-8 bg-muted border-2 border-pizza-crust/30"
                  />
                  <div 
                    className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="h-full bg-gradient-to-r from-pizza-sauce via-pizza-cheese to-pizza-crust animate-pulse"></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg md:text-xl font-black text-white drop-shadow-lg">
                      {progress.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8 text-center">
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Frankie the Pug is on a mission to become the internet's favorite pizza critic, 
                  but he can't do it without his pit crew! Jonathan is working hard behind the scenes 
                  to capture every snout-twitch and crust-crunch, and we're currently at{' '}
                  <span className="font-bold text-pizza-sauce">{subscriberCount} subscribers</span> out of our{' '}
                  <span className="font-bold text-pizza-cheese">{subscriberGoal} subscriber goal</span>. 
                  When we hit the goal, Jonathan is letting Frankie do 
                  a live 'Unboxing' of a custom-made doggy deep dish! Join the Pizza Pug pack today 
                  and help a hungry pug fulfill his destiny.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-pizza-sauce to-red-600 hover:from-red-700 hover:to-pizza-sauce text-white font-bold text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
                  onClick={handleSubscribe}
                  disabled={isLoading || progress >= 100}
                  asChild
                >
                  <a
                    href="https://m.youtube.com/@PizzaLovesPugs-11"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3"
                  >
                    {isLoading ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <Youtube className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    )}
                    Subscribe on YouTube
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="bg-gradient-to-r from-pizza-cheese to-pizza-crust hover:from-pizza-crust hover:to-pizza-cheese text-foreground border-2 border-pizza-cheese font-bold text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
                  onClick={handleNewsletter}
                  disabled={isLoading || progress >= 100}
                >
                  <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  Join Newsletter
                </Button>
              </div>

              {progress >= 100 && (
                <div className="mt-8 text-center">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pizza-cheese to-pizza-crust px-6 py-3 rounded-full border-2 border-pizza-sauce shadow-lg">
                    <span className="text-lg font-black text-foreground">
                      🎉 Goal Reached! Frankie's getting his pizza! 🍕
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
