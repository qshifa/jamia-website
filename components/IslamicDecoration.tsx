import React from 'react';

// Islamic Geometric Star Component
export const IslamicStar = ({ className = "", size = 40 }: { className?: string; size?: number }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
    >
      <path d="M50 5 L58 35 L90 35 L65 55 L75 85 L50 65 L25 85 L35 55 L10 35 L42 35 Z" />
      <path d="M50 15 L55 38 L78 38 L60 52 L66 75 L50 61 L34 75 L40 52 L22 38 L45 38 Z" opacity="0.3"/>
    </svg>
  );
};

// Islamic Dome Component (Simplified architectural element)
export const IslamicDome = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      width="120"
      height="80"
      viewBox="0 0 120 80"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {/* Dome */}
      <path
        d="M 10 60 Q 10 20 60 20 Q 110 20 110 60"
        fill="url(#domeGradient)"
        stroke="currentColor"
      />
      {/* Crescent on top */}
      <path
        d="M 55 15 Q 52 10 55 5 Q 58 10 55 15"
        fill="currentColor"
      />
      <circle cx="57" cy="10" r="3" fill="currentColor" />
      {/* Base */}
      <rect x="10" y="60" width="100" height="10" fill="currentColor" opacity="0.3" />
      
      <defs>
        <linearGradient id="domeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// Islamic Minaret Component (Simplified)
export const IslamicMinaret = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      width="40"
      height="100"
      viewBox="0 0 40 100"
      className={className}
      fill="currentColor"
    >
      {/* Crescent on top */}
      <path d="M 18 5 Q 16 2 18 0 Q 20 2 18 5" fill="currentColor" />
      <circle cx="20" cy="2" r="2" fill="currentColor" />
      
      {/* Top dome */}
      <circle cx="20" cy="12" r="6" fill="currentColor" opacity="0.3" />
      
      {/* Tower body */}
      <rect x="15" y="18" width="10" height="60" fill="currentColor" opacity="0.2" />
      <rect x="13" y="78" width="14" height="8" fill="currentColor" opacity="0.3" />
      
      {/* Decorative bands */}
      <rect x="12" y="30" width="16" height="2" fill="currentColor" opacity="0.4" />
      <rect x="12" y="50" width="16" height="2" fill="currentColor" opacity="0.4" />
      <rect x="12" y="70" width="16" height="2" fill="currentColor" opacity="0.4" />
      
      {/* Base */}
      <rect x="10" y="86" width="20" height="14" fill="currentColor" opacity="0.3" />
    </svg>
  );
};

// Islamic Geometric Pattern Border
export const IslamicBorder = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative ${className}`}>
      <svg width="100%" height="4" preserveAspectRatio="none">
        <defs>
          <pattern id="islamicPattern" x="0" y="0" width="40" height="4" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="20" height="4" fill="currentColor" opacity="0.6" />
            <rect x="20" y="0" width="20" height="4" fill="currentColor" opacity="0.3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamicPattern)" />
      </svg>
    </div>
  );
};

// Crescent Moon & Star (Traditional Islamic symbol)
export const CrescentStar = ({ className = "", size = 60 }: { className?: string; size?: number }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
    >
      {/* Crescent */}
      <path
        d="M 30 15 Q 20 50 30 85 Q 40 82 45 50 Q 40 18 30 15"
        fill="currentColor"
      />
      
      {/* Star */}
      <path
        d="M 70 35 L 73 42 L 81 42 L 75 47 L 77 55 L 70 50 L 63 55 L 65 47 L 59 42 L 67 42 Z"
        fill="currentColor"
      />
    </svg>
  );
};

// Islamic Calligraphy Frame (Decorative border)
export const CalligraphyFrame = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Top border */}
      <div className="absolute -top-4 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--islamic-gold)] to-transparent"></div>
      
      {/* Corner ornaments */}
      <div className="absolute -top-2 -left-2 text-[var(--islamic-gold)]">
        <IslamicStar size={20} />
      </div>
      <div className="absolute -top-2 -right-2 text-[var(--islamic-gold)]">
        <IslamicStar size={20} />
      </div>
      <div className="absolute -bottom-2 -left-2 text-[var(--islamic-gold)]">
        <IslamicStar size={20} />
      </div>
      <div className="absolute -bottom-2 -right-2 text-[var(--islamic-gold)]">
        <IslamicStar size={20} />
      </div>
      
      {/* Content */}
      <div className="p-6">
        {children}
      </div>
      
      {/* Bottom border */}
      <div className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--islamic-gold)] to-transparent"></div>
    </div>
  );
};

// Ornamental Divider
export const IslamicDivider = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center justify-center gap-4 my-8 ${className}`}>
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--islamic-gold)] to-[var(--islamic-gold)]"></div>
      <CrescentStar size={30} className="text-[var(--islamic-gold)]" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--islamic-gold)] to-[var(--islamic-gold)]"></div>
    </div>
  );
};

export default {
  IslamicStar,
  IslamicDome,
  IslamicMinaret,
  IslamicBorder,
  CrescentStar,
  CalligraphyFrame,
  IslamicDivider
};
