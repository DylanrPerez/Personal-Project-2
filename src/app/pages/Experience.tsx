import { motion, useInView } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { TiltCard } from '../components/TiltCard';
import { FloatingDots } from '../components/FloatingElements';
import { Shield, TrendingUp, Network } from 'lucide-react';
import { useRef } from 'react';
import { staggerContainer, fadeUp, easeOutExpo } from '../utils/animations';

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

export function Experience() {
  const experiences = [
    {
      title: 'Network Security & Infrastructure',
      overview:
        'Designing and implementing resilient network architectures with a focus on security, scalability, and performance.',
      focusAreas: [
        'Physical and logical network infrastructure design and implementation',
        'Firewall configurations and network security policies',
        'VLAN management, subnetting, and network segmentation',
        'Anomaly detection and security log analysis',
      ],
      tools: ['Firewalls', 'Network Monitoring Tools', 'VLANs', 'Subnetting', 'IDS/IPS'],
      icon: Shield,
      gradient: 'from-blue-50 to-indigo-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-blue-600',
      accentGlow: 'rgba(59,130,246,0.15)',
    },
    {
      title: 'Data Analysis & Process Optimization',
      overview:
        'Leveraging data-driven insights to optimize business processes, automate workflows, and drive strategic decision-making.',
      focusAreas: [
        'Business process analysis and optimization',
        'Automation of repetitive workflows and data pipelines',
        'Data-driven decision-making through dashboards and visualization',
        'Performance assessment and efficiency improvements',
      ],
      tools: ['Python', 'Excel', 'Power BI', 'VBA', 'SQL'],
      icon: TrendingUp,
      gradient: 'from-emerald-50 to-teal-50',
      borderColor: 'border-emerald-200',
      iconColor: 'text-emerald-600',
      accentGlow: 'rgba(16,185,129,0.15)',
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Gradient Orbs with mouse following */}
        <GradientOrb
          color1="#B0E0E6"
          color2="#98FB98"
          size={520}
          top="10%"
          right="5%"
          delay={0}
          followMouse
          mouseStrength={30}
        />
        <GradientOrb
          color1="#DDA0DD"
          color2="#F0E68C"
          size={480}
          bottom="10%"
          left="10%"
          delay={1.5}
          followMouse
          mouseStrength={20}
        />

        <FloatingDots count={10} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20">
          {/* Header */}
          <div className="mb-6">
            <TextReveal
              text="Experience"
              as="h1"
              splitBy="char"
              className="text-gray-900 dark:text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 4rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16 max-w-2xl text-gray-600 dark:text-gray-400"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)', lineHeight: 1.7 }}
          >
            Professional experience spanning network security, infrastructure design, and
            data-driven optimization—building systems that are secure, efficient, and scalable.
          </motion.p>

          {/* Timeline-style experience cards */}
          <div className="relative space-y-12">
            {/* Animated timeline line */}
            <motion.div
              className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-400/40 via-purple-400/40 to-emerald-400/40 hidden md:block"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{ transformOrigin: 'top' }}
            />

            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <RevealSection key={index} delay={index * 0.2}>
                  <div className="relative md:pl-20">
                    {/* Timeline dot with pulse */}
                    <div className="absolute left-[25px] top-10 hidden md:flex items-center justify-center">
                      <motion.div
                        className="w-7 h-7 rounded-full border-2 border-white dark:border-gray-950 z-10"
                        style={{ background: exp.accentGlow }}
                        animate={{
                          boxShadow: [
                            `0 0 0 0px ${exp.accentGlow}`,
                            `0 0 0 8px transparent`,
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                      />
                    </div>

                    <TiltCard
                      maxTilt={4}
                      glare
                      className={`p-10 bg-gradient-to-br ${exp.gradient} dark:from-gray-900/60 dark:to-gray-800/60 rounded-2xl border ${exp.borderColor} dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300`}
                    >
                      <div className="flex items-start gap-6">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6, ease: 'easeInOut' }}
                          className={`flex-shrink-0 w-16 h-16 ${exp.iconColor} dark:text-gray-300 flex items-center justify-center bg-white dark:bg-gray-800 rounded-xl shadow-sm`}
                        >
                          <Icon className="w-8 h-8" />
                        </motion.div>

                        <div className="flex-1">
                          <h2 className="mb-3 text-gray-900 dark:text-white" style={{ fontSize: '1.75rem', fontWeight: 600 }}>
                            {exp.title}
                          </h2>
                          <p className="mb-6 text-gray-600 dark:text-gray-400" style={{ fontSize: '1.125rem', lineHeight: 1.7 }}>
                            {exp.overview}
                          </p>

                          <h3 className="mb-4 text-gray-900 dark:text-white" style={{ fontSize: '1rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Key Focus Areas
                          </h3>
                          <motion.ul
                            variants={staggerContainer(0.08)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="mb-6 space-y-3"
                          >
                            {exp.focusAreas.map((area, i) => (
                              <motion.li
                                key={i}
                                variants={fadeUp}
                                className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
                                style={{ fontSize: '1rem', lineHeight: 1.7 }}
                              >
                                <motion.span
                                  className="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full mt-2.5"
                                  animate={{ scale: [1, 1.5, 1] }}
                                  transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                                />
                                <span>{area}</span>
                              </motion.li>
                            ))}
                          </motion.ul>

                          <div>
                            <h3 className="mb-3 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                              Technologies & Tools
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {exp.tools.map((tool, i) => (
                                <motion.span
                                  key={i}
                                  whileHover={{ scale: 1.1, y: -3 }}
                                  transition={{ duration: 0.2 }}
                                  className="px-3 py-1.5 bg-white/80 dark:bg-gray-800/70 backdrop-blur-sm rounded-full border border-gray-200 dark:border-gray-700 shadow-sm text-gray-600 dark:text-gray-400 cursor-default"
                                  style={{ fontSize: '0.875rem' }}
                                >
                                  {tool}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                </RevealSection>
              );
            })}
          </div>

          {/* Capabilities Summary */}
          <RevealSection delay={0.3}>
            <div className="mt-20">
              <TiltCard
                maxTilt={3}
                className="p-10 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block"
                >
                  <Network className="w-10 h-10 mb-6 text-gray-700 dark:text-gray-300" />
                </motion.div>
                <TextReveal
                  text="Core Capabilities"
                  as="h2"
                  splitBy="word"
                  className="mb-4 text-gray-900 dark:text-white"
                  style={{ fontSize: '1.5rem', fontWeight: 500 }}
                />
                <p className="text-gray-600 dark:text-gray-400" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
                  Through diverse professional experiences, I've developed a holistic approach to
                  cybersecurity and technology—one that balances technical depth with strategic
                  thinking. Whether securing network infrastructure or optimizing data workflows, I
                  focus on building solutions that are resilient, scalable, and aligned with
                  organizational goals.
                </p>
              </TiltCard>
            </div>
          </RevealSection>
        </div>
      </div>
    </PageTransition>
  );
}
