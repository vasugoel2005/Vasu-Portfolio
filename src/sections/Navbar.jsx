import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import Button from '../components/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  // Track scroll position for navbar style changes
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section using IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // Center-focused observing
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for fixed navbar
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
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-navbar py-3 shadow-lg shadow-black/10' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo Monogram */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center space-x-3 group"
        >
          <span className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-sm font-bold text-slate-100 group-hover:border-slate-700 transition-colors">
            VG
          </span>
          <span className="font-sans font-bold tracking-tight text-slate-100 group-hover:text-slate-300 transition-colors hidden sm:inline-block">
            Vasu Goel
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-mono transition-colors rounded-md ${
                activeSection === link.id
                  ? 'text-slate-50 font-semibold'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-indigo-500 rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Action Controls & Socials */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center space-x-2 border-r border-slate-800 pr-4">
            <a
              href="https://github.com/vasugoel2005"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-100 transition-colors p-2"
              title="GitHub Profile"
            >
              <FaGithub className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://leetcode.com/u/vasugoel2005/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-100 transition-colors p-2"
              title="LeetCode Profile"
            >
              <FaCode className="w-4.5 h-4.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/vasu-goel-557343142/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-100 transition-colors p-2"
              title="LinkedIn Profile"
            >
              <FaLinkedin className="w-4.5 h-4.5" />
            </a>
          </div>
          <Button
            variant="secondary"
            href="/resume.pdf"
            iconRight={FiDownload}
            className="text-xs font-mono py-2 tracking-wider"
          >
            Resume
          </Button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-400 hover:text-slate-100 focus:outline-none p-1.5 rounded-lg border border-slate-800 bg-slate-950/40"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[60px] z-30 md:hidden bg-darkBg/95 backdrop-blur-xl flex flex-col px-8 py-8 border-t border-slate-900 animate-fadeIn">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`py-3 text-sm uppercase tracking-widest font-mono border-b border-slate-900 transition-colors ${
                  activeSection === link.id ? 'text-slate-50 font-bold' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          
          {/* Socials & Resume CTA for Mobile */}
          <div className="mt-auto flex flex-col space-y-6">
            <div className="flex space-x-6 justify-center">
              <a
                href="https://github.com/vasugoel2005"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-100 text-xl"
              >
                <FaGithub />
              </a>
              <a
                href="https://leetcode.com/u/vasugoel2005/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-100 text-xl"
              >
                <FaCode />
              </a>
              <a
                href="https://www.linkedin.com/in/vasu-goel-557343142/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-100 text-xl"
              >
                <FaLinkedin />
              </a>
            </div>
            <Button
              variant="primary"
              href="/resume.pdf"
              iconRight={FiDownload}
              className="w-full tracking-widest uppercase text-xs font-mono"
            >
              Download Resume
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
