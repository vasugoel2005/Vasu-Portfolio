import React from 'react';
import { FiAward, FiCheckCircle } from 'react-icons/fi';
import { FaCode, FaTrophy, FaServer, FaChartLine } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';

export default function Achievements() {
  const achievementList = [
    {
      title: '150+ LeetCode Solved',
      description: 'Solved over 150+ Data Structures & Algorithms problems, strengthening logical reasoning, problem-solving speed, and algorithmic correctness.',
      icon: FaTrophy
    },
    {
      title: 'LeetCode 50 Days Badge',
      description: 'Awarded the 50 Days Active Badge on LeetCode for maintaining continuous consistency in competitive programming and code quality.',
      icon: FiAward
    },
    {
      title: 'Full-Stack Deployment',
      description: 'Designed, built, and successfully deployed production-ready web applications using Vercel, Render, and cloud databases.',
      icon: FaServer
    },
    {
      title: 'Continuous Mastery',
      description: 'Consistently improving backend development patterns, PostgreSQL schema optimizations, object-oriented concepts, and API security protocols.',
      icon: FaChartLine
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FiAward className="w-4 h-4" />
            <span>05 / ACHIEVEMENTS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            Milestones & Badges
          </h2>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementList.map((item, index) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="p-6 md:p-8 flex items-start space-x-5" delay={index * 0.05}>
                <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800 text-indigo-400 group-hover:text-indigo-300 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100 font-sans tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
