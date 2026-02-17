import { motion } from 'motion/react';

interface GradientOrbProps {
  color1: string;
  color2: string;
  color3?: string;
  size: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
}

export function GradientOrb({
  color1,
  color2,
  color3,
  size,
  top,
  left,
  right,
  bottom,
  delay = 0,
}: GradientOrbProps) {
  const gradientString = color3
    ? `linear-gradient(135deg, ${color1}, ${color2}, ${color3})`
    : `linear-gradient(135deg, ${color1}, ${color2})`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0.4, 0.6, 0.4],
        scale: [1, 1.1, 1],
        rotate: [0, 90, 0],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      style={{
        position: 'absolute',
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: gradientString,
        borderRadius: '50%',
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
