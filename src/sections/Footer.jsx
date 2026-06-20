import React from 'react';

export default function Footer() {
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-slate-900 bg-slate-950/40 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left: Copyright */}
        <div className="text-xs text-slate-500 font-mono text-center md:text-left">
          © 2026 Vasu Goel. All Rights Reserved.
        </div>

        {/* Center: Attribution */}
        <div className="text-[10px] text-slate-600 font-mono text-center">
          Built with React &amp; Tailwind CSS • Hand-crafted in India
        </div>

        {/* Right: Up Anchor */}
        <div className="text-right">
          <a
            href="#home"
            onClick={handleScrollTop}
            className="text-xs font-mono text-slate-500 hover:text-slate-200 transition-colors uppercase tracking-wider"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
