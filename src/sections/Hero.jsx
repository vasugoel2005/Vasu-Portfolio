import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMessageSquare } from 'react-icons/fi';
import { FaGithub, FaCode, FaGraduationCap, FaTrophy, FaServer } from 'react-icons/fa';
import Button from '../components/Button';
import heroImg from '../assets/hero.jpg';

export default function Hero() {
  const stats = [
    { 
      label: 'LeetCode Problems', 
      value: '150+', 
      icon: FaTrophy,
      description: 'Solved in DSA' 
    },
    { 
      label: 'Full Stack Projects', 
      value: '2+', 
      icon: FaServer,
      description: 'Built & Deployed' 
    },
    { 
      label: 'Current CGPA', 
      value: '7.49', 
      icon: FaGraduationCap,
      description: 'Scale of 10' 
    },
    { 
      label: 'Graduating', 
      value: '2027', 
      icon: FaCode,
      description: 'B.Tech CSE (AI & ML)' 
    }
  ];

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden grid-bg">
      <div className="absolute inset-0 radial-glow -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6 text-left">


            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-indigo-400 font-mono text-sm tracking-wider"
              >
                Hello, I'm
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-50"
              >
                Vasu Goel
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-2xl md:text-3xl font-semibold text-indigo-400/90 tracking-tight"
              >
                Full Stack Developer
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-slate-400 max-w-xl text-base md:text-lg leading-relaxed font-sans"
            >
              I build scalable web applications, AI-powered tools, and modern user experiences using React, Node.js, Express, MongoDB, and JavaScript.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              <Button
                variant="primary"
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                iconRight={FiArrowRight}
              >
                View Projects
              </Button>
              <Button
                variant="secondary"
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                iconLeft={FiMessageSquare}
              >
                Contact Me
              </Button>
              <Button
                variant="secondary"
                href="https://github.com/vasugoel2005"
                iconLeft={FaGithub}
              >
                GitHub
              </Button>
              <Button
                variant="secondary"
                href="https://leetcode.com/u/vasugoel2005/"
                iconLeft={FaCode}
              >
                LeetCode
              </Button>
            </motion.div>
          </div>

          {/* Hero Content Right (Avatar) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center"
            >
              {/* Decorative glows & tech coordinates */}
              <div className="absolute inset-0 rounded-full bg-indigo-500/10 blur-3xl animate-pulse-slow" />
              <div className="absolute -inset-4 border border-dashed border-slate-800 rounded-full animate-[spin_100s_linear_infinite]" />
              <div className="absolute -inset-1 border border-slate-800/60 rounded-full" />
              
              {/* Main Avatar Wrapper */}
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border border-slate-800 bg-slate-950/40 relative z-10 flex items-center justify-center p-2">
                {heroImg ? (
                  <img
                    src={heroImg}
                    alt="Vasu Goel"
                    className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all duration-500 ease-in-out"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-slate-500 font-mono text-xs">
                    [Photo]
                  </div>
                )}
              </div>
            </motion.div>
          </div>

        </div>

        {/* Stats Section Banner */}
        <div className="mt-20 md:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="glass-panel p-6 rounded-xl relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-slate-900/10 pointer-events-none group-hover:bg-slate-900/20 transition-colors" />
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-slate-950/50 rounded-lg border border-slate-800 group-hover:border-slate-700 transition-colors">
                    <Icon className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-50 font-mono">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-mono tracking-wider text-slate-500 uppercase mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
