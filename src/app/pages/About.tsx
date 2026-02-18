import { motion, useInView } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { TiltCard } from '../components/TiltCard';
import { FloatingDots } from '../components/FloatingElements';
import { Award, GraduationCap, Target } from 'lucide-react';
import { useRef } from 'react';
import { staggerContainer, fadeUp, easeOutExpo } from '../utils/animations';

const profileImage = '/Images/ChatGPT Image Feb 17, 2026, 07_25_36 PM.png';

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay, ease: easeOutExpo as unknown as number[] }}
    >
      {children}
    </motion.div>
  );
}

export function About() {
  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Gradient Orbs with mouse following */}
        <GradientOrb
          color1="#DDA0DD"
          color2="#B0E0E6"
          size={500}
          top="5%"
          right="10%"
          delay={0}
          followMouse
          mouseStrength={30}
        />
        <GradientOrb
          color1="#F0E68C"
          color2="#FFB6C1"
          size={450}
          bottom="10%"
          left="5%"
          delay={1.5}
          followMouse
          mouseStrength={20}
        />

        <FloatingDots count={12} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20">
          {/* Header with character reveal */}
          <div className="mb-16">
            <TextReveal
              text="About"
              as="h1"
              splitBy="char"
              className="text-gray-900 dark:text-white"
              style={{
                fontSize: 'clamp(3rem, 8vw, 4rem)',
                fontWeight: 600,
                letterSpacing: '-0.02em',
              }}
            />
          </div>

          {/* Bio Section with parallax tilt image */}
          <RevealSection>
            <div className="grid md:grid-cols-[300px_1fr] gap-12 items-start mb-20">
              {/* Profile Image with 3D tilt */}
              <TiltCard maxTilt={12} glare scale={1.03} className="w-full">
                <div className="relative group overflow-hidden rounded-2xl">
                  <img
                    src={profileImage}
                    alt="Dylan Perez"
                    className="w-full h-auto rounded-2xl shadow-lg"
                    style={{ aspectRatio: '1/1', objectFit: 'cover' }}
                  />
                  {/* Gradient overlay on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-600/20 to-purple-600/10"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </TiltCard>

              {/* Text Content with staggered paragraphs */}
              <div>
                <TextReveal
                  text="My Journey"
                  as="h2"
                  splitBy="word"
                  className="mb-6 text-gray-900 dark:text-white"
                  style={{ fontSize: '1.5rem', fontWeight: 500 }}
                />
                <motion.div
                  variants={staggerContainer(0.15)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-6 text-gray-600 dark:text-gray-400"
                  style={{ fontSize: '1.125rem', lineHeight: 1.8 }}
                >
                  {[
                    `My path into cybersecurity began during my undergraduate studies in Computer Science at the Polytechnic University of Puerto Rico, where I discovered a deep fascination with the challenge of protecting digital systems. What started as curiosity evolved into a focused pursuit of network security and infrastructure design.`,
                    `As an NSF CyberCorps Scholar pursuing my Master's degree, I've had the privilege of working on real-world security challenges—from designing resilient network architectures to analyzing complex security logs. Each project has reinforced my belief that great security is invisible: it protects without obstructing, secures without compromising usability.`,
                    `Today, I'm driven by the intersection of security, data, and design—building systems that are not only secure but thoughtfully architected for the people who use them.`,
                  ].map((text, i) => (
                    <motion.p key={i} variants={fadeUp}>
                      {text}
                    </motion.p>
                  ))}
                </motion.div>
              </div>
            </div>
          </RevealSection>

          {/* Education Highlights with TiltCards */}
          <RevealSection>
            <div className="mb-20">
              <TextReveal
                text="Education"
                as="h2"
                splitBy="char"
                className="mb-8 text-gray-900 dark:text-white"
                style={{ fontSize: '1.5rem', fontWeight: 500 }}
              />
              <motion.div
                variants={staggerContainer(0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8"
              >
                {[
                  {
                    title: 'Master of Science',
                    field: 'Computer Science - Cybersecurity',
                    school: 'Polytechnic University of Puerto Rico',
                    status: 'In Progress',
                  },
                  {
                    title: 'Bachelor of Science',
                    field: 'Computer Science',
                    school: 'Polytechnic University of Puerto Rico',
                    status: 'Graduated 2024',
                  },
                ].map((edu, i) => (
                  <motion.div key={i} variants={fadeUp}>
                    <TiltCard
                      maxTilt={6}
                      glare
                      className="h-full p-8 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow duration-300"
                    >
                      <div>
                        <GraduationCap className="w-10 h-10 mb-4 text-gray-700 dark:text-gray-300" />
                      </div>
                      <h3 className="mb-2 text-gray-900 dark:text-white" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                        {edu.title}
                      </h3>
                      <p className="mb-1 text-gray-600 dark:text-gray-400">{edu.field}</p>
                      <p className="text-gray-500 dark:text-gray-500" style={{ fontSize: '0.875rem' }}>
                        {edu.school}
                      </p>
                      <p className="mt-3 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
                        {edu.status}
                      </p>
                    </TiltCard>
                  </motion.div>
                ))}
              </motion.div>

              {/* NSF Scholarship - enhanced */}
              <RevealSection delay={0.2}>
                <TiltCard
                  maxTilt={4}
                  glare
                  className="mt-8 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/50 hover:shadow-xl transition-shadow duration-300"
                >
                  <div>
                    <Award className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="mb-2 text-gray-900 dark:text-white" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                    NSF CyberCorps Scholarship Recipient
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400" style={{ lineHeight: 1.7 }}>
                    Selected for the National Science Foundation's CyberCorps® Scholarship for Service
                    program, supporting exceptional students pursuing cybersecurity careers in public service.
                  </p>
                </TiltCard>
              </RevealSection>
            </div>
          </RevealSection>

          {/* What Drives Me */}
          <RevealSection>
            <TextReveal
              text="What Drives Me"
              as="h2"
              splitBy="word"
              className="mb-6 text-gray-900 dark:text-white"
              style={{ fontSize: '1.5rem', fontWeight: 500 }}
            />
            <TiltCard
              maxTilt={3}
              className="p-10 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800"
            >
              <div className="text-gray-600 dark:text-gray-400" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
                <div className="inline-block">
                  <Target className="w-10 h-10 mb-6 text-gray-700 dark:text-gray-300" />
                </div>
                <p>
                  I believe that cybersecurity is fundamentally about trust—trust in systems, trust
                  in data, and trust in the digital experiences we create. My mission is to build
                  security architectures that are robust yet elegant, protecting what matters most
                  while enabling innovation and growth. In a world where threats evolve constantly,
                  I'm committed to staying curious, continuously learning, and contributing to a
                  safer digital future.
                </p>
              </div>
            </TiltCard>
          </RevealSection>
        </div>
      </div>
    </PageTransition>
  );
}
