import { useState, useCallback } from "react";
import Navigation from "@/components/Navigation";
import PhotoLightbox from "@/components/PhotoLightbox";
import { Camera, Mail } from "lucide-react";
import { motion } from "framer-motion";
import sightBg from "@/assets/photo-sagrada.jpg";
import photoSantorini from "@/assets/photo-santorini.jpg";
import photoFields from "@/assets/photo-fields.jpg";
import photoLivestock from "@/assets/photo-livestock.jpg";
import photoSagrada from "@/assets/photo-sagrada.jpg";
import photoDubai from "@/assets/photo-dubai.jpg";
import photoVineyard from "@/assets/photo-vineyard.jpg";
import photoDesert from "@/assets/photo-desert.jpg";
import photoTorii from "@/assets/photo-torii.jpg";
import photoMoon from "@/assets/photo-moon.jpg";
import { Button } from "@/components/ui/button";

const Sight = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryItems = [
    {
      id: 1,
      title: "Mediterranean Dreams",
      description: "Sunlit architecture in pristine white",
      image: photoSantorini,
    },
    {
      id: 2,
      title: "From Above",
      description: "Golden fields painting the earth",
      image: photoFields,
    },
    {
      id: 3,
      title: "Life's Rhythm",
      description: "Nature's patterns from the sky",
      image: photoLivestock,
    },
    {
      id: 4,
      title: "Eternal Construction",
      description: "Faith rendered in stone and time",
      image: photoSagrada,
    },
    {
      id: 5,
      title: "Urban Horizons",
      description: "Where desert meets the skyline",
      image: photoDubai,
    },
    {
      id: 6,
      title: "Cultivated Beauty",
      description: "Vineyard rows dancing across hills",
      image: photoVineyard,
    },
    {
      id: 7,
      title: "Desert Spirits",
      description: "Ephemeral moments in endless sands",
      image: photoDesert,
    },
    {
      id: 8,
      title: "Sacred Threshold",
      description: "Contemplation at the gateway",
      image: photoTorii,
    },
    {
      id: 9,
      title: "Celestial Drama",
      description: "Blood moon in the void",
      image: photoMoon,
    },
  ];

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryItems.length);
  }, [galleryItems.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  }, [galleryItems.length]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${sightBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex p-6 rounded-full bg-accent/20 mb-6 animate-glow-pulse">
            <Camera className="h-12 w-12 text-accent" />
          </div>
          <h1 className="chalk-heading text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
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
          <div className="text-center mb-12">
            <p className="text-muted-foreground">Click any photo to view fullscreen</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {galleryItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -8 }}
                onClick={() => openLightbox(index)}
                className="group relative aspect-[4/5] bg-card rounded-2xl border border-border overflow-hidden hover:border-accent transition-all duration-500 cursor-pointer"
              >
                <motion.img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  layoutId={`photo-${item.id}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                  <div className="p-6 w-full">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                {/* Subtle overlay hint */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                    <Camera className="h-4 w-4 text-white" />
                  </div>
                </div>
              </motion.div>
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

      {/* Lightbox */}
      <PhotoLightbox
        images={galleryItems}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
};

export default Sight;
