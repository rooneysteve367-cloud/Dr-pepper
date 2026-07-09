import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Flame, Sparkles, ChevronDown } from 'lucide-react';
import heroImage from '../assets/images/dr_pepper_hero_render_1783599474826.jpg';

interface HeroProps {
  onDiscoverClick: () => void;
  onBuyClick: () => void;
}

export default function Hero({ onDiscoverClick, onBuyClick }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class for fizz bubbles
    class Bubble {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      wobbleSpeed: number;
      wobbleRange: number;
      angle: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 100;
        this.radius = Math.random() * 4 + 1.5;
        this.speedY = -(Math.random() * 2 + 0.8);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.wobbleSpeed = Math.random() * 0.05 + 0.01;
        this.wobbleRange = Math.random() * 1.5;
        this.angle = Math.random() * Math.PI * 2;
      }

      update(mx: number, my: number) {
        this.y += this.speedY;
        this.angle += this.wobbleSpeed;
        this.x += this.speedX + Math.sin(this.angle) * this.wobbleRange * 0.2;

        // Interactive behavior: push bubbles away slightly from mouse
        const dx = this.x - mx;
        const dy = this.y - my;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 120) {
          const force = (120 - distance) / 120;
          this.x += (dx / distance) * force * 4;
          this.y += (dy / distance) * force * 2;
        }

        // Reset if bubble floats off top or gets fully transparent
        if (this.y < -10) {
          this.y = height + 10;
          this.x = Math.random() * width;
          this.opacity = Math.random() * 0.5 + 0.2;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = `rgba(255, 233, 213, ${this.opacity})`;
        c.shadowColor = 'rgba(217, 119, 6, 0.3)';
        c.shadowBlur = 4;
        c.fill();
        c.shadowBlur = 0; // reset
      }
    }

    const bubbles: Bubble[] = [];
    const bubbleCount = Math.floor((width * height) / 12000); // responsive count
    for (let i = 0; i < Math.min(bubbleCount, 90); i++) {
      bubbles.push(new Bubble());
    }

    let localMouseX = -1000;
    let localMouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      localMouseX = e.clientX;
      localMouseY = e.clientY;
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Animation Loop
    const renderLoop = () => {
      ctx.clearRect(0, 0, width, height);

      // Render custom bubbles
      bubbles.forEach((bubble) => {
        bubble.update(localMouseX, localMouseY);
        bubble.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-[#1A0000] overflow-hidden pt-20"
    >
      {/* Carbonation Canvas Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10 opacity-70"
      />

      {/* Extreme luxury gradients and glow spots from Immersive UI theme */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,#711F25_0%,#2D0A0E_50%,#1A0000_100%)] opacity-80 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#D4AF37] rounded-full blur-[160px] opacity-10 pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left column text details */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-center text-center lg:text-left pt-6 lg:pt-0">
          
          {/* Animated establishment pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="self-center lg:self-start flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
            <span className="font-mono text-[10px] tracking-widest text-cream uppercase">
              The Original 23 Secret Recipe
            </span>
          </motion.div>

          {/* Epic editorial giant display headline */}
          <h1 className="font-sans font-black text-5xl md:text-7xl xl:text-8xl text-white tracking-tight leading-[0.9] uppercase mb-6">
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              One of
            </motion.span>
            <motion.span
              className="block text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-500 via-[#D97706] to-red-500"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              a Kind.
            </motion.span>
          </h1>

          {/* Supporting high-conversion persuasive subhead */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-cream/80 text-base md:text-xl font-light tracking-wide max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0"
          >
            Since 1885, Dr Pepper has combined a secret recipe of{' '}
            <strong className="text-amber-400 font-medium">23 distinct, authentic flavors</strong>{' '}
            to spark a taste sensation that is impossible to mimic. Uncompromising. Refreshing. Perfect.
          </motion.p>

          {/* Double action conversion CTA triggers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8"
          >
            <button
              id="hero-buy-cta"
              onClick={onBuyClick}
              className="w-full sm:w-auto flex items-center justify-center space-x-2.5 px-8 py-4 bg-gradient-to-r from-amber-500 via-[#D97706] to-amber-600 rounded-xl font-sans text-sm font-bold uppercase tracking-wider text-white shadow-[0_8px_30px_rgba(217,119,6,0.4)] hover:shadow-[0_8px_35px_rgba(217,119,6,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer group"
            >
              <Flame className="w-4 h-4 text-yellow-200" />
              <span>Taste the Original</span>
            </button>

            <button
              id="hero-discover-cta"
              onClick={onDiscoverClick}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-sans text-sm font-bold uppercase tracking-wider text-white hover:bg-white/10 hover:border-amber-500/50 transition-all duration-300 cursor-pointer group"
            >
              <span>Explore History</span>
              <ArrowRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
          </motion.div>

          {/* Key Stat Badges Counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 max-w-md mx-auto lg:mx-0 font-mono text-center lg:text-left"
          >
            <div>
              <div className="text-xl md:text-2xl font-black text-amber-500">1885</div>
              <div className="text-[9px] uppercase tracking-widest text-white/50">ESTABLISHED</div>
            </div>
            <div className="border-x border-white/10 px-4">
              <div className="text-xl md:text-2xl font-black text-amber-500">23</div>
              <div className="text-[9px] uppercase tracking-widest text-white/50">SECRET SPICES</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black text-amber-500">140+</div>
              <div className="text-[9px] uppercase tracking-widest text-white/50">YEARS STRONG</div>
            </div>
          </motion.div>

        </div>

        {/* Right column: floating 3D Product Can render with water splashes */}
        <div className="col-span-1 lg:col-span-5 flex items-center justify-center relative">
          
          {/* Glowing backlighting bubble */}
          <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-[#611224] to-amber-600 opacity-40 blur-[75px] -z-10 animate-pulse" />

          {/* Frame Container with scroll parallax or mouse float effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: -5 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[340px] md:max-w-[400px] aspect-[3/4] rounded-[40px] overflow-hidden border border-white/10 bg-[#0F0206] shadow-[0_20px_50px_rgba(0,0,0,0.8)] group"
          >
            {/* The generated high-end image */}
            <img
              src={heroImage}
              alt="Crisp iced Dr Pepper Can immersed in dramatic liquid red soda splash"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Glowing active outline */}
            <div className="absolute inset-0 border border-white/20 rounded-[40px] group-hover:border-amber-500/50 transition-colors duration-500 pointer-events-none" />

            {/* Custom SVG gloss shine glare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />

            {/* Interactive watermark */}
            <div className="absolute bottom-6 left-6 font-mono text-[9px] text-white/30 uppercase tracking-widest">
              Digital Render // Ver. 1.885
            </div>
          </motion.div>

          {/* Abstract floating bubbles decor around image card */}
          <div className="absolute -top-6 -left-6 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md animate-bounce" style={{ animationDuration: '4s' }}>
            <span className="text-amber-500 font-serif text-lg font-black italic">23</span>
          </div>
          <div className="absolute bottom-12 -right-6 w-16 h-16 rounded-full bg-gradient-to-tr from-[#611224] to-[#3B0712] border border-white/20 shadow-2xl flex items-center justify-center animate-bounce" style={{ animationDuration: '6s', animationDelay: '1s' }}>
            <div className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
          </div>

        </div>

      </div>

      {/* Persistent Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-20 group" onClick={onDiscoverClick}>
        <span className="font-mono text-[9px] tracking-widest text-white/40 uppercase mb-2 group-hover:text-amber-400 transition-colors">
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4 text-white/50 group-hover:text-amber-400 transition-colors" />
        </motion.div>
      </div>

    </section>
  );
}
