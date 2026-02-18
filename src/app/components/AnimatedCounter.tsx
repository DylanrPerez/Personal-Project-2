import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useMotionValue } from 'motion/react';

interface AnimatedCounterProps {
  value: string; // e.g. "5+", "100%", "2+"
  className?: string;
  duration?: number;
}

export function AnimatedCounter({ value, className = '', duration = 2 }: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [displayValue, setDisplayValue] = useState('0');

  // Extract numeric part and suffix
  const match = value.match(/^(\d+)(.*)/);
  const targetNum = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, {
    stiffness: 60,
    damping: 20,
    duration: duration * 1000,
  });

  useEffect(() => {
    if (isInView) {
      motionVal.set(targetNum);
    }
  }, [isInView, targetNum, motionVal]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (v: number) => {
      setDisplayValue(Math.round(v).toString());
    });
    return unsubscribe;
  }, [spring]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      {displayValue}{suffix}
    </motion.span>
  );
}
