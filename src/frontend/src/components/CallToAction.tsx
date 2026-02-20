import { Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CallToAction() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-pizza-sauce via-pizza-cheese to-pizza-crust relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white drop-shadow-2xl">
              Ready to Join the Fun?
            </h2>
            <p className="text-xl md:text-2xl text-pizza-light font-semibold drop-shadow-lg">
              Visit Frankie's channel and discover amazing pizza reviews!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-white text-pizza-sauce hover:bg-pizza-light font-bold text-lg px-8 py-6 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 group"
              asChild
            >
              <a 
                href="https://m.youtube.com/@PizzaLovesPugs-11" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <Youtube className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Visit PizzaLovesPugs
              </a>
            </Button>
          </div>

          <div className="pt-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border-2 border-white/40">
              <span className="text-white font-semibold">Don't forget to subscribe and hit that notification bell! 🔔</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
