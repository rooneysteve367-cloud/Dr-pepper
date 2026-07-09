import React from 'react';
import { ArrowUp, Instagram, Twitter, Youtube, Facebook, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer
      id="brand-footer"
      className="bg-[#0C0204] border-t border-white/5 py-16 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-20">
        
        {/* Top Branding Panel */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-12 mb-12">
          
          <div className="text-center md:text-left">
            <h3 className="font-sans font-black text-2xl text-white tracking-tight leading-none uppercase">
              Dr<span className="text-amber-500 font-serif italic ml-0.5">Pepper</span>
            </h3>
            <span className="font-mono text-[9px] text-amber-500/80 tracking-widest leading-none mt-1 font-bold uppercase block">
              Establishment Waco Texas • 1885
            </span>
          </div>

          {/* Social icons toolbar */}
          <div className="flex items-center space-x-4">
            <a
              href="https://instagram.com/drpepper"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-colors"
              aria-label="Follow us on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com/drpepper"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-colors"
              aria-label="Follow us on Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com/drpepper"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-colors"
              aria-label="Subscribe on YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com/drpepper"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-colors"
              aria-label="Like us on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Dynamic Directory Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 text-left">
          
          {/* Col 1 */}
          <div>
            <h4 className="font-sans font-black text-xs text-white uppercase tracking-widest mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-white/50 text-xs">
              <li>
                <button onClick={() => scrollToSection('story')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  Our Legacy Story
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('why')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  The 23 Ingredients
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('showcase')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  Flavor Showcase
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('recipes')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  Culinary Recipes
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-sans font-black text-xs text-white uppercase tracking-widest mb-4">
              Connect
            </h4>
            <ul className="space-y-2 text-white/50 text-xs">
              <li>
                <button onClick={() => scrollToSection('locator')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  Store Locator
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('rewards')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  Pepper Perks Loyalty
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('community')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  Fan Community Wall
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('faq')} className="hover:text-amber-400 transition-colors cursor-pointer focus:outline-none">
                  FAQS Accordion
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-sans font-black text-xs text-white uppercase tracking-widest mb-4">
              External Portals
            </h4>
            <ul className="space-y-2 text-white/50 text-xs">
              <li>
                <a href="https://www.drpepperstore.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>Official Merch Store</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </a>
              </li>
              <li>
                <a href="https://www.keurigdrpepper.com/en/careers" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>Careers</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </a>
              </li>
              <li>
                <a href="https://www.keurigdrpepper.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
                  <span>Keurig Dr Pepper Parent</span>
                  <ArrowUpRight className="w-3 h-3 text-white/30" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-sans font-black text-xs text-white uppercase tracking-widest mb-4">
              Contact Us
            </h4>
            <p className="text-white/50 text-xs leading-relaxed font-light">
              Keurig Dr Pepper Inc.<br />
              Waco Headquarters Archive<br />
              Toll-Free: 1 (800) 696-5891<br />
              Email: support@drpepper.com
            </p>
          </div>

        </div>

        {/* Bottom copyright and legal disclosure panels */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[9px] text-white/30 uppercase tracking-widest">
          
          <div>
            © {new Date().getFullYear()} KEURIG DR PEPPER INC. ALL RIGHTS RESERVED.
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="https://www.keurigdrpepper.com/en/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="https://www.keurigdrpepper.com/en/terms-of-use" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              Terms & Conditions
            </a>
            <span>•</span>
            <a href="https://www.keurigdrpepper.com/en/california-privacy-rights" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              California Privacy Rights
            </a>
          </div>

          {/* Back to top scroll button */}
          <button
            id="back-to-top-btn"
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-300 flex items-center justify-center cursor-pointer shadow-lg"
            title="Scroll Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

      </div>
    </footer>
  );
}
