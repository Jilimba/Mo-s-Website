import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface ParallaxHeroProps {
  backgroundImage: string;
  children: ReactNode;
  overlayClassName?: string;
  className?: string;
  height?: string;
}

const ParallaxHero = ({ 
  backgroundImage, 
  children, 
  overlayClassName = "bg-gradient-to-b from-black/65 via-black/55 to-background",
  className = "",
  height = "h-screen"
}: ParallaxHeroProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Background moves slower (parallax effect)
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  
  // Content fades and moves up slightly
  const contentY = useTransform(scrollYProgress, [0, 0.5], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Floating elements for extra depth
  const floatY1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const floatY2 = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const floatOpacity = useTransform(scrollYProgress, [0, 0.7], [0.3, 0]);

  return (
    <section 
      ref={ref}
      className={`relative ${height} flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Background Layer - Slowest */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          y: backgroundY,
          scale: backgroundScale,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className={`absolute inset-0 ${overlayClassName}`} />
      
      {/* Floating decorative elements - Mid layer */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: floatY1, opacity: floatOpacity }}
      >
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
      </motion.div>
      
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{ y: floatY2, opacity: floatOpacity }}
      >
        <div className="absolute top-1/3 right-1/3 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
      </motion.div>
      
      {/* Content Layer - Moves with scroll */}
      <motion.div 
        className="relative z-10 w-full"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default ParallaxHero;
