import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Check, Sparkles, ShoppingBag, Gift, Star, RefreshCw, Flame } from 'lucide-react';

export default function Rewards() {
  const [perksJoined, setPerksJoined] = useState(false);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const [scannerActive, setScannerActive] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const perksBenefits = [
    { icon: <ShoppingBag className="w-5 h-5 text-amber-500" />, title: 'Exclusive Merchandise', desc: 'Redeem your hard-earned points for limited-edition retro clocks, caps, and vintage shirts.' },
    { icon: <Gift className="w-5 h-5 text-amber-500" />, title: 'VIP Sweepstakes Entries', desc: 'Gain immediate access to premium college football scholarship contests and music festival tickets.' },
    { icon: <Star className="w-5 h-5 text-amber-500" />, title: 'Double Points Days', desc: 'Multiply your points on select calendar days and whenever a new seasonal flavor launches.' }
  ];

  // Rewards milestones
  const milestones = [
    { points: 150, prize: 'Retro Dr Pepper Cap' },
    { points: 300, prize: 'Cane Sugar Custom Bottle Pack' },
    { points: 500, prize: 'Historic Neon Desk Clock' }
  ];

  // Simulated scanner mechanism
  const triggerScanReceipt = () => {
    setScannerActive(true);
    setSuccessMsg(null);

    setTimeout(() => {
      setScannerActive(false);
      const pointsScanned = 150; // adds 150 points
      setLoyaltyPoints((prev) => {
        const next = prev + pointsScanned;
        if (next >= 500) {
          setSuccessMsg(`Receipt scanned! Earned +150 Points. Congratulations! You have unlocked ALL rewards milestones!`);
        } else {
          setSuccessMsg(`Receipt scanned! Earned +150 Points. You are closing in on the next reward milestone!`);
        }
        return next;
      });
    }, 1500);
  };

  const resetPoints = () => {
    setLoyaltyPoints(0);
    setSuccessMsg(null);
  };

  return (
    <section
      id="rewards"
      className="relative bg-[#0F0206] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Background visual highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-[#78350F]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Core Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Loyalty Info */}
          <div className="col-span-1 lg:col-span-6 flex flex-col justify-center">
            
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 self-start backdrop-blur-md">
              <Award className="w-4 h-4 text-amber-500" />
              <span className="font-mono text-[10px] tracking-widest text-cream uppercase">
                Pepper Perks • Loyalty Portal
              </span>
            </div>

            <h2 className="font-sans font-black text-4xl md:text-5xl text-white tracking-tight leading-none uppercase mb-6">
              Unlock Elite <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Pepper Perks</span>
            </h2>

            <p className="text-cream/80 text-base font-light tracking-wide leading-relaxed mb-8 max-w-xl">
              Become a certified member of our inner circle. The Pepper Perks loyalty program transforms every cold can of Dr Pepper into premium merch, vintage collectibles, and exclusive brand apparel. Sign up today and fuel your passion.
            </p>

            {/* Benefits Lists */}
            <div className="space-y-6 mb-10">
              {perksBenefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="font-sans font-extrabold text-sm text-white uppercase tracking-wider mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-white/60 text-xs font-light max-w-md">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Loyalty action button trigger */}
            {!perksJoined ? (
              <button
                id="join-rewards-cta"
                onClick={() => setPerksJoined(true)}
                className="self-start px-8 py-4 bg-gradient-to-r from-amber-500 to-[#D97706] rounded-xl font-sans text-xs font-bold uppercase tracking-widest text-white hover:scale-105 transition-transform duration-300 shadow-xl cursor-pointer"
              >
                Join Now • Free Enrollment
              </button>
            ) : (
              <div className="flex items-center space-x-2 text-green-500 font-mono text-xs uppercase tracking-wider font-bold">
                <Check className="w-5 h-5" />
                <span>You are successfully enrolled in Pepper Perks!</span>
              </div>
            )}

          </div>

          {/* Right Column: Gamified Receipt Scanner & point simulator */}
          <div className="col-span-1 lg:col-span-6">
            
            <div className="p-8 rounded-3xl border border-white/10 bg-[#120306] shadow-2xl relative overflow-hidden">
              
              {/* Card gloss background flare */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div>
                  <h3 className="font-sans font-black text-lg text-white uppercase tracking-tight">
                    My Perks Dashboard
                  </h3>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/40 block">
                    Account: Guest_User_1885
                  </span>
                </div>

                <div className="text-right">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-white/40 block">
                    Point Balance
                  </span>
                  <span className="font-mono text-xl font-black text-amber-500">
                    {loyaltyPoints} PTS
                  </span>
                </div>
              </div>

              {/* Progress Milestones timeline visualizer */}
              <div className="mb-8">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase text-white/50 mb-3">
                  <span>Milestone Progress</span>
                  <span>{Math.min(loyaltyPoints, 500)} / 500 PTS</span>
                </div>

                {/* Progress bar line */}
                <div className="w-full h-3 bg-white/10 rounded-full relative overflow-hidden mb-6">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-500 via-[#D97706] to-red-500"
                    animate={{ width: `${Math.min((loyaltyPoints / 500) * 100, 100)}%` }}
                    transition={{ type: 'spring', stiffness: 100 }}
                  />
                </div>

                {/* Milestones nodes */}
                <div className="grid grid-cols-3 gap-2">
                  {milestones.map((m) => {
                    const isUnlocked = loyaltyPoints >= m.points;

                    return (
                      <div
                        key={m.points}
                        className={`p-3 rounded-xl border text-center transition-all duration-300 ${
                          isUnlocked
                            ? 'bg-amber-500/10 border-amber-500/50 text-amber-400'
                            : 'bg-white/5 border-white/5 text-white/30'
                        }`}
                      >
                        <span className="font-mono text-[10px] font-black block mb-1">
                          {m.points} PTS
                        </span>
                        <span className="font-sans text-[9px] block leading-tight">
                          {m.prize}
                        </span>
                        {isUnlocked && (
                          <span className="font-mono text-[8px] uppercase tracking-wider font-bold block mt-1.5 text-green-500">
                            UNLOCKED
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Gamified simulated receipt scanner box */}
              <div className="p-5 rounded-2xl bg-black/40 border border-white/5 text-center">
                <h4 className="font-sans font-extrabold text-xs text-white uppercase tracking-wider mb-2">
                  Scan Purchase Receipt
                </h4>
                <p className="text-white/50 text-[11px] leading-relaxed font-light mb-4">
                  Test out our gamified digital catalog. Tap the button below to upload a mock retail invoice receipt and earn immediate perks points!
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={triggerScanReceipt}
                    disabled={scannerActive}
                    className="flex-1 py-3 bg-white/5 border border-white/15 rounded-xl font-mono text-xs font-bold tracking-widest uppercase text-white hover:bg-white/10 hover:border-amber-500/40 transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 text-amber-500 ${scannerActive ? 'animate-spin' : ''}`} />
                    <span>{scannerActive ? 'Reading invoice...' : 'Upload & Scan Receipt'}</span>
                  </button>

                  {loyaltyPoints > 0 && (
                    <button
                      onClick={resetPoints}
                      className="px-3 py-3 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-red-400 font-mono text-xs"
                      title="Reset Simulator"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {/* Scan Outcome */}
                <AnimatePresence>
                  {successMsg && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-light text-left rounded-xl flex items-start space-x-2"
                    >
                      <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                      <p>{successMsg}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
