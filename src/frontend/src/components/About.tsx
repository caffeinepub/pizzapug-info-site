import { Gamepad2, Video, Users, Sparkles } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Gamepad2,
      title: 'Gaming Content',
      description: 'Epic gameplay, walkthroughs, and gaming challenges that keep you entertained'
    },
    {
      icon: Video,
      title: 'Creative Videos',
      description: 'Unique content that blends humor, creativity, and pure entertainment'
    },
    {
      icon: Users,
      title: 'Community Focused',
      description: 'Building an amazing community of fans who love great content'
    },
    {
      icon: Sparkles,
      title: 'Always Fresh',
      description: 'Regular uploads with new and exciting content to discover'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-foreground">
              Who is <span className="text-pizza-sauce">PizzaPug</span>?
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-pizza-sauce via-pizza-cheese to-pizza-crust mx-auto rounded-full"></div>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-center">
              PizzaPug is a dynamic YouTuber who brings energy, creativity, and passion to every video. 
              Known for entertaining gaming content, hilarious commentary, and a unique personality that 
              shines through the screen, PizzaPug has built a loyal following of fans who can't get enough 
              of the content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-card rounded-2xl p-6 border-2 border-border hover:border-pizza-sauce transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-pizza-sauce to-pizza-cheese flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-pizza-sauce/10 via-pizza-cheese/10 to-pizza-crust/10 rounded-3xl p-8 md:p-12 border-2 border-pizza-sauce/20">
            <div className="text-center space-y-4">
              <p className="text-xl md:text-2xl font-bold text-foreground">
                "Creating content that makes people smile is what I do best!"
              </p>
              <p className="text-lg text-muted-foreground">- PizzaPug</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
