import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col min-h-screen relative"
          >
            {/* Ambient Background Decorative Grid & Spotlights */}
            <div className="absolute inset-0 bg-darkBg -z-30 pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[100vh] grid-bg -z-25 opacity-70 pointer-events-none" />
            
            {/* Sticky Navigation */}
            <Navbar />

            {/* Portfolio Sections */}
            <main className="flex-grow">
              <Hero />
              <About />
              <Education />
              <Skills />
              <Projects />
              <Achievements />
              <Contact />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
