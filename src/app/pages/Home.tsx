import { motion, useScroll, useTransform, useInView, useSpring, useMotionValue } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Shield, Code, Database, Lock, Network, Terminal } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { TiltCard } from '../components/TiltCard';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MagneticButton } from '../components/MagneticButton';
import { FloatingDots } from '../components/FloatingElements';
import { GradientOrb } from '../components/GradientOrb';
import { useMouse } from '../contexts/MouseContext';
import { staggerContainer, fadeUp, easeOutExpo } from '../utils/animations';

function ScrollSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.8, delay, ease: easeOutExpo as unknown as number[] }}
    >
      {children}
    </motion.div>
  );
}

/* ── Hero mouse-following orb (OFF+BRAND style) ── */
function HeroOrb() {
  const { position } = useMouse();
  const orbX = useMotionValue(0);
  const orbY = useMotionValue(0);
  const springX = useSpring(orbX, { stiffness: 20, damping: 15 });
  const springY = useSpring(orbY, { stiffness: 20, damping: 15 });

  useEffect(() => {
    orbX.set(position.normalizedX * 80);
    orbY.set(position.normalizedY * 80);
  }, [position.normalizedX, position.normalizedY, orbX, orbY]);

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] pointer-events-none"
      style={{ x: springX, y: springY }}
    >
      <div
        className="w-full h-full rounded-full opacity-40 dark:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(59,130,246,0.3) 40%, rgba(236,72,153,0.2) 70%, transparent 100%)',
          filter: 'blur(60px)',
          animation: 'morph 8s ease-in-out infinite',
        }}
      />
    </motion.div>
  );
}

/* ── Animated hero name with shimmer ── */
function ShimmerName() {
  const [isHovered, setIsHovered] = useState(false);
  const chars = 'Dylan Perez'.split('');

  return (
    <h1
      className="mb-6 relative"
      style={{
        fontSize: 'clamp(3.5rem, 10vw, 7rem)',
        lineHeight: 1,
        fontWeight: 700,
        letterSpacing: '-0.03em',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {chars.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 50, rotateX: -60 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.3 + i * 0.04,
            ease: easeOutExpo as unknown as number[],
          }}
          style={{ perspective: 600 }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
      {/* Shimmer overlay on hover */}
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/30 to-transparent bg-clip-text pointer-events-none"
        animate={{
          backgroundPosition: isHovered ? ['0% center', '200% center'] : '0% center',
        }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        style={{ backgroundSize: '200% auto' }}
      />
    </h1>
  );
}

export function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const skills = [
    { icon: Shield, name: 'Network Security', description: 'Designing resilient security architectures' },
    { icon: Code, name: 'Secure Development', description: 'Building hardened applications' },
    { icon: Database, name: 'Data Analysis', description: 'Extracting insights from security logs' },
    { icon: Lock, name: 'Cryptography', description: 'Implementing secure protocols' },
    { icon: Network, name: 'Infrastructure', description: 'Architecting scalable systems' },
    { icon: Terminal, name: 'Automation', description: 'Scripting security workflows' },
  ];

  return (
    <PageTransition>
      <div ref={containerRef} className="bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Hero Section */}
        <section className="min-h-screen relative overflow-hidden flex items-center">
          {/* Grid Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(to right, rgb(156 163 175 / 0.08) 1px, transparent 1px),
                linear-gradient(to bottom, rgb(156 163 175 / 0.08) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px'
            }} />
          </div>

          {/* Large mouse-following orb */}
          <HeroOrb />

          {/* Mouse-following gradient orbs */}
          <GradientOrb
            color1="#3B82F6"
            color2="#A855F7"
            size={400}
            top="5%"
            right="5%"
            delay={0}
            followMouse
            mouseStrength={40}
          />
          <GradientOrb
            color1="#06B6D4"
            color2="#EC4899"
            size={500}
            bottom="10%"
            left="0%"
            delay={1.5}
            followMouse
            mouseStrength={30}
          />

          {/* Floating tech icons */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[20%] right-[15%] opacity-10 dark:opacity-5 hidden lg:block"
          >
            <Shield className="w-16 h-16 text-blue-500" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-[30%] right-[8%] opacity-10 dark:opacity-5 hidden lg:block"
          >
            <Lock className="w-12 h-12 text-purple-500" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-[35%] left-[8%] opacity-10 dark:opacity-5 hidden lg:block"
          >
            <Terminal className="w-14 h-14 text-cyan-500" />
          </motion.div>

          <motion.div
            style={{ opacity, scale }}
            className="relative z-10 max-w-7xl mx-auto px-6 py-32"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: easeOutExpo as unknown as number[] }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="inline-block mb-8"
              >
                <div className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 border border-blue-500/20 dark:border-blue-500/30">
                  <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                    NSF CyberCorps Scholar
                  </span>
                </div>
              </motion.div>

              {/* Animated Name */}
              <ShimmerName />

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="mb-8 max-w-3xl"
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  lineHeight: 1.2,
                  fontWeight: 500,
                  letterSpacing: '-0.01em'
                }}
              >
                <span className="text-gray-600 dark:text-gray-400">Cybersecurity Professional</span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  Building Secure Digital Futures
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
                className="mb-12 max-w-2xl text-gray-600 dark:text-gray-400"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: 1.7 }}
              >
                Master's student specializing in network security and infrastructure design.
                Transforming complex cybersecurity challenges into elegant, resilient solutions.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-wrap gap-4"
              >
                <MagneticButton
                  as="a"
                  href="/projects"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full hover:shadow-2xl transition-shadow duration-300"
                  strength={0.3}
                >
                  <span style={{ fontSize: '1rem', letterSpacing: '0.025em', fontWeight: 500 }}>
                    View Projects
                  </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-full hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 transition-all duration-300"
                  strength={0.3}
                >
                  <span style={{ fontSize: '1rem', letterSpacing: '0.025em', fontWeight: 500 }}>
                    Get In Touch
                  </span>
                </MagneticButton>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator with pulse */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex items-start justify-center p-2"
              style={{ boxShadow: '0 0 15px rgba(156,163,175,0.2)' }}
            >
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Expertise Section with TiltCards */}
        <section className="relative py-32 px-6 overflow-hidden">
          <GradientOrb
            color1="#DDA0DD"
            color2="#87CEEB"
            size={450}
            top="10%"
            left="-5%"
            delay={0.5}
            followMouse
            mouseStrength={25}
          />
          <div className="max-w-7xl mx-auto">
            <ScrollSection>
              <div className="text-center mb-20">
                <TextReveal
                  text="Core Expertise"
                  as="h2"
                  splitBy="char"
                  className="mb-4 text-gray-900 dark:text-white"
                  style={{
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.02em'
                  }}
                />
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
                  Specialized skills at the intersection of security, development, and infrastructure
                </p>
              </div>
            </ScrollSection>

            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {skills.map((skill) => (
                <motion.div key={skill.name} variants={fadeUp}>
                  <TiltCard
                    maxTilt={8}
                    glare
                    className="h-full p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl hover:shadow-2xl hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300"
                  >
                    <div className="mb-4 p-3 w-fit rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                        transition={{ duration: 0.4 }}
                      >
                        <skill.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                      </motion.div>
                    </div>
                    <h3
                      className="mb-2 text-gray-900 dark:text-white"
                      style={{ fontSize: '1.25rem', fontWeight: 600 }}
                    >
                      {skill.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400" style={{ fontSize: '0.95rem', lineHeight: 1.6 }}>
                      {skill.description}
                    </p>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Stats Section with AnimatedCounter */}
        <section className="relative py-32 px-6">
          <GradientOrb
            color1="#F0E68C"
            color2="#FFB6C1"
            size={400}
            top="20%"
            right="5%"
            delay={1}
            followMouse
            mouseStrength={20}
          />
          <FloatingDots count={15} />
          <div className="max-w-7xl mx-auto relative z-10">
            <ScrollSection>
              <div className="grid md:grid-cols-3 gap-12">
                {[
                  { value: '5+', label: 'Security Projects', sublabel: 'Designed & Implemented' },
                  { value: '2+', label: 'Years Experience', sublabel: 'In Cybersecurity' },
                  { value: '100%', label: 'Commitment', sublabel: 'To Excellence' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="text-center"
                  >
                    <AnimatedCounter
                      value={stat.value}
                      className="mb-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent inline-block"
                      duration={2}
                    />
                    <div className="text-gray-900 dark:text-white" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                      {stat.label}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400" style={{ fontSize: '0.95rem' }}>
                      {stat.sublabel}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollSection>
          </div>
        </section>

        {/* CTA Section with rotating gradient */}
        <section className="relative py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <ScrollSection>
              <MagneticButton
                className="block w-full"
                strength={0.1}
              >
                <div className="relative overflow-hidden p-12 md:p-16 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-3xl text-center">
                  {/* Rotating gradient background */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div
                      className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] opacity-30 animate-gradient-rotate"
                      style={{
                        background: 'conic-gradient(from 0deg, rgba(59,130,246,0.3), rgba(168,85,247,0.3), rgba(236,72,153,0.3), rgba(59,130,246,0.3))',
                        filter: 'blur(40px)',
                      }}
                    />
                  </div>

                  <div className="relative z-10">
                    <TextReveal
                      text="Let's Build Something Secure"
                      as="h2"
                      splitBy="word"
                      className="mb-6 text-white"
                      style={{
                        fontSize: 'clamp(2rem, 5vw, 3rem)',
                        fontWeight: 600,
                        letterSpacing: '-0.02em'
                      }}
                    />
                    <p className="mb-10 text-gray-300 max-w-2xl mx-auto" style={{ fontSize: '1.125rem', lineHeight: 1.7 }}>
                      Interested in collaborating on cybersecurity projects or discussing security solutions?
                      I'd love to hear from you.
                    </p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-3 px-10 py-5 bg-white text-gray-900 rounded-full hover:scale-105 transition-all duration-300 hover:shadow-2xl group"
                    >
                      <span style={{ fontSize: '1.125rem', letterSpacing: '0.025em', fontWeight: 600 }}>
                        Start a Conversation
                      </span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </MagneticButton>
            </ScrollSection>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
