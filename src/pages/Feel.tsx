import Navigation from "@/components/Navigation";
import ScrollReveal from "@/components/ScrollReveal";
import { Heart, Sparkles } from "lucide-react";
import feelBg from "@/assets/photo-fields.jpg";

const Feel = () => {
  const poems = [
    {
      title: "Through the Lens",
      content: "In the silence between shutter clicks,\nI find stories waiting to be told.\nEach frame a heartbeat,\nEach moment gold.",
      date: "Winter 2024",
    },
    {
      title: "Sound Waves",
      content: "Melodies dance in the spaces\nWhere words fear to tread.\nRhythms speak what hearts whisper,\nIn frequencies of the unsaid.",
      date: "Autumn 2024",
    },
    {
      title: "Human Connection",
      content: "We are all stories unfinished,\nChapters written in the air.\nIn every glance, a universe,\nIn every touch, a prayer.",
      date: "Summer 2024",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${feelBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex p-6 rounded-full bg-secondary/20 mb-6 animate-glow-pulse">
            <Heart className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="chalk-heading text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Feel
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Words woven with emotion, reflections on the human experience
          </p>
        </div>
      </section>

      {/* Poetry Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {poems.map((poem, index) => (
              <ScrollReveal key={index} delay={index * 0.15}>
                <div
                  className="bg-card rounded-2xl p-12 border border-border hover:border-secondary transition-all duration-500"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-6 w-6 text-secondary" />
                      <h2 className="text-3xl font-bold text-foreground">
                        {poem.title}
                      </h2>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {poem.date}
                    </span>
                  </div>
                  <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-line font-light italic">
                    {poem.content}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Reflections */}
          <ScrollReveal delay={0.3}>
            <div className="mt-16 bg-card rounded-2xl p-12 border border-border">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  A Space for Reflection
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Art exists in the spaces between what we see and what we feel. 
                  This is a collection of moments, frozen in time through words - 
                  an invitation to pause, reflect, and connect with the deeper currents 
                  that flow through all of us.
                </p>
                <div className="inline-block p-6 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-xl border border-secondary/20">
                  <p className="text-foreground italic">
                    "The heart knows languages the mind has yet to learn."
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">— Mo</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Upcoming Work */}
          <ScrollReveal delay={0.4}>
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                New reflections and poetry are added regularly. Check back often to explore the evolving collection.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Feel;
