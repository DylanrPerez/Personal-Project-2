import { BrowserRouter, Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { ScrollToTop } from './components/ScrollToTop';
import { SmoothScroll } from './components/SmoothScroll';
import { CustomCursor } from './components/CustomCursor';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Experience } from './pages/Experience';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { ThemeProvider } from './contexts/ThemeContext';
import { MouseProvider } from './contexts/MouseContext';
import { useEffect } from 'react';

function EnableCustomCursor() {
  useEffect(() => {
    // Only add custom cursor on non-touch devices
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isTouch) {
      document.documentElement.classList.add('has-custom-cursor');
    }
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <MouseProvider>
        <BrowserRouter>
          <SmoothScroll>
            <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
              <EnableCustomCursor />
              <CustomCursor />
              <ScrollToTop />
              <Navigation />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </SmoothScroll>
        </BrowserRouter>
      </MouseProvider>
    </ThemeProvider>
  );
}
