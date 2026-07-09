import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phrase, setPhrase] = useState('Mixing the 23 Flavors...');

  useEffect(() => {
    const phrases = [
      'Extracting Wild Cherry...',
      'Crushing Cinnamon Bark...',
      'Infusing Madagascar Vanilla...',
      'Carbonating the Elixir...',
      'Securing the Secret Vault...',
      'Ready to Refresh!'
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        const step = Math.floor(Math.random() * 12) + 5;
        const next = Math.min(prev + step, 100);
        
        // Update phrases based on progress
        const phraseIndex = Math.min(
          Math.floor((next / 100) * phrases.length),
          phrases.length - 1
        );
        setPhrase(phrases[phraseIndex]);
        
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      id="preloader-overlay"
      className="fixed inset-0 bg-[#0F0206] z-50 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#611224]/30 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#78350F]/20 rounded-full blur-[100px] animate-pulse" />

      {/* Bubbles floating up in loading screen */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/20 rounded-full"
            style={{
              bottom: '-20px',
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              animation: `float-up ${Math.random() * 4 + 3}s linear infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center max-w-md px-6 text-center z-10">
        {/* Animated Custom Logo SVG */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-8"
        >
          <svg className="w-48 h-16 fill-white" viewBox="0 0 300 100">
            {/* Styled custom vector text representing "Dr Pepper" branding */}
            <defs>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            {/* Dr */}
            <text x="10" y="70" fontFamily="'Space Grotesk', sans-serif" fontWeight="900" fontSize="56" fill="url(#logo-grad)">
              Dr
            </text>
            {/* Pepper - script style cursive feel via geometry */}
            <text x="80" y="70" fontFamily="'Playfair Display', serif" fontStyle="italic" fontWeight="800" fontSize="56" fill="#D97706">
              Pepper
            </text>
            <circle cx="270" cy="40" r="6" fill="#D97706" />
            <circle cx="282" cy="52" r="4" fill="#D97706" />
            <circle cx="265" cy="62" r="3" fill="#D97706" />
          </svg>
        </motion.div>

        {/* Liquid loader can mask */}
        <div className="relative w-24 h-44 border-4 border-white/20 rounded-2xl overflow-hidden mb-6 bg-white/5 flex items-end justify-center backdrop-blur-sm">
          {/* Wave Liquid Fill */}
          <motion.div
            className="w-full bg-gradient-to-t from-[#611224] via-[#800C25] to-[#B45309] relative"
            style={{ height: `${progress}%` }}
            transition={{ ease: 'easeInOut' }}
          >
            {/* Wave crest */}
            <div className="absolute -top-3 left-0 right-0 h-4 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-full animate-pulse" />
          </motion.div>

          {/* Number indicator */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-xl font-bold text-white tracking-widest">
              {progress}%
            </span>
          </div>
        </div>

        {/* Subtext and Phase */}
        <h3 className="text-cream text-lg font-medium tracking-wider mb-2 min-h-[28px]">
          {phrase}
        </h3>
        <p className="text-white/40 font-mono text-xs tracking-widest uppercase">
          EST. 1885 • WACO • TEXAS
        </p>

        {/* Loader timeline line */}
        <div className="w-64 h-[2px] bg-white/10 rounded-full mt-6 overflow-hidden">
          <motion.div
            className="h-full bg-amber-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'linear' }}
          />
        </div>
      </div>

      {/* Tailwind keyframes styles as inline style inject */}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-105vh) scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
