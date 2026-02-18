import { motion, useSpring, useMotionValue } from 'motion/react';
import { useEffect } from 'react';
import { useMouse } from '../contexts/MouseContext';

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
  blur?: number;
  followMouse?: boolean;
  mouseStrength?: number;
  morph?: boolean;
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
  blur = 80,
  followMouse = false,
  mouseStrength = 50,
  morph = false,
}: GradientOrbProps) {
  const { position } = useMouse();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 });

  useEffect(() => {
    if (followMouse) {
      mouseX.set(position.normalizedX * mouseStrength);
      mouseY.set(position.normalizedY * mouseStrength);
    }
  }, [followMouse, position.normalizedX, position.normalizedY, mouseStrength, mouseX, mouseY]);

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
        x: followMouse ? springX : 0,
        y: followMouse ? springY : 0,
        background: gradientString,
        borderRadius: '50%',
        filter: `blur(${blur}px)`,
        zIndex: 0,
        pointerEvents: 'none',
        animation: morph ? 'morph 8s ease-in-out infinite' : undefined,
      }}
    />
  );
}
