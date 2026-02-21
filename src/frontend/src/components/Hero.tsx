import Logo from './Logo';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pizza-crust via-pizza-sauce to-pizza-cheese">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="/assets/generated/hero-banner.dim_1920x600.png" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="flex flex-col items-center text-center space-y-8">
          <Logo />
          
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight drop-shadow-2xl">
              PizzaPug
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-pizza-light drop-shadow-lg">
              Your Favorite Gaming & Entertainment YouTuber
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-white/30">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-white font-semibold text-sm md:text-base">Creating Epic Content Weekly</span>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
