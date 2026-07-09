import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleNext = () => {
    setActiveIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const activeReview = TESTIMONIALS[activeIdx];

  return (
    <section
      id="testimonials"
      className="relative bg-[#0F0206] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Glow spots */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Testimonials layout container */}
        <div className="max-w-4xl mx-auto text-center relative">
          
          <Quote className="w-16 h-16 text-amber-500/10 mx-auto mb-8 animate-pulse" />

          {/* Animated quote segment */}
          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                {/* Ratings */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(activeReview.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Comment body */}
                <p className="font-sans font-medium text-lg md:text-2xl text-cream/95 leading-relaxed max-w-3xl mb-8 tracking-wide">
                  "{activeReview.comment}"
                </p>

                {/* User avatar and bio details */}
                <div className="flex items-center space-x-4">
                  <img
                    src={activeReview.avatar}
                    alt={activeReview.name}
                    className="w-12 h-12 rounded-full border border-amber-500/30 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <h4 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider">
                      {activeReview.name}
                    </h4>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest mt-0.5">
                      {activeReview.role} • {activeReview.location}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              id="testimonial-prev"
              onClick={handlePrev}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-colors cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
              {activeIdx + 1} / {TESTIMONIALS.length}
            </span>

            <button
              id="testimonial-next"
              onClick={handleNext}
              className="p-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-colors cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
