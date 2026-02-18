import type { Transition, Variants } from 'motion/react';

// ── Spring Configs ──────────────────────────────────
export const springSmooth: Transition = { type: 'spring', stiffness: 120, damping: 20 };
export const springSnappy: Transition = { type: 'spring', stiffness: 300, damping: 30 };
export const springGentle: Transition = { type: 'spring', stiffness: 80, damping: 15 };

// ── Ease Curves ─────────────────────────────────────
export const easeOutExpo = [0.22, 1, 0.36, 1] as const;
export const easeInOutCubic = [0.65, 0, 0.35, 1] as const;

// ── Container / Stagger ─────────────────────────────
export const staggerContainer = (stagger = 0.1, delay = 0): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

// ── Fade variants ───────────────────────────────────
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo as unknown as number[] } },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOutExpo as unknown as number[] } },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: easeOutExpo as unknown as number[] } },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: easeOutExpo as unknown as number[] } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: easeOutExpo as unknown as number[] } },
};

// ── Character / Word Split Helpers ──────────────────
export function splitTextToChars(text: string): string[] {
  return text.split('');
}

export function splitTextToWords(text: string): string[] {
  return text.split(' ');
}

export const charVariants: Variants = {
  hidden: { opacity: 0, y: 30, rotateX: -40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.5, delay: i * 0.03, ease: easeOutExpo as unknown as number[] },
  }),
};

export const wordVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: easeOutExpo as unknown as number[] },
  }),
};

// ── Reduced Motion Helper ───────────────────────────
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ── Detect Touch Device ─────────────────────────────
export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}
