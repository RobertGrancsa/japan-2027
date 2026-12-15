import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  kanjiFallback?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  kanjiFallback = '日本',
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
}) => {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1b1f2c] via-[#12141b] to-[#23151a] flex items-center justify-center ${className}`}
        aria-label={alt}
      >
        <span className="font-kanji text-5xl sm:text-6xl text-white/12 select-none tracking-widest">
          {kanjiFallback}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#14161f] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#181b25] via-[#12141b] to-[#1e171b] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`${imgClassName} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
