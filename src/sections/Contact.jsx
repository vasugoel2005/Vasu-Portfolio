import React from 'react';
import { FiMail, FiMapPin } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 spotlight -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center space-x-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FiMail className="w-4 h-4" />
            <span>06 / CONTACT</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100 mt-1">
            Let's Connect
          </h2>
        </div>

        {/* Centered Minimal Contact Card */}
        <div className="max-w-3xl mx-auto">
          <GlassCard className="p-8 md:p-12 text-center flex flex-col items-center space-y-8" hoverEffect={false}>
            
            <div className="space-y-3 max-w-lg">
              <h3 className="text-xl md:text-2xl font-bold text-slate-50 font-sans tracking-tight">
                Let's build something scalable
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                I am actively seeking software development internship roles. If you have an opportunity or just want to chat, feel free to connect or drop a direct line!
              </p>
            </div>

            {/* Direct Channel Badges */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <a
                href="mailto:vasugoel2016@gmail.com"
                className="flex items-center justify-center space-x-3 px-6 py-4 rounded-xl border border-slate-900 bg-slate-950/45 hover:border-slate-800 hover:bg-slate-950/70 transition-all duration-300 group sm:w-1/2"
              >
                <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 text-indigo-400 group-hover:border-slate-700 transition-colors">
                  <FiMail className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">EMAIL DIRECTLY</span>
                  <span className="text-xs md:text-sm font-semibold text-slate-300 group-hover:text-slate-100 font-mono">
                    vasugoel2016@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex items-center justify-center space-x-3 px-6 py-4 rounded-xl border border-slate-900 bg-slate-950/45 sm:w-1/2">
                <div className="p-2 bg-slate-900 rounded-lg border border-slate-800 text-indigo-400">
                  <FiMapPin className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">LOCATION</span>
                  <span className="text-xs md:text-sm font-semibold text-slate-300">
                    Delhi, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Connect Link Handles */}
            <div className="space-y-4 pt-4 border-t border-slate-900/60 w-full flex flex-col items-center">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                FOLLOW ON NETWORKS
              </span>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/vasugoel2005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border border-slate-900 text-slate-400 hover:text-slate-100 hover:border-slate-700 hover:bg-slate-900/40 transition-all duration-300"
                  title="GitHub"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
                <a
                  href="https://leetcode.com/u/vasugoel2005/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border border-slate-900 text-slate-400 hover:text-slate-100 hover:border-slate-700 hover:bg-slate-900/40 transition-all duration-300"
                  title="LeetCode"
                >
                  <FaCode className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/vasu-goel-557343142/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border border-slate-900 text-slate-400 hover:text-slate-100 hover:border-slate-700 hover:bg-slate-900/40 transition-all duration-300"
                  title="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

          </GlassCard>
        </div>
      </div>
    </section>
  );
}
