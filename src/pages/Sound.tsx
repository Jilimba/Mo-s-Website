import Navigation from "@/components/Navigation";
import ScrollReveal from "@/components/ScrollReveal";
import { Music2, Headphones, Radio, Play } from "lucide-react";
import soundBg from "@/assets/photo-moon.jpg";

const Sound = () => {
  // Replace this with your actual SoundCloud profile or playlist URL
  const soundcloudEmbedUrl = "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/playlists/1&color=%23cc7832&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true";

  const projects = [
    {
      title: "Latest Release",
      description: "New single dropping soon - Stay tuned for audio-visual experience",
      status: "Coming Soon",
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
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

      {/* SoundCloud Player Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="bg-card rounded-2xl p-8 md:p-12 border border-border hover:border-primary/50 transition-all duration-500">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 rounded-xl bg-primary/20">
                  <Play className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-foreground">Listen Now</h2>
                  <p className="text-muted-foreground">Stream Mo's latest tracks</p>
                </div>
              </div>
              
              {/* SoundCloud Embed */}
              <div className="rounded-xl overflow-hidden bg-background/50">
                <iframe 
                  width="100%" 
                  height="450" 
                  scrolling="no" 
                  frameBorder="no" 
                  allow="autoplay"
                  src={soundcloudEmbedUrl}
                  className="w-full"
                  title="SoundCloud Player"
                />
              </div>
              
              <p className="text-sm text-muted-foreground mt-6 text-center">
                Follow on SoundCloud for updates and new releases
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {projects.map((project, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className="bg-card rounded-2xl p-8 border border-border hover:border-primary transition-all duration-500"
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
              </ScrollReveal>
            ))}
          </div>

          {/* News Section */}
          <ScrollReveal delay={0.2}>
            <div className="bg-card rounded-2xl p-12 border border-border">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 rounded-xl bg-accent/20">
                  <Radio className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Latest News</h2>
              </div>
              <div className="space-y-6">
                <ScrollReveal delay={0.3}>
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
                </ScrollReveal>
                <ScrollReveal delay={0.4}>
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
                </ScrollReveal>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Sound;
