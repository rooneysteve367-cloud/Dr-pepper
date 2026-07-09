import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Check, AlertCircle, Sparkles, Send } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Self-contained high performance Confetti simulator
  useEffect(() => {
    if (!isSubmitted || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle setup
    class ConfettiParticle {
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;

      constructor() {
        this.x = width / 2;
        this.y = height + 20;
        this.size = Math.random() * 8 + 4;
        
        const colors = ['#D97706', '#F59E0B', '#FBBF24', '#EF4444', '#DC2626', '#FFFBEB', '#611224'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        this.speedX = (Math.random() - 0.5) * 15;
        this.speedY = -(Math.random() * 15 + 10);
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += 0.4; // gravity
        this.speedX *= 0.98; // drag
        this.rotation += this.rotationSpeed;
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.translate(this.x, this.y);
        c.rotate((this.rotation * Math.PI) / 180);
        c.fillStyle = this.color;
        c.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        c.restore();
      }
    }

    const particles: ConfettiParticle[] = [];
    for (let i = 0; i < 150; i++) {
      particles.push(new ConfettiParticle());
    }

    const runConfetti = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.update();
        p.draw(ctx);

        // Delete if off screen bounds
        if (p.y > height + 50) {
          particles.splice(idx, 1);
        }
      });

      if (particles.length > 0) {
        animationId = requestAnimationFrame(runConfetti);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    runConfetti();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isSubmitted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorText('Please enter your email address to register.');
      return;
    }

    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorText('Please provide a valid email format (e.g. name@example.com).');
      return;
    }

    setIsLoading(true);

    // Mock network register delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section
      id="newsletter"
      className="relative bg-[#0F0206] py-24 lg:py-32 overflow-hidden border-t border-white/5"
    >
      {/* Confetti full-screen canvas */}
      {isSubmitted && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-50"
        />
      )}

      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-[#611224]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-20">
        
        <div className="p-8 md:p-16 rounded-[40px] border border-white/10 bg-[#120306]/95 backdrop-blur-md shadow-3xl text-center relative overflow-hidden">
          
          <div className="absolute top-10 right-10 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />

          {/* Icon header */}
          <div className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
            <Mail className="w-6 h-6 text-white animate-pulse" />
          </div>

          <h2 className="font-sans font-black text-3xl md:text-5xl text-white uppercase tracking-tight mb-4 max-w-2xl mx-auto">
            Stay Sealed in the <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-[#D97706] italic">Flavor Circle</span>
          </h2>

          <p className="text-cream/80 text-sm md:text-base font-light tracking-wide leading-relaxed max-w-xl mx-auto mb-10">
            Sign up for the official Dr Pepper Bulletin. Receive early news on limited-edition flavor drops, exclusive merchandise partnerships, and VIP Pepper Perks giveaways.
          </p>

          {/* Benefits checklist */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-xs font-mono uppercase tracking-wider text-white/50">
            <span className="flex items-center space-x-1.5">
              <Check className="w-4 h-4 text-amber-500" />
              <span>Early Flavor Drops</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Check className="w-4 h-4 text-amber-500" />
              <span>VIP Perks Promos</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Check className="w-4 h-4 text-amber-500" />
              <span>Secret Recipe Lore</span>
            </span>
          </div>

          {/* Dynamic state layouts */}
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-4"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-grow bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-xs placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
                    disabled={isLoading}
                    aria-label="Email Address"
                  />

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-8 py-4 bg-gradient-to-r from-amber-500 to-[#D97706] text-black font-sans text-xs font-black uppercase tracking-widest rounded-xl hover:bg-amber-400 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>{isLoading ? 'Joining...' : 'Subscribe'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

                {errorText && (
                  <div className="flex items-center justify-center space-x-1.5 text-red-400 font-mono text-[11px] uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errorText}</span>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="success-view"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl max-w-md mx-auto"
              >
                <Sparkles className="w-8 h-8 text-amber-500 mx-auto mb-3 animate-spin" />
                <h4 className="font-sans font-black text-lg text-white uppercase tracking-tight mb-2">
                  Welcome to the Inner Circle!
                </h4>
                <p className="text-cream/80 text-xs leading-relaxed font-light">
                  A verification email has been dispatched to{' '}
                  <strong className="text-amber-400 font-semibold">{email}</strong>. Stay tuned for spectacular flavor releases.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Secure disclosure footnote */}
          <p className="mt-8 font-mono text-[9px] text-white/20 uppercase tracking-widest max-w-sm mx-auto">
            Your email is completely secured. Zero spam. Opt-out anytime with a single click.
          </p>

        </div>

      </div>
    </section>
  );
}
