import { Link } from "react-router-dom";
import { Music, Camera, Heart, ArrowRight } from "lucide-react";
import heroImage from "@/assets/photo-dubai.jpg";

const Index = () => {
  const dimensions = [
    {
      title: "Sound",
      description: "Music, audio-visual storytelling, and creative news",
      icon: Music,
      link: "/sound",
      gradient: "from-primary to-primary-glow",
    },
    {
      title: "Sight",
      description: "Photography gallery and visual lens exploration",
      icon: Camera,
      link: "/sight",
      gradient: "from-accent to-secondary",
    },
    {
      title: "Feel",
      description: "Poetic expressions of emotion and human connection",
      icon: Heart,
      link: "/feel",
      gradient: "from-secondary to-accent",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="chalk-heading text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            ThroughMo'sEye
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Experience art through three dimensions: Sound, Sight, and Feel
          </p>
          <div className="flex flex-col items-center gap-4">
            <p className="text-foreground/60 italic">A creative rebellion by Mondhliwehthu</p>
            <ArrowRight className="h-6 w-6 animate-bounce text-accent" />
          </div>
        </div>
      </section>

      {/* Dimensions Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {dimensions.map((dimension, index) => {
              const Icon = dimension.icon;
              return (
                <Link
                  key={dimension.title}
                  to={dimension.link}
                  className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500" 
                       style={{ background: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))` }} 
                  />
                  
                  <div className="relative z-10">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${dimension.gradient} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="h-8 w-8 text-background" />
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-4 text-foreground group-hover:text-accent transition-colors">
                      {dimension.title}
                    </h2>
                    
                    <p className="text-muted-foreground mb-6">
                      {dimension.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-accent group-hover:gap-4 transition-all">
                      <span className="text-sm font-medium">Explore</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-muted-foreground">
        <p>&copy; 2025 Mondhliwehthu. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
