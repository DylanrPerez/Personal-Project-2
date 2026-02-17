import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Home, ArrowLeft } from 'lucide-react';
import { GradientOrb } from '../components/GradientOrb';
import { PageTransition } from '../components/PageTransition';

export function NotFound() {
  return (
    <PageTransition>
      <div className="min-h-screen relative overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Gradient Orbs */}
        <GradientOrb
          color1="#FFB6C1"
          color2="#DDA0DD"
          size={500}
          top="10%"
          right="10%"
          delay={0}
        />
        <GradientOrb
          color1="#87CEEB"
          color2="#98FB98"
          size={450}
          bottom="15%"
          left="10%"
          delay={1}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-20 min-h-screen flex flex-col justify-center items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="mb-6 text-gray-900 dark:text-white"
              style={{ 
                fontSize: 'clamp(4rem, 12vw, 8rem)', 
                fontWeight: 700, 
                letterSpacing: '-0.02em'
              }}
            >
              404
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 text-gray-600 dark:text-gray-400"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 500 }}
            >
              Page Not Found
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12 max-w-md mx-auto text-gray-500 dark:text-gray-500"
              style={{ fontSize: '1.125rem', lineHeight: 1.7 }}
            >
              The page you're looking for doesn't exist or has been moved.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full hover:bg-gray-800 dark:hover:bg-gray-100 transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                <Home className="w-5 h-5" />
                <span style={{ fontSize: '1rem', letterSpacing: '0.025em' }}>Go Home</span>
              </Link>
              <button
                onClick={() => window.history.back()}
                className="inline-flex items-center gap-3 px-8 py-4 bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5" />
                <span style={{ fontSize: '1rem', letterSpacing: '0.025em' }}>Go Back</span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
