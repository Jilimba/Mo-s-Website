import { Link } from "react-router-dom";
import { Music, Camera, Heart, ArrowRight, User } from "lucide-react";
import heroImage from "@/assets/hero-ocean.jpg";

const Index = () => {
  const dimensions = [
    {
      title: "About",
      description: "Learn about Mondhliwethu and the creative vision",
      icon: User,
      link: "/about",
      gradient: "from-[#8B7355] to-[#6B5644]",
    },
    {
      title: "Sound",
      description: "Music, audio-visual storytelling, and creative news",
      icon: Music,
      link: "/sound",
      gradient: "from-[#8B6F47] to-[#A0826D]",
    },
    {
      title: "Sight",
      description: "Photography gallery and visual lens exploration",
      icon: Camera,
      link: "/sight",
      gradient: "from-[#6B8E23] to-[#556B2F]",
    },
    {
      title: "Feel",
      description: "Poetic expressions of emotion and human connection",
      icon: Heart,
      link: "/feel",
      gradient: "from-[#CD853F] to-[#8B4513]",
    },
  ];

  const scrollToDimensions = () => {
    document.getElementById('dimensions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-start justify-center overflow-hidden pt-16 md:pt-24">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="chalk-heading text-6xl md:text-8xl font-bold mb-4 text-white">
            ThroughMo'sEye
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Experience the world through my creative outlets
          </p>
          <button 
            onClick={scrollToDimensions}
            className="cursor-pointer hover:scale-110 transition-transform mt-8"
            aria-label="Scroll to dimensions"
          >
            <ArrowRight className="h-8 w-8 animate-bounce text-white rotate-90" />
          </button>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
          <p className="text-white/80 italic text-lg">Umntu Ngumuntu Ngabantu</p>
        </div>
      </section>

      {/* Dimensions Section */}
      <section id="dimensions" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {dimensions.map((dimension, index) => {
              const Icon = dimension.icon;
              return (
                  <Link
                  key={dimension.title}
                  to={dimension.link}
                  className="group relative bg-card rounded-2xl p-8 border border-border hover:border-[#8B6F47] transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500" 
                       style={{ background: `linear-gradient(135deg, #8B6F47, #6B8E23)` }} 
                  />
                  
                  <div className="relative z-10">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${dimension.gradient} mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-4 text-foreground group-hover:text-[#8B6F47] transition-colors">
                      {dimension.title}
                    </h2>
                    
                    <p className="text-muted-foreground mb-6">
                      {dimension.description}
                    </p>
                    
                    <div className="flex items-center gap-2 text-[#8B6F47] group-hover:gap-4 transition-all">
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
      <footer className="py-16 text-center text-muted-foreground">
        <p>&copy; 2025 Mondhliwehthu. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
