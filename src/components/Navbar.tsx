import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Volume2, VolumeX, Flame, MapPin, Award } from 'lucide-react';

interface NavbarProps {
  onAudioToggle: (active: boolean) => void;
  audioActive: boolean;
}

export default function Navbar({ onAudioToggle, audioActive }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', name: 'Home' },
    { id: 'story', name: 'Our Story' },
    { id: 'why', name: 'Why 23' },
    { id: 'showcase', name: 'Flavors' },
    { id: 'flavor-wheel', name: 'Experience' },
    { id: 'recipes', name: 'Recipes' },
    { id: 'locator', name: 'Find Near Me' },
    { id: 'rewards', name: 'Rewards' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple active section highlights
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky nav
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
    <>
      <nav
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0F0206]/85 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Logo element */}
          <a
            id="nav-logo"
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="flex items-center space-x-2 group focus:outline-none"
            aria-label="Dr Pepper Home"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-tr from-[#611224] to-red-600 rounded-xl overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
              <span className="font-sans font-black text-lg text-white leading-none">Dr</span>
              {/* Soda bubble flare */}
              <div className="absolute top-1 right-1 w-2 h-2 bg-white/40 rounded-full animate-ping" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-black text-xl text-white tracking-tight leading-none">
                Dr<span className="text-amber-500 font-serif italic ml-0.5">Pepper</span>
              </span>
              <span className="font-mono text-[9px] text-amber-500/80 tracking-widest leading-none mt-1 font-bold">
                EST. 1885
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative text-xs font-mono tracking-widest uppercase py-2 focus:outline-none transition-colors duration-300 ${
                  activeSection === item.id
                    ? 'text-amber-400 font-semibold'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {item.name}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-amber-500"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Fizz Sound Toggle button */}
            <button
              id="fizz-sound-toggle"
              onClick={() => onAudioToggle(!audioActive)}
              className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-amber-400 transition-all duration-300 flex items-center justify-center cursor-pointer relative group"
              title={audioActive ? 'Mute fizz sound' : 'Enable ambient soda fizz sound'}
              aria-label="Mute/Unmute Soda Fizz Ambient"
            >
              {audioActive ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
              
              {/* Tooltip */}
              <span className="absolute top-full mt-2 hidden group-hover:block bg-black/90 border border-white/10 text-[10px] text-cream font-mono py-1 px-2.5 rounded-lg whitespace-nowrap shadow-xl z-50">
                {audioActive ? 'Ambient Fizz: On' : 'Ambient Fizz: Off'}
              </span>
            </button>

            {/* Find Near Me button shortcut */}
            <button
              id="nav-locator-shortcut"
              onClick={() => scrollToSection('locator')}
              className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 hover:text-amber-400 transition-all duration-300 flex items-center justify-center cursor-pointer"
              title="Store Locator"
              aria-label="View Store Locator"
            >
              <MapPin className="w-4 h-4" />
            </button>

            {/* Premium CTA Button */}
            <button
              id="nav-buy-cta"
              onClick={() => scrollToSection('showcase')}
              className="relative overflow-hidden px-5 py-2.5 bg-gradient-to-r from-amber-500 via-[#D97706] to-amber-600 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-white shadow-[0_4px_20px_rgba(217,119,6,0.35)] hover:shadow-[0_4px_25px_rgba(217,119,6,0.55)] hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none cursor-pointer"
            >
              <span className="relative z-10 flex items-center space-x-1.5">
                <Flame className="w-3.5 h-3.5 animate-pulse text-yellow-200" />
                <span>Buy Now</span>
              </span>
            </button>
          </div>

          {/* Mobile Bar Actions (Toggle & mobile-menu trigger) */}
          <div className="lg:hidden flex items-center space-x-3">
            {/* Audio Toggle in Mobile */}
            <button
              id="mobile-fizz-audio-toggle"
              onClick={() => onAudioToggle(!audioActive)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/80"
              aria-label="Toggle fizz audio"
            >
              {audioActive ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Menu trigger */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:text-amber-400 focus:outline-none transition-colors"
              aria-label="Open primary navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed inset-0 top-[68px] z-30 bg-[#0F0206] border-t border-white/5 px-6 py-8 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            {/* Link Items list */}
            <div className="flex flex-col space-y-4">
              <p className="font-mono text-[9px] text-amber-500/60 uppercase tracking-widest font-bold mb-2">
                Brand Directory
              </p>
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => scrollToSection(item.id)}
                  className="w-full text-left font-sans text-xl font-black text-white hover:text-amber-400 transition-colors py-2 flex items-center justify-between group"
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-xs text-white/30 group-hover:text-amber-500">
                    // 0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Call to action panel */}
            <div className="border-t border-white/5 pt-8 mt-12 flex flex-col space-y-4">
              <button
                id="mobile-locator-btn"
                onClick={() => scrollToSection('locator')}
                className="w-full py-3 border border-white/10 bg-white/5 rounded-xl font-mono text-xs font-bold tracking-widest uppercase text-white/80 hover:text-white flex items-center justify-center space-x-2"
              >
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>Find Retailer Near Me</span>
              </button>

              <button
                id="mobile-buy-btn"
                onClick={() => scrollToSection('showcase')}
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-[#D97706] rounded-xl font-sans text-sm font-black tracking-widest uppercase text-white shadow-xl flex items-center justify-center space-x-2"
              >
                <Flame className="w-4 h-4 text-yellow-200" />
                <span>Buy Now • Secure Flavor</span>
              </button>

              <div className="text-center font-mono text-[9px] text-white/30 pt-4">
                © {new Date().getFullYear()} KEURIG DR PEPPER INC. ALL RIGHTS RESERVED.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
