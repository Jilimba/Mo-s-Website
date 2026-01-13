import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number; // Negative = slower (background), Positive = faster (foreground)
  className?: string;
  direction?: "vertical" | "horizontal";
}

const ParallaxLayer = ({ 
  children, 
  speed = 0.5, 
  className = "",
  direction = "vertical"
}: ParallaxLayerProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const yRange = useTransform(scrollYProgress, [0, 1], [speed * -100, speed * 100]);
  const xRange = useTransform(scrollYProgress, [0, 1], [speed * -50, speed * 50]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y: direction === "vertical" ? yRange : 0,
        x: direction === "horizontal" ? xRange : 0,
      }}
    >
      {children}
    </motion.div>
  );
};

export default ParallaxLayer;
