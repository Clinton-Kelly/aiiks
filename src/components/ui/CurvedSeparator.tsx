import React from 'react';

interface CurvedSeparatorProps {
  className?: string;
  height?: number;
}

const CurvedSeparator = ({ className = "", height = 120 }: CurvedSeparatorProps) => {
  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ height: `${height}px` }}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 1200 ${height}`}
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="curvedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            <stop offset="25%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="50%" stopColor="hsl(var(--primary-glow))" stopOpacity="0.4" />
            <stop offset="75%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
          
          <linearGradient id="movingLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
            <stop offset="70%" stopColor="hsl(var(--accent))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        
        {/* Background curved shape */}
        <path
          d={`M0,${height} C300,${height * 0.3} 600,${height * 0.8} 1200,${height * 0.4} L1200,${height} L0,${height} Z`}
          fill="url(#curvedGradient)"
          className="animate-pulse"
        />
        
        {/* Moving curved line */}
        <path
          d={`M0,${height * 0.7} C300,${height * 0.2} 600,${height * 0.9} 1200,${height * 0.3}`}
          fill="none"
          stroke="url(#movingLine)"
          strokeWidth="3"
          className="animate-wave-flow"
        >
          <animate
            attributeName="d"
            dur="15s"
            repeatCount="indefinite"
            values={`M0,${height * 0.7} C300,${height * 0.2} 600,${height * 0.9} 1200,${height * 0.3};
                     M0,${height * 0.5} C300,${height * 0.8} 600,${height * 0.1} 1200,${height * 0.6};
                     M0,${height * 0.8} C300,${height * 0.3} 600,${height * 0.7} 1200,${height * 0.2};
                     M0,${height * 0.7} C300,${height * 0.2} 600,${height * 0.9} 1200,${height * 0.3}`}
          />
        </path>
        
        {/* Floating particles effect */}
        <circle r="2" fill="hsl(var(--primary))" fillOpacity="0.4">
          <animateMotion dur="20s" repeatCount="indefinite">
            <path d={`M0,${height * 0.6} C400,${height * 0.2} 800,${height * 0.8} 1200,${height * 0.4}`} />
          </animateMotion>
          <animate attributeName="opacity" dur="3s" repeatCount="indefinite" values="0.2;0.8;0.2" />
        </circle>
        
        <circle r="1.5" fill="hsl(var(--accent))" fillOpacity="0.6">
          <animateMotion dur="25s" repeatCount="indefinite">
            <path d={`M0,${height * 0.4} C300,${height * 0.7} 700,${height * 0.1} 1200,${height * 0.5}`} />
          </animateMotion>
          <animate attributeName="opacity" dur="4s" repeatCount="indefinite" values="0.1;0.7;0.1" />
        </circle>
        
        <circle r="2.5" fill="hsl(var(--primary-glow))" fillOpacity="0.3">
          <animateMotion dur="18s" repeatCount="indefinite">
            <path d={`M0,${height * 0.8} C500,${height * 0.3} 900,${height * 0.6} 1200,${height * 0.2}`} />
          </animateMotion>
          <animate attributeName="opacity" dur="5s" repeatCount="indefinite" values="0.1;0.5;0.1" />
        </circle>
      </svg>
      
      {/* Additional visual elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80 pointer-events-none" />
    </div>
  );
};

export default CurvedSeparator;