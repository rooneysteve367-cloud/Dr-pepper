import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { ChevronDown, Search, HelpCircle, ArrowRight } from 'lucide-react';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0); // default open first item
  const [activeCategory, setActiveCategory] = useState<'all' | 'History & Brand' | 'Recipe & Ingredients' | 'Nutritional Info' | 'Rewards & Community'>('all');

  const categories = [
    { id: 'all', name: 'All FAQs' },
    { id: 'Recipe & Ingredients', name: 'Ingredients' },
    { id: 'History & Brand', name: 'History' },
    { id: 'Nutritional Info', name: 'Nutrition' },
    { id: 'Rewards & Community', name: 'Rewards' }
  ];

  // Filtering logic
  const filteredFaqs = FAQS.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      activeCategory === 'all' || faq.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative bg-[#0A0204] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Background visual highlight */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#611224]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
            Got Questions? • We Have Answers
          </p>
          <h2 className="font-sans font-black text-4xl text-white tracking-tight leading-none uppercase">
            Frequently Asked <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Questions</span>
          </h2>
          <div className="w-16 h-[2px] bg-amber-500/30 mx-auto mt-6" />
        </div>

        {/* Search input and Category select toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          
          {/* Search box */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white font-mono text-xs placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
          </div>

          {/* Categories select tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setOpenIdx(null);
                }}
                className={`px-4 py-2 rounded-lg font-mono text-[10px] font-bold tracking-wider uppercase border transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-500/15 border-amber-500 text-amber-400'
                    : 'bg-white/5 border-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-cream/40 text-sm">
              No answers match your specific query. Please try searching something else.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;

              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/5 bg-[#120306]/85 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <span className="font-sans font-black text-sm md:text-base text-white hover:text-amber-400 transition-colors uppercase tracking-tight">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-500 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 border-t border-white/5 pt-4 text-cream/75 text-xs md:text-sm leading-relaxed font-light">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}
