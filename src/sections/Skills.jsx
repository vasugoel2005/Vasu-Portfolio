import React from 'react';
import { FiCode, FiLayers } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['C++', 'JavaScript']
    },
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS']
    },
    {
      title: 'Backend & Databases',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL']
    },
    {
      title: 'Libraries & Services',
      skills: ['Google Gemini AI', 'JWT', 'Zod', 'Puppeteer', 'Mongoose', 'Prisma']
    },
    {
      title: 'Developer Tools',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render']
    },
    {
      title: 'Core Engineering',
      skills: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'REST APIs', 'Authentication', 'CRUD Operations']
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FiLayers className="w-4 h-4" />
            <span>03 / SKILLS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            Technical Toolkit
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <GlassCard key={category.title} className="p-6 flex flex-col justify-between" delay={index * 0.05}>
              <div>
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-mono border-b border-slate-900 pb-3 mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-md text-xs font-mono text-slate-300 bg-slate-950/60 border border-slate-900 hover:border-slate-800 hover:text-indigo-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
