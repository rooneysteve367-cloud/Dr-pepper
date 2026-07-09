import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_EVENTS } from '../data';
import { Calendar, Award, Zap, Clock, Landmark, GlassWater, ArrowRight, X } from 'lucide-react';

export default function BrandStory() {
  const [selectedEventIndex, setSelectedEventIndex] = useState<number | null>(null);

  // Return specific Lucide icons depending on milestone category
  const renderIcon = (type: string) => {
    switch (type) {
      case 'birth':
        return <Landmark className="w-5 h-5 text-amber-500" />;
      case 'celebrate':
        return <Award className="w-5 h-5 text-amber-500 animate-pulse" />;
      case 'bottle':
        return <GlassWater className="w-5 h-5 text-amber-500" />;
      case 'logo':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'modern':
        return <Zap className="w-5 h-5 text-amber-500" />;
      default:
        return <Calendar className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section
      id="story"
      className="relative bg-[#0F0206] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Visual gradients */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#800C25]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#78350F]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Section Heading with high-end editorial styling */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
            Born In Texas • Crafting Americana
          </p>
          <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-tight uppercase">
            The Legend of <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Dr Pepper</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-6" />
          <p className="text-cream/70 text-base font-light tracking-wide mt-6 leading-relaxed">
            Older than Coca-Cola. Born in Morrison’s Old Corner Drug Store in Waco, Texas, Dr Pepper is a testament to sensory non-conformity. Discover our 140-year voyage of liquid rebellion.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="relative">
          
          {/* Vertical Timeline Central line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-500/20 via-[#611224] to-amber-500/10 pointer-events-none" />

          {/* Timeline Milestones Grid */}
          <div className="space-y-16">
            {TIMELINE_EVENTS.map((event, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={event.year}
                  className={`flex flex-col md:flex-row items-center relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Space filler / Content block left or right */}
                  <div className="w-full md:w-1/2 px-4 md:px-12 flex justify-center md:justify-start">
                    
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.6 }}
                      onClick={() => setSelectedEventIndex(idx)}
                      className="w-full max-w-md p-6 rounded-2xl bg-[#1C050B] border border-white/5 hover:border-amber-500/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer group transition-all duration-300"
                    >
                      {/* Year Indicator bubble */}
                      <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">
                        {event.year} // Milestone
                      </span>

                      <h3 className="font-sans font-black text-xl text-white group-hover:text-amber-400 transition-colors uppercase tracking-tight mb-3">
                        {event.title}
                      </h3>

                      <p className="text-white/60 text-xs leading-relaxed font-light line-clamp-3">
                        {event.description}
                      </p>

                      {/* Interactive Trigger link */}
                      <span className="mt-4 inline-flex items-center space-x-1 font-mono text-[10px] uppercase font-bold tracking-widest text-amber-500 group-hover:text-white transition-colors">
                        <span>Read Chapter</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </motion.div>

                  </div>

                  {/* Centered timeline icon bead */}
                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center z-10 my-4 md:my-0">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className="w-12 h-12 rounded-full bg-[#3B0712] border-2 border-amber-500 shadow-2xl flex items-center justify-center cursor-pointer interactive-node"
                      onClick={() => setSelectedEventIndex(idx)}
                    >
                      {renderIcon(event.iconType)}
                    </motion.div>
                  </div>

                  {/* Year text badge opposite to the card */}
                  <div className="w-full md:w-1/2 px-12 hidden md:flex items-center justify-center">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="text-center"
                    >
                      <span className="font-sans font-black text-7xl text-white/5 tracking-tighter">
                        {event.year}
                      </span>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Uniqueness Callout panel below timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#611224] to-[#3B0712] border border-white/10 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Bubbles backdrop decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
          
          <p className="font-mono text-[10px] tracking-widest uppercase text-amber-400 font-bold mb-4">
            A Recipe Sealed in Secrets
          </p>
          <h3 className="font-sans font-black text-2xl md:text-4xl text-white tracking-tight uppercase max-w-2xl mx-auto leading-tight">
            Why 23? Because harmony is not born in simplicity.
          </h3>
          <p className="text-cream/85 text-sm font-light tracking-wide max-w-xl mx-auto mt-4 leading-relaxed">
            Pharmacist Charles Alderton blended exactly twenty-three ingredients so that no single element could dominate. It is not cola, it is not root beer, it is not fruit soda. It is a completely distinct sensory category.
          </p>
        </motion.div>

      </div>

      {/* Chapter Details Fullscreen Modal */}
      <AnimatePresence>
        {selectedEventIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#1C050B] border border-white/10 rounded-3xl p-8 shadow-3xl text-left overflow-hidden"
            >
              {/* Radial flare inside modal */}
              <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

              <button
                id="close-story-modal"
                onClick={() => setSelectedEventIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Chapter Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="font-mono text-xs font-semibold text-amber-500 uppercase tracking-widest block mb-1">
                Chapter Milestone // Year {TIMELINE_EVENTS[selectedEventIndex].year}
              </span>
              
              <h4 className="font-sans font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-4 pr-12">
                {TIMELINE_EVENTS[selectedEventIndex].title}
              </h4>

              {TIMELINE_EVENTS[selectedEventIndex].badge && (
                <div className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-[9px] tracking-wider uppercase rounded-md mb-6">
                  {TIMELINE_EVENTS[selectedEventIndex].badge}
                </div>
              )}

              <p className="text-cream/85 text-sm md:text-base leading-relaxed font-light space-y-4 mb-6">
                {TIMELINE_EVENTS[selectedEventIndex].description}
              </p>

              <div className="border-t border-white/5 pt-6 flex justify-between items-center text-xs font-mono text-white/40">
                <span>DR PEPPER HISTORICAL ARCHIVE</span>
                <span>DOC ID: #1885-M{selectedEventIndex}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
