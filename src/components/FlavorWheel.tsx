import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FLAVOR_NODES } from '../data';
import { Sparkles, Award, Star, Activity } from 'lucide-react';
import ingredientsImage from '../assets/images/dr_pepper_ingredients_1783599493605.jpg';

export default function FlavorWheel() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(1); // default cherry selected

  const activeNode = FLAVOR_NODES[hoveredIdx !== null ? hoveredIdx : selectedIdx];

  return (
    <section
      id="flavor-wheel"
      className="relative bg-[#0A0204] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Visual gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
            Interactive Tasting Room • Sensory Exploration
          </p>
          <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-tight uppercase">
            The 23 Flavor <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Interactive Wheel</span>
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-6" />
          <p className="text-cream/70 text-base font-light tracking-wide mt-6 leading-relaxed">
            Hover over or click the segment sectors of our custom-engineered flavor wheel to unlock the secret chemistry that makes Dr Pepper a timeless american legend.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: SVG Vector Wheel */}
          <div className="col-span-1 lg:col-span-6 flex items-center justify-center relative">
            
            <div className="relative w-full max-w-[360px] md:max-w-[420px] aspect-square flex items-center justify-center">
              
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none animate-spin" style={{ animationDuration: '60s' }} />
              <div className="absolute inset-4 rounded-full border border-dashed border-amber-500/10 pointer-events-none" />

              {/* Core SVG Interactive wheel */}
              <svg className="w-full h-full rotate-45 transform" viewBox="0 0 200 200">
                <defs>
                  <radialGradient id="wheel-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#611224" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient central glow */}
                <circle cx="100" cy="100" r="40" fill="url(#wheel-glow)" />

                {/* Segments (8 Core Nodes) */}
                {FLAVOR_NODES.map((node, idx) => {
                  const numSegments = FLAVOR_NODES.length;
                  const angle = 360 / numSegments;
                  const startAngle = idx * angle;
                  const endAngle = (idx + 1) * angle;

                  // Convert polar to cartesian coordinates for SVG path arcs
                  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
                    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
                    return {
                      x: centerX + radius * Math.cos(angleInRadians),
                      y: centerY + radius * Math.sin(angleInRadians)
                    };
                  };

                  const describeArc = (x: number, y: number, radius: number, innerRadius: number, startAngle: number, endAngle: number) => {
                    const start = polarToCartesian(x, y, radius, endAngle);
                    const end = polarToCartesian(x, y, radius, startAngle);
                    const startInner = polarToCartesian(x, y, innerRadius, endAngle);
                    const endInner = polarToCartesian(x, y, innerRadius, startAngle);

                    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

                    return [
                      'M', start.x, start.y,
                      'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
                      'L', endInner.x, endInner.y,
                      'A', innerRadius, innerRadius, 0, largeArcFlag, 1, startInner.x, startInner.y,
                      'Z'
                    ].join(' ');
                  };

                  const outerRad = 90;
                  const innerRad = 45;
                  const isHoveredOrActive = hoveredIdx === idx || selectedIdx === idx;
                  
                  return (
                    <g
                      key={node.name}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => setSelectedIdx(idx)}
                      className="cursor-pointer group focus:outline-none"
                    >
                      <motion.path
                        d={describeArc(100, 100, isHoveredOrActive ? outerRad + 3 : outerRad, innerRad, startAngle + 1, endAngle - 1)}
                        fill={node.color}
                        opacity={isHoveredOrActive ? 0.95 : 0.6}
                        stroke="#0F0206"
                        strokeWidth="2"
                        animate={{
                          scale: isHoveredOrActive ? 1.03 : 1
                        }}
                        transition={{ duration: 0.2 }}
                      />
                    </g>
                  );
                })}

                {/* Central Core Emblem */}
                <circle
                  cx="100"
                  cy="100"
                  r="35"
                  fill="#0F0206"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Static Emblem logo in center (unrotated) */}
              <div className="absolute w-14 h-14 bg-gradient-to-tr from-amber-500 to-red-600 rounded-full flex flex-col items-center justify-center shadow-xl border border-white/20 pointer-events-none select-none">
                <span className="font-sans font-black text-base text-white">23</span>
                <span className="font-mono text-[6px] text-white/80 uppercase tracking-widest font-black">SECRET</span>
              </div>

            </div>

          </div>

          {/* Right Column: Spec Info Panel using generated Flat-Lay Background */}
          <div className="col-span-1 lg:col-span-6">
            
            <motion.div
              id="flavor-notes-card"
              key={activeNode.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/3] flex flex-col justify-end p-8 shadow-2xl group"
            >
              {/* Generated ingredients flat-lay picture background with deep blur overlays */}
              <img
                src={ingredientsImage}
                alt="Beautiful raw Dr Pepper spices backdrop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 -z-20"
                referrerPolicy="no-referrer"
              />
              {/* Luxurious Glass overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0204] via-[#0A0204]/80 to-black/35 -z-10" />

              {/* Info panel */}
              <div className="relative z-10">
                <span className="font-mono text-[9px] uppercase tracking-widest text-amber-400 block mb-2 font-bold flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Aromatic Node // Secret Element</span>
                </span>

                <h3 className="font-sans font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-3">
                  {activeNode.name}
                </h3>

                <p className="text-cream/90 text-xs md:text-sm leading-relaxed font-light mb-6 max-w-md">
                  {activeNode.description}
                </p>

                {/* Intensity Indicator */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase text-white/50 mb-2">
                    <span className="flex items-center space-x-1">
                      <Activity className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                      <span>Flavor Intensity</span>
                    </span>
                    <span className="font-bold text-amber-400">{activeNode.intensity} / 10</span>
                  </div>

                  {/* Level gauge */}
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-amber-500 to-red-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${activeNode.intensity * 10}%` }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>
              </div>

            </motion.div>

            {/* Instruction footnote below panel */}
            <p className="mt-4 font-mono text-[9px] text-white/30 uppercase tracking-widest text-center lg:text-left">
              * The remaining 15 flavors are locked within the Keurig Dr Pepper secure Vault.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
