import { Link } from "react-router-dom";
import { Music, Camera, Heart, ArrowRight, User } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-ocean.jpg";
import ParallaxLayer from "@/components/ParallaxLayer";
import FloatingElements from "@/components/FloatingElements";

const Index = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const quoteY = useTransform(scrollYProgress, [0, 0.5], ["0%", "50%"]);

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


  return (
    <div className="min-h-screen bg-background relative">
      <FloatingElements />
      
      {/* Hero Section with Parallax */}
      <section 
        ref={heroRef}
        className="relative h-screen flex items-start justify-center overflow-hidden pt-16 md:pt-24"
      >
        {/* Background Layer - Slowest movement */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            y: backgroundY,
            scale: backgroundScale,
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-background" />
        
        {/* Floating parallax orbs */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "40%"]) }}
        >
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
        </motion.div>
        
        {/* Content Layer - Medium movement */}
        <motion.div 
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.h1 
            className="chalk-heading text-6xl md:text-8xl font-bold mb-4 text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            ThroughMo'sEye
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Experience the world through my creative outlets
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <Link 
              to="/about"
              className="inline-block cursor-pointer hover:scale-110 transition-transform mt-8"
              aria-label="Go to About page"
            >
              <ArrowRight className="h-8 w-8 animate-bounce text-white rotate-90" />
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Quote - Fastest parallax (moves more) */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
          style={{ y: quoteY }}
        >
          <p className="text-white/80 italic text-lg">Umntu Ngumuntu Ngabantu</p>
        </motion.div>
      </section>

      {/* Dimensions Section with Parallax Cards */}
      <section id="dimensions" className="py-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {dimensions.map((dimension, index) => {
              const Icon = dimension.icon;
              return (
                <ParallaxLayer 
                  key={dimension.title} 
                  speed={0.1 + index * 0.05}
                >
                  <Link
                    to={dimension.link}
                    className="group relative bg-card rounded-2xl p-8 border border-border hover:border-[#8B6F47] transition-all duration-500 overflow-hidden block"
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
                </ParallaxLayer>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center text-muted-foreground relative z-10">
        <p>&copy; 2025 Mondhliwehthu. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
