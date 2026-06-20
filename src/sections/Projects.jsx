import React from 'react';
import { FiFolder, FiExternalLink, FiGithub } from 'react-icons/fi';
import { FaTerminal } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';

export default function Projects() {
  const projectList = [
    {
      title: 'Interview-AI — GenAI Resume & Interview Prep Platform',
      description: 'A full-stack AI-powered SaaS platform for mock interviews, ATS resume generation, resume tailoring, personalized learning roadmaps, and interview preparation.',
      features: [
        'AI-generated interview questions using Google Gemini API',
        'Resume optimization and ATS tailoring scores',
        'AI evaluation and direct feedback system',
        'Secure JWT authentication & schema validation with Zod',
        'PDF generation support using Puppeteer'
      ],
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Google Gemini AI', 'JWT', 'Puppeteer', 'Zod'],
      links: {
        demo: 'https://interview-ai-henna-nine.vercel.app/',
        github: 'https://github.com/vasugoel2005/Interview-AI'
      },
      featured: true
    },
    {
      title: 'Volunteer Compass — Volunteer Management Platform',
      description: 'A full-stack platform connecting volunteers with NGOs and community organizations while simplifying volunteer opportunity tracking and recruitment.',
      features: [
        'Volunteer registration, search, and management portals',
        'Event creation, scheduling, and tracking systems',
        'Role-based access control (Volunteers, NGOs, Admins)',
        'Robust RESTful APIs with database schemas',
        'Highly responsive CSS/HTML modern layout'
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma', 'HTML', 'CSS'],
      links: {
        demo: 'https://volunteer-compass-tawny.vercel.app/',
        github: 'https://github.com/vasugoel2005/Volunteer-Compass'
      },
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="mb-16 text-left">
          <div className="flex items-center space-x-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
            <FiFolder className="w-4 h-4" />
            <span>04 / FEATURED PROJECTS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-100">
            Selected Engineering Work
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-10">
          {projectList.map((project, index) => (
            <GlassCard key={project.title} className="p-6 md:p-8 flex flex-col lg:grid lg:grid-cols-12 gap-8" delay={index * 0.1}>
              
              {/* Left Side: Mock Graphic/Image Area */}
              <div className="lg:col-span-5 relative min-h-[220px] rounded-lg border border-slate-800 bg-slate-950/70 overflow-hidden flex flex-col justify-between p-5 group">
                <div className="absolute inset-0 bg-slate-900/10 pointer-events-none group-hover:bg-slate-900/20 transition-colors" />
                <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                  </div>
                  <span className="text-[10px] font-mono tracking-wider text-slate-600">
                    CONSOLE_ACTIVE
                  </span>
                </div>
                
                <div className="my-auto flex flex-col justify-center items-center py-6">
                  <FaTerminal className="w-10 h-10 text-slate-700 mb-3 group-hover:text-indigo-500/80 transition-colors" />
                  <span className="text-xs font-mono text-slate-500 font-semibold tracking-widest uppercase">
                    {project.featured ? 'PRODUCTION BUILD' : 'STABLE RELEASE'}
                  </span>
                </div>
                
                <div className="border-t border-slate-900 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>LOC: ~4,200</span>
                  <span>STATUS: ONLINE</span>
                </div>
              </div>

              {/* Right Side: Information Content */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-50 font-sans tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 font-sans leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Features Bullet List */}
                  <ul className="mt-4 space-y-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-300">
                        <span className="text-indigo-400 font-mono mr-2.5 mt-0.5">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded text-[10px] font-mono font-medium text-slate-400 bg-slate-900 border border-slate-800/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {project.links.demo && (
                      <Button
                        variant="primary"
                        href={project.links.demo}
                        iconRight={FiExternalLink}
                        className="text-xs py-2 tracking-wider"
                      >
                        Live Demo
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      href={project.links.github}
                      iconLeft={FiGithub}
                      className="text-xs py-2 tracking-wider"
                    >
                      GitHub Repo
                    </Button>
                  </div>
                </div>

              </div>
            </GlassCard>
          ))}

          {/* Future Placeholder Card */}
          <GlassCard className="p-8 border-dashed border-slate-800 bg-slate-950/10 hover:border-slate-700/80 flex flex-col justify-center items-center text-center py-16" hoverEffect={true}>
            <div className="max-w-md">
              <span className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-500 font-mono text-sm">
                +
              </span>
              <h3 className="text-lg font-bold text-slate-300 font-sans">
                Next Project Incoming
              </h3>
              <p className="text-xs text-slate-500 mt-2 font-mono leading-relaxed">
                More projects coming soon as I continue building scalable full-stack and AI-powered applications.
              </p>
            </div>
          </GlassCard>
        </div>

      </div>
    </section>
  );
}
