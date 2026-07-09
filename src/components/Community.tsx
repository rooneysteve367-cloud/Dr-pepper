import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Instagram, Share2, Sparkles } from 'lucide-react';

interface SocialPost {
  id: string;
  user: string;
  avatar: string;
  image: string;
  likes: number;
  comments: number;
  caption: string;
}

export default function Community() {
  const posts: SocialPost[] = [
    {
      id: 'post-1',
      user: '@amber_tastes',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600',
      likes: 421,
      comments: 18,
      caption: 'Enjoying an ice-cold Dr Pepper Cream Soda on a hot summer afternoon. Velvet liquid heaven! 😍 #OneOfAKind #PepperPerks'
    },
    {
      id: 'post-2',
      user: '@austin_foodie',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&q=80&w=600',
      likes: 812,
      comments: 34,
      caption: 'The absolute best glaze for brisket and ribs is reduced Dr Pepper Original. The caramelized 23 spices take Texas BBQ to a whole new level!'
    },
    {
      id: 'post-3',
      user: '@clara_designs',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
      image: 'https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?auto=format&fit=crop&q=80&w=600',
      likes: 562,
      comments: 21,
      caption: 'Just look at the bubbles! Custom design print representing my forever favorite soda. 🥤❤️ #DrPepper #Timeless'
    },
    {
      id: 'post-4',
      user: '@chef_marcus',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
      image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=600',
      likes: 1045,
      comments: 52,
      caption: 'Tested a Double Chocolate Dr Pepper fudge cake tonight. The sponge is unbelievably airy, and the chocolate notes have incredible depth.'
    }
  ];

  return (
    <section
      id="community"
      className="relative bg-[#0A0204] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Glow spots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#611224]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500 mb-3">
              #OneOfAKind • Social Wall
            </p>
            <h2 className="font-sans font-black text-4xl md:text-5xl xl:text-6xl text-white tracking-tight leading-none uppercase">
              Join the Fan <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Community</span>
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <Instagram className="w-5 h-5 text-amber-500 animate-pulse" />
            <span className="font-mono text-xs uppercase text-white/50 tracking-widest font-bold">
              Follow Us @DrPepper
            </span>
          </div>
        </div>

        {/* Masonry-styled columns layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -6 }}
              className="rounded-3xl overflow-hidden border border-white/5 bg-[#120306] group relative flex flex-col justify-between shadow-lg transition-all duration-300"
            >
              {/* Photo area */}
              <div className="aspect-[4/5] relative bg-black/40 overflow-hidden">
                <img
                  src={post.image}
                  alt={`Fan post by ${post.user}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid stats on hover */}
                <div className="absolute inset-0 bg-[#0F0206]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  
                  {/* Top segment profile header */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={post.avatar}
                      alt={post.user}
                      className="w-8 h-8 rounded-full border border-white/25"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-sans font-extrabold text-sm text-white">
                      {post.user}
                    </span>
                  </div>

                  {/* Mid Segment Caption */}
                  <p className="text-cream text-xs leading-relaxed font-light line-clamp-4">
                    {post.caption}
                  </p>

                  {/* Bottom toolbar metrics */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-white/60">
                    <span className="flex items-center space-x-1">
                      <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                      <span>{post.likes}</span>
                    </span>

                    <span className="flex items-center space-x-1">
                      <MessageCircle className="w-4 h-4 text-amber-500" />
                      <span>{post.comments}</span>
                    </span>

                    <Instagram className="w-4 h-4 text-white/50" />
                  </div>

                </div>
              </div>

              {/* Collapsed view footer detailing user handle */}
              <div className="p-4 flex items-center justify-between border-t border-white/5 bg-black/20">
                <span className="font-sans font-extrabold text-xs text-white/80">
                  {post.user}
                </span>

                <div className="flex items-center space-x-3 text-xs text-white/30 font-mono">
                  <span className="flex items-center space-x-1">
                    <Heart className="w-3.5 h-3.5" />
                    <span>{post.likes}</span>
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Campaign banner section */}
        <div className="mt-16 text-center">
          <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-4">
            Want to see your culinary creations showcased?
          </p>
          <span className="inline-flex items-center space-x-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full font-sans text-xs font-black uppercase text-white tracking-widest hover:border-amber-500/40 transition-colors cursor-pointer">
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span>Tag #OneOfAKind on Instagram</span>
          </span>
        </div>

      </div>
    </section>
  );
}
