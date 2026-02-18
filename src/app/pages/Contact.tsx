import { motion, useInView } from 'motion/react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/TiltCard';
import { FloatingDots } from '../components/FloatingElements';
import { Mail, Github, ArrowUpRight, Send } from 'lucide-react';
import { useRef, useState } from 'react';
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

function AnimatedInput({ label, id, type = 'text', placeholder }: { label: string; id: string; type?: string; placeholder: string }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');

  return (
    <div className="relative">
      <motion.label
        htmlFor={id}
        className="block mb-2 text-gray-600 dark:text-gray-400"
        style={{ fontSize: '0.875rem' }}
        animate={{
          color: focused ? 'rgb(59, 130, 246)' : undefined,
          x: focused ? 4 : 0,
        }}
        transition={{ duration: 0.2 }}
      >
        {label}
      </motion.label>
      <motion.input
        type={type}
        id={id}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none transition-all duration-300"
        placeholder={placeholder}
        animate={{
          borderColor: focused ? 'rgb(59, 130, 246)' : undefined,
          boxShadow: focused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : '0 0 0 0px transparent',
        }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}

function AnimatedTextarea({ label, id, placeholder, rows = 5 }: { label: string; id: string; placeholder: string; rows?: number }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');

  return (
    <div className="relative">
      <motion.label
        htmlFor={id}
        className="block mb-2 text-gray-600 dark:text-gray-400"
        style={{ fontSize: '0.875rem' }}
        animate={{
          color: focused ? 'rgb(59, 130, 246)' : undefined,
          x: focused ? 4 : 0,
        }}
        transition={{ duration: 0.2 }}
      >
        {label}
      </motion.label>
      <motion.textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none transition-all duration-300 resize-none"
        placeholder={placeholder}
        animate={{
          borderColor: focused ? 'rgb(59, 130, 246)' : undefined,
          boxShadow: focused ? '0 0 0 3px rgba(59, 130, 246, 0.1)' : '0 0 0 0px transparent',
        }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'Dylanr.perez@hotmail.com',
      href: 'mailto:Dylanr.perez@hotmail.com',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/DylanrPerez',
      href: 'https://github.com/DylanrPerez',
      color: 'text-gray-700',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Gradient Orbs with mouse following */}
        <GradientOrb
          color1="#FFB6C1"
          color2="#DDA0DD"
          color3="#87CEEB"
          size={550}
          top="10%"
          right="10%"
          delay={0}
          followMouse
          mouseStrength={30}
        />
        <GradientOrb
          color1="#98FB98"
          color2="#FFE4B5"
          size={500}
          bottom="15%"
          left="5%"
          delay={1.5}
          followMouse
          mouseStrength={20}
        />

        <FloatingDots count={10} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20 min-h-screen flex flex-col justify-center">
          {/* Header */}
          <div className="mb-16">
            <TextReveal
              text="Let's Connect"
              as="h1"
              splitBy="char"
              className="mb-6 text-gray-900 dark:text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 4rem)', fontWeight: 600, letterSpacing: '-0.02em' }}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="max-w-xl text-gray-600 dark:text-gray-400"
              style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', lineHeight: 1.7 }}
            >
              I'm always open to discussing new opportunities, collaborations, or just connecting
              with fellow professionals in cybersecurity and technology.
            </motion.p>
          </div>

          {/* Contact Methods with Magnetic effect */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 mb-16"
          >
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div key={index} variants={fadeUp}>
                  <MagneticButton
                    as="a"
                    href={method.href}
                    target={method.label !== 'Email' ? '_blank' : undefined}
                    rel={method.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    className={`flex items-center justify-between w-full p-8 bg-gradient-to-br ${method.bgColor} dark:from-gray-900/60 dark:to-gray-800/60 rounded-2xl border ${method.borderColor} dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300 cursor-pointer group`}
                    strength={0.15}
                  >
                    <div className="flex items-center gap-6">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                        transition={{ duration: 0.4 }}
                        className={`w-14 h-14 ${method.color} dark:text-gray-300 flex items-center justify-center bg-white dark:bg-gray-800 rounded-xl shadow-sm`}
                      >
                        <Icon className="w-7 h-7" />
                      </motion.div>
                      <div>
                        <p className="mb-1 text-gray-600 dark:text-gray-400" style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          {method.label}
                        </p>
                        <p className="text-gray-900 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                          {method.value}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      className="text-gray-400 dark:text-gray-600"
                      whileHover={{ x: 5, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowUpRight className="w-6 h-6 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors duration-300" />
                    </motion.div>
                  </MagneticButton>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Contact Form with animated inputs */}
          <RevealSection>
            <TiltCard
              maxTilt={2}
              className="p-10 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-800"
            >
              <TextReveal
                text="Send a Message"
                as="h2"
                splitBy="word"
                className="mb-6 text-gray-900 dark:text-white"
                style={{ fontSize: '1.5rem', fontWeight: 500 }}
              />
              <form className="space-y-6">
                <AnimatedInput label="Name" id="name" placeholder="Your name" />
                <AnimatedInput label="Email" id="email" type="email" placeholder="your.email@example.com" />
                <AnimatedTextarea label="Message" id="message" placeholder="Tell me about your project or inquiry..." />

                <MagneticButton
                  as="button"
                  type="submit"
                  className="w-full px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 hover:shadow-xl flex items-center justify-center gap-3 group"
                  strength={0.15}
                >
                  <span style={{ fontSize: '1rem', letterSpacing: '0.025em' }}>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </MagneticButton>
              </form>
            </TiltCard>
          </RevealSection>

          {/* Footer Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 text-center text-gray-500 dark:text-gray-600"
            style={{ fontSize: '0.875rem' }}
          >
            Dylan Perez © 2026 • Built with care and attention to detail
          </motion.p>
        </div>
      </div>
    </PageTransition>
  );
}
