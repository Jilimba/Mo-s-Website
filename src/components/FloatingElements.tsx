import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface FloatingElementsProps {
  className?: string;
}

const FloatingElements = ({ className = "" }: FloatingElementsProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll();

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -350]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <div ref={ref} className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
      {/* Large blurred orb - slowest */}
      <motion.div 
        className="absolute -top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        style={{ y: y1, rotate: rotate1 }}
      />
      
      {/* Medium orb - medium speed */}
      <motion.div 
        className="absolute top-1/2 -right-32 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"
        style={{ y: y2, rotate: rotate2 }}
      />
      
      {/* Small accent orb - fastest */}
      <motion.div 
        className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-accent/5 rounded-full blur-2xl"
        style={{ y: y3 }}
      />
      
      {/* Subtle geometric shapes */}
      <motion.div 
        className="absolute top-1/3 right-1/4 w-2 h-2 bg-primary/20 rounded-full"
        style={{ y: y2 }}
      />
      <motion.div 
        className="absolute top-2/3 left-1/3 w-1 h-1 bg-secondary/30 rounded-full"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute top-1/4 right-1/3 w-1.5 h-1.5 bg-accent/25 rounded-full"
        style={{ y: y3 }}
      />
    </div>
  );
};

export default FloatingElements;
