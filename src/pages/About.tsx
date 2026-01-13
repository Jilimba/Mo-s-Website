import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero-desert.jpg";
import FloatingElements from "@/components/FloatingElements";
import ParallaxLayer from "@/components/ParallaxLayer";

const About = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.3]);

  return (
    <div className="min-h-screen bg-background relative">
      <FloatingElements />
      
      {/* Hero Section with Parallax */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-start justify-center overflow-hidden pt-24"
      >
        {/* Background Layer - Slowest */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ 
            backgroundImage: `url(${heroImage})`,
            y: backgroundY,
            scale: backgroundScale,
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-background" />
        
        {/* Floating parallax elements */}
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "60%"]) }}
        >
          <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
        </motion.div>
        
        <motion.div 
          className="relative z-10 px-4 w-full animate-fade-in"
          style={{ opacity: contentOpacity }}
        >
          <div className="max-w-6xl mx-auto">
            <Link 
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Home
            </Link>
            
            <ParallaxLayer speed={0.15}>
              <motion.h1 
                className="chalk-heading text-5xl md:text-7xl font-bold mb-16 text-white"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                About
              </motion.h1>
            </ParallaxLayer>
            
            <ParallaxLayer speed={0.25}>
              <motion.div 
                className="ml-auto max-w-xl space-y-6 text-base text-white/90 leading-relaxed" 
                style={{ transform: 'rotate(1deg)' }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <p>
                  Mondhliwethu is a creative visionary who explores the intersection of sound, sight, and feeling through various artistic mediums. This portfolio represents a journey through different dimensions of human experience.
                </p>
                
                <p>
                  Through photography, music, and poetry, Mondhliwethu captures moments that speak to the soul, blending technical skill with emotional depth. Each piece is crafted to evoke a response, to make you pause and truly experience the world through a different lens.
                </p>
                
                <p>
                  The philosophy behind this work is rooted in the belief that art should not only be observed but felt—a rebellion against passive consumption and a call to genuine connection with the world around us.
                </p>
                
                <p className="text-white/70 italic mt-8">
                  "Umntu Ngumuntu Ngabantu" - A person is a person through other people
                </p>
              </motion.div>
            </ParallaxLayer>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center text-muted-foreground relative z-10">
        <p>&copy; 2025 Mondhliwethu. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
