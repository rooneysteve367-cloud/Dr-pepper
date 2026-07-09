import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Sparkles, Compass, Flame, ShieldAlert, Heart, RotateCcw } from 'lucide-react';

export default function WhyDrPepper() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  // States for interactive stats counters
  const [flavorCount, setFlavorCount] = useState(0);
  const [satisfactionRate, setSatisfactionRate] = useState(0);
  const [yearCount, setYearCount] = useState(1800);

  useEffect(() => {
    if (!isInView) return;

    // Fast counters animation
    let startFlavor = 0;
    const endFlavor = 23;
    const flavorInterval = setInterval(() => {
      if (startFlavor < endFlavor) {
        startFlavor += 1;
        setFlavorCount(startFlavor);
      } else {
        clearInterval(flavorInterval);
      }
    }, 60);

    let startSatisfaction = 0;
    const endSatisfaction = 100;
    const satisfactionInterval = setInterval(() => {
      if (startSatisfaction < endSatisfaction) {
        startSatisfaction += 2;
        setSatisfactionRate(Math.min(startSatisfaction, endSatisfaction));
      } else {
        clearInterval(satisfactionInterval);
      }
    }, 20);

    let startYear = 1800;
    const endYear = 1885;
    const yearInterval = setInterval(() => {
      if (startYear < endYear) {
        startYear += 3;
        setYearCount(Math.min(startYear, endYear));
      } else {
        clearInterval(yearInterval);
      }
    }, 30);

    return () => {
      clearInterval(flavorInterval);
      clearInterval(satisfactionInterval);
      clearInterval(yearInterval);
    };
  }, [isInView]);

  const cards = [
    {
      icon: <Sparkles className="w-8 h-8 text-amber-500" />,
      title: 'The Sacred 23 Blend',
      description: 'Neither a cola nor a fruit soda—Dr Pepper is a complex, delicate alchemy of 23 secret ingredients. Cherry, vanilla, cinnamon, anise, and almond synchronize in perfect liquid harmony.',
      badge: 'Unmatched Chemistry'
    },
    {
      icon: <Flame className="w-8 h-8 text-amber-500 animate-pulse" />,
      title: 'High-Velocity Effervescence',
      description: 'Engineered with a dense, fine carbonation matrix that triggers a crisp, peppery tingle and immediate cooling relief upon your tongue. Maximum refreshment with a clean finish.',
      badge: 'Sensory Bite'
    },
    {
      icon: <Compass className="w-8 h-8 text-amber-500 animate-spin" style={{ animationDuration: '10s' }} />,
      title: '140 Years of Autonomy',
      description: 'We have charted our own independent course through American pop culture since 1885. Dr Pepper isn’t just a beverage; it’s an icon representing personal individuality.',
      badge: 'Pure Legacy'
    }
  ];

  return (
    <section
      id="why"
      ref={containerRef}
      className="relative bg-[#0A0204] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Dynamic light effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#611224]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
            Pure Satisfaction • Zero Compromises
          </p>
          <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-tight uppercase">
            The Science of <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Flavor Perfection</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-6" />
        </div>

        {/* Counter Stats Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-[#1C050B]/60 backdrop-blur-md border border-white/5 flex flex-col items-center justify-center text-center shadow-xl"
          >
            <span className="font-sans font-black text-6xl md:text-7xl text-amber-500 tracking-tighter block mb-2 font-mono">
              {flavorCount}
            </span>
            <h4 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-1">
              Secret Ingredients
            </h4>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase">
              100% Locked in Waco Vault
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-[#1C050B]/60 backdrop-blur-md border border-white/5 flex flex-col items-center justify-center text-center shadow-xl"
          >
            <span className="font-sans font-black text-6xl md:text-7xl text-amber-500 tracking-tighter block mb-2 font-mono">
              {yearCount}
            </span>
            <h4 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-1">
              Formulated Year
            </h4>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase">
              Beating Cola by a Year
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-[#1C050B]/60 backdrop-blur-md border border-white/5 flex flex-col items-center justify-center text-center shadow-xl"
          >
            <span className="font-sans font-black text-6xl md:text-7xl text-amber-500 tracking-tighter block mb-2 font-mono">
              {satisfactionRate}%
            </span>
            <h4 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-1">
              One-of-a-Kind Bite
            </h4>
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase">
              Unrivaled Carbonation
            </p>
          </motion.div>

        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8, borderColor: 'rgba(217, 119, 6, 0.3)' }}
              className="p-8 rounded-3xl bg-[#120306] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between group transition-all duration-300"
            >
              {/* Card flare overlay */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-all duration-500" />

              <div>
                <div className="w-16 h-16 rounded-2xl bg-[#3B0712] border border-white/10 flex items-center justify-center mb-8 shadow-inner group-hover:scale-105 transition-transform duration-300">
                  {card.icon}
                </div>

                <div className="inline-block px-2.5 py-1 bg-amber-500/5 border border-amber-500/20 text-amber-500 font-mono text-[9px] uppercase tracking-wider rounded mb-3">
                  {card.badge}
                </div>

                <h3 className="font-sans font-black text-xl text-white uppercase tracking-tight mb-4">
                  {card.title}
                </h3>

                <p className="text-cream/70 text-xs leading-relaxed font-light mb-6">
                  {card.description}
                </p>
              </div>

              {/* Read details prompt decoration */}
              <div className="border-t border-white/5 pt-4 mt-6">
                <span className="font-mono text-[9px] uppercase tracking-widest text-white/30 group-hover:text-amber-400 transition-colors">
                  SECURE INFORMATION // VOL. {idx + 1}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
