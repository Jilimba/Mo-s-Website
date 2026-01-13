import { useState, useCallback, useRef } from "react";
import Navigation from "@/components/Navigation";
import PhotoLightbox from "@/components/PhotoLightbox";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingElements from "@/components/FloatingElements";
import ParallaxLayer from "@/components/ParallaxLayer";
import { Camera, Mail } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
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
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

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
            backgroundImage: `url(${sightBg})`,
            y: backgroundY,
            scale: backgroundScale,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
        
        {/* Floating parallax orbs */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "45%"]) }}
        >
          <div className="absolute top-1/4 right-1/4 w-56 h-56 bg-accent/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/4 w-40 h-40 bg-secondary/10 rounded-full blur-2xl" />
        </motion.div>
        
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.div 
            className="inline-flex p-6 rounded-full bg-accent/20 mb-6 animate-glow-pulse"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <Camera className="h-12 w-12 text-accent" />
          </motion.div>
          <motion.h1 
            className="chalk-heading text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Sight
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Capturing moments through Mo's lens - A visual journey
          </motion.p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-muted-foreground">Click any photo to view fullscreen</p>
            </div>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {galleryItems.map((item, index) => (
              <ParallaxLayer key={item.id} speed={0.05 + (index % 3) * 0.03}>
                <ScrollReveal delay={index * 0.05}>
                  <motion.div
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
                    
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                        <Camera className="h-4 w-4 text-white" />
                      </div>
                    </div>
                  </motion.div>
                </ScrollReveal>
              </ParallaxLayer>
            ))}
          </div>

          {/* Services Section */}
          <ParallaxLayer speed={0.12}>
            <ScrollReveal delay={0.2}>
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
                    {[
                      { title: "Portrait Sessions", desc: "Personal and professional portraits" },
                      { title: "Event Coverage", desc: "Concerts, gatherings, and special occasions" },
                      { title: "Creative Projects", desc: "Artistic collaborations and experimental work" },
                      { title: "Digital Editing", desc: "Post-production and enhancement" },
                    ].map((service, index) => (
                      <ScrollReveal key={service.title} delay={0.3 + index * 0.1}>
                        <div className="p-6 bg-background rounded-xl border border-border">
                          <h4 className="font-semibold text-foreground mb-2">{service.title}</h4>
                          <p className="text-sm text-muted-foreground">{service.desc}</p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>

                  <Button 
                    className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-6 text-lg"
                  >
                    <Mail className="mr-2 h-5 w-5" />
                    Get In Touch
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </ParallaxLayer>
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
