import Navigation from "@/components/Navigation";
import { Music2, Headphones, Radio } from "lucide-react";
import soundBg from "@/assets/photo-moon.jpg";

const Sound = () => {
  const projects = [
    {
      title: "Latest Release",
      description: "New single dropping soon - Stay tuned for audio-visual experience",
      status: "Coming Soon",
    },
    {
      title: "Sound Gallery",
      description: "Explore the sonic landscape of past and present works",
      status: "Available",
    },
    {
      title: "Audio Stories",
      description: "Narratives told through sound and atmosphere",
      status: "In Progress",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${soundBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex p-6 rounded-full bg-primary/20 mb-6 animate-glow-pulse">
            <Music2 className="h-12 w-12 text-primary" />
          </div>
          <h1 className="chalk-heading text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Sound
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Where melodies meet emotion and stories unfold through rhythm
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 border border-border hover:border-primary transition-all duration-500 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary">
                    {project.status}
                  </span>
                </div>
                <p className="text-muted-foreground">
                  {project.description}
                </p>
              </div>
            ))}
          </div>

          {/* News Section */}
          <div className="bg-card rounded-2xl p-12 border border-border">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-xl bg-accent/20">
                <Radio className="h-8 w-8 text-accent" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Latest News</h2>
            </div>
            <div className="space-y-6">
              <div className="pb-6 border-b border-border last:border-0">
                <div className="flex items-start gap-4">
                  <Headphones className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">December 2024</p>
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      New Audio-Visual Project in Development
                    </h4>
                    <p className="text-muted-foreground">
                      Working on an immersive audio-visual experience that blends sound design with visual storytelling. Expected release: Q1 2025.
                    </p>
                  </div>
                </div>
              </div>
              <div className="pb-6 border-b border-border last:border-0">
                <div className="flex items-start gap-4">
                  <Headphones className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">November 2024</p>
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      Sound Design Workshop
                    </h4>
                    <p className="text-muted-foreground">
                      Exploring new techniques in spatial audio and atmospheric composition. Experimenting with binaural recording methods.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sound;
