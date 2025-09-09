import React from 'react';

const WaveSeparator = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <svg
        className="w-full h-24 animate-wave"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
            <stop offset="50%" stopColor="hsl(var(--accent))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Animated wave path */}
        <path
          d="M0,60 C300,120 600,0 1200,60 L1200,120 L0,120 Z"
          fill="url(#waveGradient)"
          className="animate-wave-move"
        >
          <animate
            attributeName="d"
            dur="10s"
            repeatCount="indefinite"
            values="M0,60 C300,120 600,0 1200,60 L1200,120 L0,120 Z;
                    M0,40 C300,0 600,120 1200,40 L1200,120 L0,120 Z;
                    M0,80 C300,40 600,40 1200,80 L1200,120 L0,120 Z;
                    M0,60 C300,120 600,0 1200,60 L1200,120 L0,120 Z"
          />
        </path>
        
        {/* Second wave for depth */}
        <path
          d="M0,80 C400,40 800,120 1200,80 L1200,120 L0,120 Z"
          fill="hsl(var(--primary))"
          fillOpacity="0.1"
        >
          <animate
            attributeName="d"
            dur="8s"
            repeatCount="indefinite"
            values="M0,80 C400,40 800,120 1200,80 L1200,120 L0,120 Z;
                    M0,100 C400,120 800,40 1200,100 L1200,120 L0,120 Z;
                    M0,60 C400,80 800,80 1200,60 L1200,120 L0,120 Z;
                    M0,80 C400,40 800,120 1200,80 L1200,120 L0,120 Z"
          />
        </path>
      </svg>
    </div>
  );
};

export default WaveSeparator;