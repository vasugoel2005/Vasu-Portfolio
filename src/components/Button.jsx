import React from 'react';

export default function Button({
  children,
  variant = 'primary',
  className = '',
  iconLeft: IconLeft,
  iconRight: IconRight,
  href,
  onClick,
  ...props
}) {
  const baseStyle = 'inline-flex items-center justify-center font-medium rounded-lg text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-slate-700 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-slate-50 text-slate-950 hover:bg-slate-200 shadow-sm border border-transparent px-4 py-2.5',
    secondary: 'border border-slate-800 bg-slate-950/50 text-slate-300 hover:text-slate-100 hover:bg-slate-900/60 hover:border-slate-700 px-4 py-2.5',
    tertiary: 'text-slate-400 hover:text-slate-100 px-3 py-2 bg-transparent',
    nav: 'text-slate-400 hover:text-slate-100 px-1 py-2 text-sm font-medium transition-colors'
  };

  const combinedClasses = `${baseStyle} ${variants[variant]} ${className}`;

  const renderContent = () => (
    <>
      {IconLeft && <IconLeft className="w-4 h-4 mr-2" />}
      {children}
      {IconRight && <IconRight className="w-4 h-4 ml-2" />}
    </>
  );

  if (href) {
    // Check if it's an external link or internal section scroll
    const isAnchor = href.startsWith('#');
    
    if (isAnchor) {
      return (
        <a href={href} className={combinedClasses} onClick={onClick} {...props}>
          {renderContent()}
        </a>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClasses}
        onClick={onClick}
        {...props}
      >
        {renderContent()}
      </a>
    );
  }

  return (
    <button className={combinedClasses} onClick={onClick} {...props}>
      {renderContent()}
    </button>
  );
}
