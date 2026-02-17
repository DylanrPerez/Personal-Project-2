import { motion } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { Shield, TrendingUp, Network } from 'lucide-react';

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
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Gradient Orbs */}
        <GradientOrb
          color1="#B0E0E6"
          color2="#98FB98"
          size={520}
          top="10%"
          right="5%"
          delay={0}
        />
        <GradientOrb
          color1="#DDA0DD"
          color2="#F0E68C"
          size={480}
          bottom="10%"
          left="10%"
          delay={1.5}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="mb-6 text-gray-900 dark:text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 4rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
            >
              Experience
            </h1>
            <p className="mb-16 max-w-2xl text-gray-600 dark:text-gray-400" style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)', lineHeight: 1.7 }}>
              Professional experience spanning network security, infrastructure design, and
              data-driven optimization—building systems that are secure, efficient, and scalable.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className={`p-10 bg-gradient-to-br ${exp.gradient} dark:from-gray-900/60 dark:to-gray-800/60 rounded-2xl border ${exp.borderColor} dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300`}
                >
                  <div className="flex items-start gap-6">
                    <div className={`flex-shrink-0 w-16 h-16 ${exp.iconColor} dark:text-gray-300 flex items-center justify-center bg-white dark:bg-gray-800 rounded-xl shadow-sm`}>
                      <Icon className="w-8 h-8" />
                    </div>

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
                      <ul className="mb-6 space-y-3">
                        {exp.focusAreas.map((area, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                            className="flex items-start gap-3 text-gray-600 dark:text-gray-400"
                            style={{ fontSize: '1rem', lineHeight: 1.7 }}
                          >
                            <span className="flex-shrink-0 w-1.5 h-1.5 bg-gray-400 dark:bg-gray-600 rounded-full mt-2.5" />
                            <span>{area}</span>
                          </motion.li>
                        ))}
                      </ul>

                      <div>
                        <h3 className="mb-3 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Technologies & Tools
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {exp.tools.map((tool, i) => (
                            <span
                              key={i}
                              className="px-3 py-1.5 bg-white/80 dark:bg-gray-800/70 backdrop-blur-sm rounded-full border border-gray-200 dark:border-gray-700 shadow-sm text-gray-600 dark:text-gray-400"
                              style={{ fontSize: '0.875rem' }}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Capabilities Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-20 p-10 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800"
          >
            <Network className="w-10 h-10 mb-6 text-gray-700 dark:text-gray-300" />
            <h2 className="mb-4 text-gray-900 dark:text-white" style={{ fontSize: '1.5rem', fontWeight: 500 }}>
              Core Capabilities
            </h2>
            <p className="text-gray-600 dark:text-gray-400" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
              Through diverse professional experiences, I've developed a holistic approach to
              cybersecurity and technology—one that balances technical depth with strategic
              thinking. Whether securing network infrastructure or optimizing data workflows, I
              focus on building solutions that are resilient, scalable, and aligned with
              organizational goals.
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
