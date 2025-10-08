import Navigation from "@/components/Navigation";
import { Camera, Mail, ExternalLink } from "lucide-react";
import sightBg from "@/assets/sight-bg.jpg";
import { Button } from "@/components/ui/button";

const Sight = () => {
  // Placeholder gallery items - can be replaced with actual photos
  const galleryItems = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `Vision ${i + 1}`,
    category: i % 2 === 0 ? "Portrait" : "Landscape",
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${sightBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex p-6 rounded-full bg-accent/20 mb-6 animate-glow-pulse">
            <Camera className="h-12 w-12 text-accent" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
            Sight
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Capturing moments through Mo's lens - A visual journey
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {galleryItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative aspect-square bg-card rounded-2xl border border-border overflow-hidden hover:border-accent transition-all duration-500 animate-scale-in cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="h-12 w-12 text-muted-foreground mb-4 mx-auto group-hover:text-accent transition-colors" />
                    <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{item.category}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-500" />
              </div>
            ))}
          </div>

          {/* Services Section */}
          <div className="bg-card rounded-2xl p-12 border border-border">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Photography Services
              </h2>
              <p className="text-muted-foreground mb-8">
                Available for portrait sessions, event photography, and creative collaborations. 
                Let's capture your vision together.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="p-6 bg-background rounded-xl border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Portrait Sessions</h4>
                  <p className="text-sm text-muted-foreground">Personal and professional portraits</p>
                </div>
                <div className="p-6 bg-background rounded-xl border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Event Coverage</h4>
                  <p className="text-sm text-muted-foreground">Concerts, gatherings, and special occasions</p>
                </div>
                <div className="p-6 bg-background rounded-xl border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Creative Projects</h4>
                  <p className="text-sm text-muted-foreground">Artistic collaborations and experimental work</p>
                </div>
                <div className="p-6 bg-background rounded-xl border border-border">
                  <h4 className="font-semibold text-foreground mb-2">Digital Editing</h4>
                  <p className="text-sm text-muted-foreground">Post-production and enhancement</p>
                </div>
              </div>

              <Button 
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-lg"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sight;
