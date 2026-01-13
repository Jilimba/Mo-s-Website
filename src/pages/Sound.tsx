import Navigation from "@/components/Navigation";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingElements from "@/components/FloatingElements";
import ParallaxLayer from "@/components/ParallaxLayer";
import { Music2, Headphones, Radio, Play } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import soundBg from "@/assets/photo-moon.jpg";

const Sound = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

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
    <div className="min-h-screen bg-background relative">
      <FloatingElements />
      <Navigation />
      
      {/* Hero Section with Parallax */}
      <section 
        ref={heroRef}
        className="relative h-[60vh] flex items-center justify-center overflow-hidden"
      >
        <motion.div 
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ 
            backgroundImage: `url(${soundBg})`,
            y: backgroundY,
            scale: backgroundScale,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
        
        {/* Floating parallax orbs */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "50%"]) }}
        >
          <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-primary/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
        </motion.div>
        
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.div 
            className="inline-flex p-6 rounded-full bg-primary/20 mb-6 animate-glow-pulse"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <Music2 className="h-12 w-12 text-primary" />
          </motion.div>
          <motion.h1 
            className="chalk-heading text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Sound
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Where melodies meet emotion and stories unfold through rhythm
          </motion.p>
        </motion.div>
      </section>

      {/* SoundCloud Player Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <ParallaxLayer speed={0.1}>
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
          </ParallaxLayer>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {projects.map((project, index) => (
              <ParallaxLayer key={index} speed={0.08 + index * 0.04}>
                <ScrollReveal delay={index * 0.1}>
                  <div className="bg-card rounded-2xl p-8 border border-border hover:border-primary transition-all duration-500">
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
              </ParallaxLayer>
            ))}
          </div>

          {/* News Section */}
          <ParallaxLayer speed={0.15}>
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
          </ParallaxLayer>
        </div>
      </section>
    </div>
  );
};

export default Sound;
