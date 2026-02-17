import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight, Shield, Code, Database, Lock, Network, Terminal } from 'lucide-react';
import { useRef } from 'react';
import { PageTransition } from '../components/PageTransition';

function ScrollSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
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
        {/* Hero Section with Parallax */}
        <section className="min-h-screen relative overflow-hidden flex items-center">
          {/* Animated Grid Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(to right, rgb(156 163 175 / 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgb(156 163 175 / 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px'
            }} />
          </div>

          {/* Floating Gradient Orbs with Parallax */}
          <motion.div
            style={{ y: y1 }}
            className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-purple-500/20 dark:from-blue-500/10 dark:to-purple-500/10 rounded-full blur-3xl"
          />
          <motion.div
            style={{ y: y2 }}
            className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/20 to-pink-500/20 dark:from-cyan-500/10 dark:to-pink-500/10 rounded-full blur-3xl"
          />

          <motion.div
            style={{ opacity, scale }}
            className="relative z-10 max-w-7xl mx-auto px-6 py-32"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Animated Badge */}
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

              <h1
                className="mb-6 text-gray-900 dark:text-white"
                style={{
                  fontSize: 'clamp(3.5rem, 10vw, 7rem)',
                  lineHeight: 1,
                  fontWeight: 700,
                  letterSpacing: '-0.03em'
                }}
              >
                Dylan Perez
              </h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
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
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mb-12 max-w-2xl text-gray-600 dark:text-gray-400"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: 1.7 }}
              >
                Master's student specializing in network security and infrastructure design.
                Transforming complex cybersecurity challenges into elegant, resilient solutions.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full hover:scale-105 transition-all duration-300 hover:shadow-2xl"
                >
                  <span style={{ fontSize: '1rem', letterSpacing: '0.025em', fontWeight: 500 }}>
                    View Projects
                  </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-full hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 transition-all duration-300"
                >
                  <span style={{ fontSize: '1rem', letterSpacing: '0.025em', fontWeight: 500 }}>
                    Get In Touch
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex items-start justify-center p-2"
            >
              <motion.div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        {/* Expertise Section */}
        <section className="relative py-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <ScrollSection>
              <div className="text-center mb-20">
                <h2
                  className="mb-4 text-gray-900 dark:text-white"
                  style={{
                    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.02em'
                  }}
                >
                  Core Expertise
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" style={{ fontSize: '1.125rem' }}>
                  Specialized skills at the intersection of security, development, and infrastructure
                </p>
              </div>
            </ScrollSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <ScrollSection key={skill.name} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="group p-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl hover:shadow-2xl hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-300"
                  >
                    <div className="mb-4 p-3 w-fit rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                      <skill.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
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
                  </motion.div>
                </ScrollSection>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative py-32 px-6">
          <div className="max-w-7xl mx-auto">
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
                    <div
                      className="mb-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent"
                      style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 700, letterSpacing: '-0.02em' }}
                    >
                      {stat.value}
                    </div>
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

        {/* CTA Section */}
        <section className="relative py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <ScrollSection>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden p-12 md:p-16 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-3xl text-center"
              >
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 90, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
                  />
                </div>

                <div className="relative z-10">
                  <h2
                    className="mb-6 text-white"
                    style={{
                      fontSize: 'clamp(2rem, 5vw, 3rem)',
                      fontWeight: 600,
                      letterSpacing: '-0.02em'
                    }}
                  >
                    Let's Build Something Secure
                  </h2>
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
              </motion.div>
            </ScrollSection>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
