import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, QUIZ_QUESTIONS } from '../data';
import { Product } from '../types';
import { ChevronLeft, ChevronRight, Check, Flame, Award, Sliders, Star, HelpCircle, RefreshCw, X, ArrowRight } from 'lucide-react';

export default function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Product Comparison States
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Flavor Quiz States
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});
  const [quizRecommendation, setQuizRecommendation] = useState<Product | null>(null);

  // Carousel functions
  const handleNext = () => {
    setActiveIndex((prev) => (prev === PRODUCTS.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PRODUCTS.length - 1 : prev - 1));
  };

  // Add/Remove from Comparison list
  const toggleComparison = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 2) {
        // Replace second item or alert/ignore. Let's replace the last item to keep max 2.
        return [prev[0], product];
      }
      return [...prev, product];
    });
  };

  // Quiz Handling
  const handleQuizAnswer = (score: Record<string, number>) => {
    // Accumulate scores
    setQuizScores((prev) => {
      const updated = { ...prev };
      Object.keys(score).forEach((key) => {
        updated[key] = (updated[key] || 0) + score[key];
      });
      return updated;
    });

    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep((prev) => prev + 1);
    } else {
      // Calculate winner
      let winningId = 'original';
      let maxScore = -1;
      
      const finalScores = { ...quizScores };
      // Inject last answer scores
      Object.keys(score).forEach((key) => {
        finalScores[key] = (finalScores[key] || 0) + score[key];
      });

      Object.keys(finalScores).forEach((id) => {
        if (finalScores[id] > maxScore) {
          maxScore = finalScores[id];
          winningId = id;
        }
      });

      const winner = PRODUCTS.find((p) => p.id === winningId) || PRODUCTS[0];
      setQuizRecommendation(winner);
      setQuizStep(QUIZ_QUESTIONS.length); // complete step
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizScores({});
    setQuizRecommendation(null);
  };

  const activeProduct = PRODUCTS[activeIndex];

  return (
    <section
      id="showcase"
      className="relative bg-[#0F0206] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#611224]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
              Explore Our Lineup • Limited Editions Included
            </p>
            <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-none uppercase">
              The Product <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Showcase</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Interactive Quiz Button */}
            <button
              id="flavor-quiz-launcher"
              onClick={() => {
                resetQuiz();
                setShowQuiz(true);
              }}
              className="px-5 py-3 border border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 text-amber-400 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center space-x-2 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 animate-bounce" />
              <span>Find My Flavor Quiz</span>
            </button>

            {/* Comparison view trigger (if items are loaded) */}
            <button
              id="compare-modal-launcher"
              onClick={() => setShowCompareModal(true)}
              className={`px-5 py-3 rounded-xl font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center space-x-2 relative ${
                compareList.length > 0
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'bg-white/5 text-white/40 border border-white/5 cursor-not-allowed'
              }`}
              disabled={compareList.length === 0}
            >
              <Sliders className="w-4 h-4" />
              <span>Compare ({compareList.length})</span>
              {compareList.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-white font-sans font-black text-[10px] flex items-center justify-center animate-pulse">
                  {compareList.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Carousel Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Card with large gradients */}
          <div className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Ambient matching background glow */}
            <div
              className="absolute w-80 h-80 rounded-full opacity-35 blur-[80px] -z-10 transition-all duration-700"
              style={{ backgroundColor: activeProduct.glowColor }}
            />

            {/* Sliding Container Wrapper */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.4 }}
                className="relative w-full max-w-[280px] md:max-w-[320px] aspect-[4/5] rounded-[36px] overflow-hidden border border-white/10 bg-gradient-to-b from-[#1C050B] to-black shadow-2xl p-6 flex flex-col justify-between group"
              >
                {/* Image layout */}
                <div className="relative w-full h-[70%] rounded-2xl overflow-hidden mb-4 bg-black/40">
                  <img
                    src={activeProduct.imageUrl}
                    alt={activeProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {activeProduct.isLimitedEdition && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 border border-yellow-200 text-black font-mono text-[8px] font-black tracking-widest uppercase rounded">
                      LIMITED RELEASE
                    </div>
                  )}
                </div>

                {/* Tagline details */}
                <div className="text-center">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/40 block mb-1">
                    Authentic Soda Formula
                  </span>
                  <h3 className="font-sans font-black text-lg text-white uppercase leading-none tracking-tight">
                    {activeProduct.name}
                  </h3>
                </div>

                {/* Rating element */}
                <div className="absolute bottom-6 right-6 flex items-center space-x-1 bg-black/60 px-2 py-1 rounded-md border border-white/10">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span className="font-mono text-[9px] font-bold text-white">
                    {activeProduct.rating}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Buttons */}
            <div className="flex items-center gap-6 mt-8">
              <button
                id="showcase-prev"
                onClick={handlePrev}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300 cursor-pointer"
                aria-label="Previous Product"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
                {activeIndex + 1} / {PRODUCTS.length}
              </span>

              <button
                id="showcase-next"
                onClick={handleNext}
                className="p-3 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-amber-400 hover:border-amber-500/50 transition-all duration-300 cursor-pointer"
                aria-label="Next Product"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Right Column: Spec Sheet Details */}
          <div className="col-span-1 lg:col-span-7 flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  <span className="font-mono text-[10px] uppercase text-cream tracking-wider">
                    {activeProduct.tagline}
                  </span>
                </div>

                <h3 className="font-sans font-black text-3xl md:text-5xl text-white uppercase tracking-tight mb-4">
                  {activeProduct.name}
                </h3>

                <p className="text-cream/80 text-sm md:text-base font-light tracking-wide leading-relaxed mb-8">
                  {activeProduct.description}
                </p>

                {/* Tasting notes segment */}
                <div className="mb-8">
                  <h4 className="font-sans font-black text-xs uppercase text-white/50 tracking-widest mb-3">
                    Tasting & Aroma Profiles:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.flavorNotes.map((note) => (
                      <span
                        key={note}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-cream text-xs hover:border-amber-500/40 hover:text-amber-400 transition-colors duration-300"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive metrics bar chart */}
                <div className="grid grid-cols-3 gap-6 mb-10 border-y border-white/5 py-6">
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block mb-1">Calories</span>
                    <span className="text-2xl font-black text-white">{activeProduct.calories}</span>
                    <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-amber-500 transition-all duration-500"
                        style={{ width: `${Math.min((activeProduct.calories / 180) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block mb-1">Sugar Content</span>
                    <span className="text-2xl font-black text-white">{activeProduct.sugar}</span>
                    <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-amber-500 transition-all duration-500"
                        style={{ width: `${activeProduct.sugar === '0g' ? 0 : 80}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-white/40 uppercase block mb-1">Caffeine</span>
                    <span className="text-2xl font-black text-white">{activeProduct.caffeine}</span>
                    <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-amber-500 transition-all duration-500"
                        style={{ width: '41%' }} // 41mg caffeine scale
                      />
                    </div>
                  </div>
                </div>

                {/* Conversion triggers panel */}
                <div className="flex flex-wrap items-center gap-4">
                  
                  {/* Buy external link button */}
                  <a
                    id="showcase-buy-link"
                    href={activeProduct.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-[#D97706] rounded-xl font-sans text-xs font-bold uppercase tracking-widest text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
                  >
                    <Flame className="w-4 h-4 text-yellow-200" />
                    <span>Buy Now ({activeProduct.size})</span>
                  </a>

                  {/* Toggle Comparison checklist button */}
                  <button
                    id="showcase-compare-btn"
                    onClick={() => toggleComparison(activeProduct)}
                    className={`px-6 py-4 rounded-xl border font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 cursor-pointer ${
                      compareList.some((p) => p.id === activeProduct.id)
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {compareList.some((p) => p.id === activeProduct.id) ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Compare</span>
                      </>
                    ) : (
                      <>
                        <Sliders className="w-4 h-4" />
                        <span>Add to Compare</span>
                      </>
                    )}
                  </button>

                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>

      {/* 1. Comparison Modal Drawer */}
      <AnimatePresence>
        {showCompareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-4xl bg-[#120306] border border-white/10 rounded-3xl p-8 overflow-y-auto max-h-[90vh] shadow-3xl text-left"
            >
              <button
                id="close-compare-modal"
                onClick={() => setShowCompareModal(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white cursor-pointer"
                aria-label="Close Comparison"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-sans font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-2">
                Product Comparison Matrix
              </h3>
              <p className="text-white/50 text-xs font-mono tracking-widest uppercase mb-8">
                Side-By-Side Nutrition & Flavor profile Analysis
              </p>

              {compareList.length < 2 ? (
                <div className="text-center py-12 text-cream/60">
                  <p className="mb-4">You must select exactly 2 products to compare. Please exit and add another flavor!</p>
                  <button
                    onClick={() => setShowCompareModal(false)}
                    className="px-6 py-3 bg-amber-500 rounded-xl font-sans text-xs uppercase font-bold text-white tracking-widest"
                  >
                    Add More Flavors
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
                  {/* Metric column label descriptors */}
                  <div className="space-y-8 pt-24 text-white/40 font-mono text-xs uppercase font-bold tracking-widest">
                    <div className="h-10 flex items-center">Flavors Name</div>
                    <div className="h-10 flex items-center">Calories</div>
                    <div className="h-10 flex items-center">Sugar</div>
                    <div className="h-10 flex items-center">Caffeine</div>
                    <div className="h-24 flex items-start">Tasting Notes</div>
                    <div className="h-10 flex items-center">Rating</div>
                    <div className="h-12 flex items-center">Action</div>
                  </div>

                  {/* Product A Column */}
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="text-center mb-6">
                      <img
                        src={compareList[0].imageUrl}
                        alt={compareList[0].name}
                        className="w-20 h-20 mx-auto rounded-lg object-cover mb-2 border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block">
                        Flavor Option A
                      </span>
                    </div>

                    <div className="space-y-8 text-cream text-sm font-semibold">
                      <div className="h-10 flex items-center">{compareList[0].name}</div>
                      <div className="h-10 flex items-center text-amber-400">{compareList[0].calories} cal</div>
                      <div className="h-10 flex items-center">{compareList[0].sugar}</div>
                      <div className="h-10 flex items-center">{compareList[0].caffeine}</div>
                      <div className="h-24 flex flex-wrap gap-1 items-start content-start overflow-hidden">
                        {compareList[0].flavorNotes.slice(0, 4).map((n) => (
                          <span key={n} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/60">
                            {n}
                          </span>
                        ))}
                      </div>
                      <div className="h-10 flex items-center text-yellow-400">★ {compareList[0].rating}</div>
                      <div className="h-12 flex items-center">
                        <a
                          href={compareList[0].buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center py-2 bg-amber-500 rounded-lg text-xs font-bold text-white uppercase"
                        >
                          Buy A
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Product B Column */}
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="text-center mb-6">
                      <img
                        src={compareList[1].imageUrl}
                        alt={compareList[1].name}
                        className="w-20 h-20 mx-auto rounded-lg object-cover mb-2 border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block">
                        Flavor Option B
                      </span>
                    </div>

                    <div className="space-y-8 text-cream text-sm font-semibold">
                      <div className="h-10 flex items-center">{compareList[1].name}</div>
                      <div className="h-10 flex items-center text-amber-400">{compareList[1].calories} cal</div>
                      <div className="h-10 flex items-center">{compareList[1].sugar}</div>
                      <div className="h-10 flex items-center">{compareList[1].caffeine}</div>
                      <div className="h-24 flex flex-wrap gap-1 items-start content-start overflow-hidden">
                        {compareList[1].flavorNotes.slice(0, 4).map((n) => (
                          <span key={n} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-white/60">
                            {n}
                          </span>
                        ))}
                      </div>
                      <div className="h-10 flex items-center text-yellow-400">★ {compareList[1].rating}</div>
                      <div className="h-12 flex items-center">
                        <a
                          href={compareList[1].buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center py-2 bg-amber-500 rounded-lg text-xs font-bold text-white uppercase"
                        >
                          Buy B
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Flavor Finder Interactive Quiz Modal */}
      <AnimatePresence>
        {showQuiz && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-[#1C050B] border border-white/10 rounded-3xl p-8 shadow-3xl overflow-hidden"
            >
              {/* Abs backdrop flare */}
              <div className="absolute -bottom-20 -right-20 w-52 h-52 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <button
                id="close-quiz-modal"
                onClick={() => setShowQuiz(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white cursor-pointer"
                aria-label="Close Quiz"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-500 block mb-1">
                  Taste Profiler // Ver. 2.0
                </span>
                <h3 className="font-sans font-black text-2xl text-white uppercase tracking-tight">
                  Dr Pepper Matchmaker
                </h3>
                <p className="text-white/40 text-[10px] font-mono tracking-wider uppercase">
                  Discover Your Perfect 23-Flavor Match
                </p>
              </div>

              {/* Quiz steps */}
              {quizStep < QUIZ_QUESTIONS.length ? (
                <div>
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-6">
                    <div
                      className="h-full bg-amber-500 transition-all duration-300"
                      style={{ width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                    />
                  </div>

                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-2 font-bold">
                    Question {quizStep + 1} of {QUIZ_QUESTIONS.length}
                  </p>
                  
                  <h4 className="font-sans font-extrabold text-lg text-white mb-6 leading-relaxed">
                    {QUIZ_QUESTIONS[quizStep].text}
                  </h4>

                  <div className="space-y-3">
                    {QUIZ_QUESTIONS[quizStep].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuizAnswer(opt.score)}
                        className="w-full text-left p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-amber-500/10 hover:border-amber-500/40 text-cream text-xs leading-relaxed transition-all duration-300 cursor-pointer"
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Recommendation Result Panel */
                <div className="text-center py-6">
                  {quizRecommendation && (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="w-32 h-32 mx-auto rounded-full bg-black/40 border border-white/10 flex items-center justify-center p-3 mb-6 relative">
                        <img
                          src={quizRecommendation.imageUrl}
                          alt={quizRecommendation.name}
                          className="w-full h-full object-cover rounded-full border border-amber-500/30"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute -bottom-1 -right-1 p-2 bg-amber-500 rounded-full border border-black shadow-xl">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>

                      <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest block mb-2">
                        Your Perfect Match Is:
                      </span>
                      
                      <h4 className="font-sans font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-2">
                        {quizRecommendation.name}
                      </h4>
                      
                      <p className="font-sans text-xs text-amber-400 italic font-light mb-4">
                        "{quizRecommendation.tagline}"
                      </p>

                      <p className="text-white/70 text-xs leading-relaxed font-light max-w-md mx-auto mb-8">
                        Based on your profile, you align with {quizRecommendation.name}’s signature notes of{' '}
                        {quizRecommendation.flavorNotes.slice(0, 3).join(', ')}. Perfect for your tastes!
                      </p>

                      <div className="flex gap-4 max-w-sm mx-auto">
                        <button
                          onClick={resetQuiz}
                          className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-white font-sans text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                        >
                          Retake Quiz
                        </button>
                        
                        <a
                          href={quizRecommendation.buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 bg-amber-500 text-black font-sans text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-amber-400 transition-colors flex items-center justify-center space-x-1"
                        >
                          <span>Buy Match</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
