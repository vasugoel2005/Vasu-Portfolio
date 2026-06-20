import React from 'react';
import { FiBookOpen } from 'react-icons/fi';
import { FaGraduationCap, FaRegCalendarAlt, FaAward } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FiBookOpen className="w-4 h-4" />
            <span>02 / EDUCATION</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            Academic Background
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl">
          <div className="relative border-l border-slate-800 ml-3 pl-8 md:pl-10 pb-6">
            
            {/* Timeline Node Icon */}
            <span className="absolute -left-[16px] top-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 border border-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.3)]">
              <FaGraduationCap className="h-4 w-4 text-indigo-400" />
            </span>

            {/* Content Card */}
            <GlassCard className="p-6 md:p-8" hoverEffect={true}>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-50 font-sans">
                    KCC Institute of Technology & Management
                  </h3>
                  <p className="text-indigo-400 font-medium text-sm mt-1">
                    Bachelor of Technology (B.Tech)
                  </p>
                  <p className="text-slate-300 text-sm mt-0.5">
                    Computer Science Engineering (Artificial Intelligence & Machine Learning)
                  </p>
                </div>
                
                {/* Timeline Tag / Details */}
                <div className="flex flex-wrap gap-2 md:flex-col md:items-end">
                  <span className="inline-flex items-center px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400">
                    <FaRegCalendarAlt className="mr-1.5 w-3.5 h-3.5" />
                    2023 — 2027 (Expected)
                  </span>
                </div>
              </div>

              {/* Extra Details / Curriculums */}
              <div className="mt-6 pt-6 border-t border-slate-900/60 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded bg-slate-950 border border-slate-800 text-indigo-400">
                    <FaAward className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 font-mono">ACADEMIC STANDING</span>
                    <span className="text-sm font-semibold text-slate-200">CGPA: 7.49 / 10.0</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded bg-slate-950 border border-slate-800 text-indigo-400">
                    <FiBookOpen className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500 font-mono">KEY COURSEWORK</span>
                    <span className="text-xs text-slate-400 leading-relaxed block mt-0.5">
                      Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Machine Learning Foundations
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>

          </div>
        </div>
      </div>
    </section>
  );
}
