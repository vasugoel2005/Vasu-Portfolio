import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { FiUser, FiCode, FiCpu, FiTrendingUp } from 'react-icons/fi';

export default function About() {
  const highlights = [
    {
      icon: FiCode,
      title: 'Full Stack Focus',
      description: 'Building end-to-end architectures using React, Node.js, Express, and modern databases.'
    },
    {
      icon: FiCpu,
      title: 'AI & ML Exploration',
      description: 'Studying AI algorithms and applying GenAI integrations (like Gemini API) to SaaS tools.'
    },
    {
      icon: FiTrendingUp,
      title: 'Problem Solving',
      description: 'Practicing DSA regularly on LeetCode to improve logical thinking and clean coding.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 spotlight -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FiUser className="w-4 h-4" />
            <span>01 / ABOUT ME</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            Designing clean code, building smart systems.
          </h2>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main About Copy (Glass Card) */}
          <div className="lg:col-span-7">
            <GlassCard className="p-8 md:p-10" hoverEffect={false}>
              <div className="prose prose-invert max-w-none space-y-6">
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                  I am a B.Tech Computer Science Engineering (AI & ML) student at{' '}
                  <strong className="text-slate-100 font-semibold">
                    KCC Institute of Technology & Management
                  </strong>{' '}
                  with a strong interest in full-stack development, AI applications, and problem solving.
                </p>
                <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                  I enjoy building practical software products that solve real-world problems and continuously improving my development and DSA skills.
                </p>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  My journey in computer science is fueled by curiosity. Whether it is designing backend APIs with Express, managing schemas in PostgreSQL, or training basic AI models, I strive to write highly structured, clean, and documentation-rich code.
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Quick Highlights / Cards Right */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.title} className="p-5 flex space-x-4 items-start" delay={index * 0.1}>
                  <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 text-indigo-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-100 font-sans">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
