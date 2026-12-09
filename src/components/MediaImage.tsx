import React, { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface MediaImageProps {
  src?: string;
  alt: string;
  titleFallback: string;
  className?: string;
  accentFrom?: string;
  accentTo?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  titleFallback,
  className = '',
  accentFrom = '#1D4ED8',
  accentTo = '#0B1120',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden select-none ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 25% 20%, ${accentFrom}, ${accentTo} 78%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.14]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id={`grid-${titleFallback.replace(/\W/g, '')}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="white" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${titleFallback.replace(/\W/g, '')})`} />
        </svg>
        <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-sm border border-white/15">
            <Gamepad2 className="h-5 w-5" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-white">
            {titleFallback}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
