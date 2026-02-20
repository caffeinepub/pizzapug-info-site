import { SiYoutube } from 'react-icons/si';
import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'pizzapug-site';

  return (
    <footer className="bg-card border-t-2 border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pizza-sauce to-pizza-cheese flex items-center justify-center">
              <SiYoutube className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-foreground">PizzaPug</p>
              <p className="text-sm text-muted-foreground">YouTuber & Content Creator</p>
            </div>
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="text-sm text-muted-foreground">
              © {currentYear} PizzaPug. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-end gap-1">
              Built with <Heart className="w-4 h-4 text-pizza-sauce fill-pizza-sauce" /> using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pizza-sauce hover:text-pizza-cheese font-semibold transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
