import { motion } from 'motion/react';
import { useMouse } from '../contexts/MouseContext';

interface FloatingElementProps {
  children?: React.ReactNode;
  size?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay?: number;
  duration?: number;
  parallaxStrength?: number;
  className?: string;
}

export function FloatingElement({
  children,
  size = 60,
  top,
  left,
  right,
  bottom,
  delay = 0,
  duration = 6,
  parallaxStrength = 20,
  className = '',
}: FloatingElementProps) {
  const { position } = useMouse();

  const offsetX = position.normalizedX * parallaxStrength;
  const offsetY = position.normalizedY * parallaxStrength;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0.3, 0.6, 0.3],
        y: [0, -15, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration,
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
        x: offsetX,
        y: offsetY,
        pointerEvents: 'none',
        zIndex: 1,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FloatingDotsProps {
  count?: number;
}

export function FloatingDots({ count = 12 }: FloatingDotsProps) {
  const dots = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 4,
  }));

  return (
    <>
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute rounded-full bg-gray-400/20 dark:bg-gray-600/20"
          style={{
            width: dot.size,
            height: dot.size,
            top: dot.top,
            left: dot.left,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </>
  );
}
