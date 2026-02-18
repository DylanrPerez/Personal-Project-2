import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { splitTextToWords, splitTextToChars, easeOutExpo } from '../utils/animations';

interface TextRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  splitBy?: 'word' | 'char';
  delay?: number;
  once?: boolean;
  style?: React.CSSProperties;
}

export function TextReveal({
  text,
  className = '',
  as: Tag = 'p',
  splitBy = 'word',
  delay = 0,
  once = true,
  style,
}: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-80px' });

  const parts = splitBy === 'char' ? splitTextToChars(text) : splitTextToWords(text);

  return (
    <Tag ref={ref} className={className} style={{ ...style, overflow: 'hidden' }}>
      {parts.map((part, i) => (
        <motion.span
          key={`${part}-${i}`}
          className="inline-block"
          initial={{ opacity: 0, y: 30, rotateX: -40 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotateX: 0 }
              : { opacity: 0, y: 30, rotateX: -40 }
          }
          transition={{
            duration: 0.5,
            delay: delay + i * (splitBy === 'char' ? 0.025 : 0.06),
            ease: easeOutExpo as unknown as number[],
          }}
          style={{ perspective: 600 }}
        >
          {part}
          {splitBy === 'word' && i < parts.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
