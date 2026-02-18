import { motion } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { TiltCard } from '../components/TiltCard';
import { FloatingDots } from '../components/FloatingElements';
import { Shield, Globe, Database, Cpu, BarChart3, ArrowUpRight } from 'lucide-react';
import { staggerContainer, fadeUp } from '../utils/animations';

export function Projects() {
  const projects = [
    {
      title: 'DDEC Interactive Map',
      description:
        'Full-stack web application providing real-time visualization of electrical infrastructure across Puerto Rico. Empowers users with interactive mapping and data insights.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Leaflet.js', 'RESTful API'],
      takeaway: 'Delivered a high-impact tool bridging technical data with user accessibility.',
      icon: Globe,
      gradient: 'from-blue-100 to-cyan-100',
      borderColor: 'border-blue-200',
      accentColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Los Alamos Network Security',
      description:
        'Hands-on network security work involving firewall configurations, VLAN management, and anomaly detection in a high-security environment.',
      technologies: ['Firewalls', 'VLAN Configuration', 'Network Monitoring', 'Log Analysis'],
      takeaway: 'Gained real-world experience in designing and securing enterprise networks.',
      icon: Shield,
      gradient: 'from-green-100 to-emerald-100',
      borderColor: 'border-green-200',
      accentColor: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'FirstBank Data Analysis',
      description:
        'Conducted business process analysis and data-driven insights using advanced analytics, dashboards, and automation.',
      technologies: ['Python', 'Excel', 'Power BI', 'VBA', 'Data Visualization'],
      takeaway: 'Transformed raw data into actionable insights driving business efficiency.',
      icon: BarChart3,
      gradient: 'from-rose-100 to-red-100',
      borderColor: 'border-rose-200',
      accentColor: 'text-rose-600 dark:text-rose-400',
    },
    {
      title: 'Watchdogs Cybersecurity Website',
      description:
        'Designed and developed a modern, responsive website for a cybersecurity initiative, focusing on clean UI/UX and accessibility.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX'],
      takeaway: 'Combined aesthetic design with functional web development principles.',
      icon: Shield,
      gradient: 'from-purple-100 to-pink-100',
      borderColor: 'border-purple-200',
      accentColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Pill Identifier Application',
      description:
        'Built a database-driven application to identify medications based on visual and textual input, prioritizing accuracy and user experience.',
      technologies: ['Python', 'SQL', 'Database Design', 'API Integration'],
      takeaway: 'Developed strong database architecture and query optimization skills.',
      icon: Database,
      gradient: 'from-amber-100 to-orange-100',
      borderColor: 'border-amber-200',
      accentColor: 'text-amber-600 dark:text-amber-400',
    },
    {
      title: 'VHDL Digital Design Project',
      description:
        'Designed and implemented digital logic circuits using VHDL, exploring hardware-level computation and embedded systems design.',
      technologies: ['VHDL', 'Digital Logic', 'Hardware Design', 'Simulation Tools'],
      takeaway: 'Deepened understanding of low-level computing and hardware-software integration.',
      icon: Cpu,
      gradient: 'from-indigo-100 to-violet-100',
      borderColor: 'border-indigo-200',
      accentColor: 'text-indigo-600 dark:text-indigo-400',
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Gradient Orbs with mouse following */}
        <GradientOrb
          color1="#98FB98"
          color2="#87CEEB"
          color3="#DDA0DD"
          size={550}
          top="0%"
          right="0%"
          delay={0}
          followMouse
          mouseStrength={25}
        />
        <GradientOrb
          color1="#FFE4B5"
          color2="#FFB6C1"
          size={500}
          bottom="5%"
          left="0%"
          delay={2}
          followMouse
          mouseStrength={20}
        />

        <FloatingDots count={10} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TextReveal
              text="Projects"
              as="h1"
              splitBy="char"
              className="mb-6 text-gray-900 dark:text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 4rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-16 max-w-2xl text-gray-600 dark:text-gray-400"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)', lineHeight: 1.7 }}
            >
              A curated selection of work demonstrating my capabilities across cybersecurity, web
              development, data analysis, and system design.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 gap-8"
          >
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div key={index} variants={fadeUp}>
                  <TiltCard
                    maxTilt={6}
                    glare
                    scale={1.02}
                    className={`h-full p-8 bg-gradient-to-br ${project.gradient} dark:from-gray-900/60 dark:to-gray-800/60 rounded-2xl border ${project.borderColor} dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300 cursor-pointer group`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                        transition={{ duration: 0.4 }}
                      >
                        <Icon className={`w-10 h-10 ${project.accentColor}`} />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileHover={{ opacity: 1, x: 0 }}
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <ArrowUpRight className="w-5 h-5 text-gray-400" />
                      </motion.div>
                    </div>
                    <h3 className="mb-3 text-gray-900 dark:text-white" style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                      {project.title}
                    </h3>
                    <p className="mb-4 text-gray-600 dark:text-gray-400" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
                      {project.description}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.08, y: -2 }}
                          transition={{ duration: 0.2 }}
                          className="px-3 py-1 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-full border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400"
                          style={{ fontSize: '0.75rem' }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    <p className="italic text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem' }}>
                      <span style={{ fontWeight: 500 }}>Key Takeaway:</span> {project.takeaway}
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
