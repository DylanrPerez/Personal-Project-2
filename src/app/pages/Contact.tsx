import { motion } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'dylan.perez@example.com',
      href: 'mailto:dylan.perez@example.com',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/dylanperez',
      href: 'https://linkedin.com/in/dylanperez',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/dylanperez',
      href: 'https://github.com/dylanperez',
      color: 'text-gray-700',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
    },
  ];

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
          color1="#FFB6C1"
          color2="#DDA0DD"
          color3="#87CEEB"
          size={550}
          top="10%"
          right="10%"
          delay={0}
        />
        <GradientOrb
          color1="#98FB98"
          color2="#FFE4B5"
          size={500}
          bottom="15%"
          left="5%"
          delay={1.5}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20 min-h-screen flex flex-col justify-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="mb-16">
              <h1
                className="mb-6 text-gray-900 dark:text-white"
                style={{ fontSize: 'clamp(3rem, 8vw, 4rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
              >
                Let's Connect
              </h1>
              <p className="max-w-xl text-gray-600 dark:text-gray-400" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: 1.7 }}>
                I'm always open to discussing new opportunities, collaborations, or just connecting
                with fellow professionals in cybersecurity and technology.
              </p>
            </motion.div>

            {/* Contact Methods */}
            <motion.div variants={itemVariants} className="space-y-6 mb-16">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.a
                    key={index}
                    href={method.href}
                    target={method.label !== 'Email' ? '_blank' : undefined}
                    rel={method.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    whileHover={{ x: 10, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-center justify-between p-8 bg-gradient-to-br ${method.bgColor} dark:from-gray-900/60 dark:to-gray-800/60 rounded-2xl border ${method.borderColor} dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300 cursor-pointer group`}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 ${method.color} dark:text-gray-300 flex items-center justify-center bg-white dark:bg-gray-800 rounded-xl shadow-sm`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <p className="mb-1 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {method.label}
                        </p>
                        <p className="text-gray-900 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                          {method.value}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-6 h-6 text-gray-400 dark:text-gray-600 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors duration-300" />
                  </motion.a>
                );
              })}
            </motion.div>

            {/* Optional Contact Form */}
            <motion.div
              variants={itemVariants}
              className="p-10 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800"
            >
              <h2 className="mb-6 text-gray-900 dark:text-white" style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                Send a Message
              </h2>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem' }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-gray-600 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project or inquiry..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 hover:shadow-xl"
                  style={{ fontSize: '1rem', letterSpacing: '0.025em' }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Footer Note */}
            <motion.p
              variants={itemVariants}
              className="mt-12 text-center text-gray-500 dark:text-gray-600"
              style={{ fontSize: '0.875rem' }}
            >
              Dylan Perez © 2026 • Built with care and attention to detail
            </motion.p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
