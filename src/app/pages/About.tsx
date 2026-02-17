import { motion } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { Award, GraduationCap, Target } from 'lucide-react';

// NOTE: Replace this with your actual profile image path
const profileImage = '/placeholder-profile.jpg';

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
          color1="#DDA0DD"
          color2="#B0E0E6"
          size={500}
          top="5%"
          right="10%"
          delay={0}
        />
        <GradientOrb
          color1="#F0E68C"
          color2="#FFB6C1"
          size={450}
          bottom="10%"
          left="5%"
          delay={1.5}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Header */}
            <motion.h1
              variants={itemVariants}
              className="text-gray-900 dark:text-white"
              style={{ 
                fontSize: 'clamp(3rem, 8vw, 4rem)', 
                fontWeight: 600, 
                letterSpacing: '-0.02em', 
                marginBottom: '4rem' 
              }}
            >
              About
            </motion.h1>

            {/* Bio Section */}
            <motion.div variants={itemVariants} className="mb-20">
              <div className="grid md:grid-cols-[300px_1fr] gap-12 items-start mb-12">
                {/* Profile Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  className="w-full"
                >
                  <div className="relative group">
                    <img
                      src={profileImage}
                      alt="Dylan Perez"
                      className="w-full h-auto rounded-2xl shadow-lg"
                      style={{ aspectRatio: '1/1', objectFit: 'cover' }}
                    />
                    {/* Subtle overlay on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </motion.div>

                {/* Text Content */}
                <div>
                  <h2 className="mb-6 text-gray-900 dark:text-white" style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                    My Journey
                  </h2>
                  <div className="space-y-6 text-gray-600 dark:text-gray-400" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
                    <p>
                      My path into cybersecurity began during my undergraduate studies in Computer
                      Science at the Polytechnic University of Puerto Rico, where I discovered a deep
                      fascination with the challenge of protecting digital systems. What started as
                      curiosity evolved into a focused pursuit of network security and infrastructure design.
                    </p>
                    <p>
                      As an NSF CyberCorps Scholar pursuing my Master's degree, I've had the privilege
                      of working on real-world security challenges—from designing resilient network
                      architectures to analyzing complex security logs. Each project has reinforced my
                      belief that great security is invisible: it protects without obstructing, secures
                      without compromising usability.
                    </p>
                    <p>
                      Today, I'm driven by the intersection of security, data, and design—building
                      systems that are not only secure but thoughtfully architected for the people who
                      use them.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Education Highlights */}
            <motion.div variants={itemVariants} className="mb-20">
              <h2 className="mb-8 text-gray-900 dark:text-white" style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                Education
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow duration-300"
                >
                  <GraduationCap className="w-10 h-10 mb-4 text-gray-700 dark:text-gray-300" />
                  <h3 className="mb-2 text-gray-900 dark:text-white" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                    Master of Science
                  </h3>
                  <p className="mb-1 text-gray-600 dark:text-gray-400">
                    Computer Science - Cybersecurity
                  </p>
                  <p className="text-gray-500 dark:text-gray-500" style={{ fontSize: '0.875rem' }}>
                    Polytechnic University of Puerto Rico
                  </p>
                  <p className="mt-3 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
                    In Progress
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-shadow duration-300"
                >
                  <GraduationCap className="w-10 h-10 mb-4 text-gray-700 dark:text-gray-300" />
                  <h3 className="mb-2 text-gray-900 dark:text-white" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                    Bachelor of Science
                  </h3>
                  <p className="mb-1 text-gray-600 dark:text-gray-400">
                    Computer Science
                  </p>
                  <p className="text-gray-500 dark:text-gray-500" style={{ fontSize: '0.875rem' }}>
                    Polytechnic University of Puerto Rico
                  </p>
                  <p className="mt-3 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', fontStyle: 'italic' }}>
                    Graduated 2024
                  </p>
                </motion.div>
              </div>

              {/* NSF Scholarship */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="mt-8 p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/50 hover:shadow-xl transition-shadow duration-300"
              >
                <Award className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />
                <h3 className="mb-2 text-gray-900 dark:text-white" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                  NSF CyberCorps Scholarship Recipient
                </h3>
                <p className="text-gray-600 dark:text-gray-400" style={{ lineHeight: 1.7 }}>
                  Selected for the National Science Foundation's CyberCorps® Scholarship for Service
                  program, supporting exceptional students pursuing cybersecurity careers in public service.
                </p>
              </motion.div>
            </motion.div>

            {/* What Drives You */}
            <motion.div variants={itemVariants}>
              <h2 className="mb-6 text-gray-900 dark:text-white" style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                What Drives Me
              </h2>
              <div
                className="p-10 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400"
                style={{ fontSize: '1.125rem', lineHeight: 1.8 }}
              >
                <Target className="w-10 h-10 mb-6 text-gray-700 dark:text-gray-300" />
                <p>
                  I believe that cybersecurity is fundamentally about trust—trust in systems, trust
                  in data, and trust in the digital experiences we create. My mission is to build
                  security architectures that are robust yet elegant, protecting what matters most
                  while enabling innovation and growth. In a world where threats evolve constantly,
                  I'm committed to staying curious, continuously learning, and contributing to a
                  safer digital future.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
