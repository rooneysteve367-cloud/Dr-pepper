/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import WhyDrPepper from './components/WhyDrPepper';
import ProductShowcase from './components/ProductShowcase';
import FlavorWheel from './components/FlavorWheel';
import Recipes from './components/Recipes';
import StoreLocator from './components/StoreLocator';
import Rewards from './components/Rewards';
import Community from './components/Community';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [audioActive, setAudioActive] = useState(false);
  
  // Refs for Web Audio procedural carbonation synthesizer
  const audioCtxRef = useRef<AudioContext | null>(null);
  const fizzSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  // Synchronous page scroll utility
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Web Audio procedural carbonation synthesizer
  useEffect(() => {
    if (!audioActive) {
      // Mute/Stop audio graph
      if (fizzSourceRef.current) {
        try {
          fizzSourceRef.current.stop();
        } catch (e) {}
        fizzSourceRef.current = null;
      }
      return;
    }

    // Initialize AudioContext on first toggle to bypass browser block rules
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const audioCtx = audioCtxRef.current;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Create an audio buffer of white noise representing carbonation fizz hiss
    const sampleRate = audioCtx.sampleRate;
    const bufferSize = sampleRate * 3; // 3 seconds loop buffer
    const buffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
    const channelData = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      channelData[i] = Math.random() * 2 - 1; // standard white noise values
    }

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    // Highpass filter to strip bass rumble and make it sharp
    const highpass = audioCtx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(6500, audioCtx.currentTime);

    // Bandpass filter to model effervescence bubbles
    const bandpass = audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(8000, audioCtx.currentTime);
    bandpass.Q.setValueAtTime(4, audioCtx.currentTime);

    // Gain node for an ultra-subtle ambient texture
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0.012, audioCtx.currentTime);

    // Connect audio node graph
    source.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    source.start(0);

    fizzSourceRef.current = source;
    filterNodeRef.current = bandpass;

    // Subtle carbonation fizz LFO modulation effect
    let frameId: number;
    const modulate = () => {
      if (filterNodeRef.current && audioCtxRef.current) {
        const time = audioCtxRef.current.currentTime;
        // Randomly modulate bandpass frequency slightly to mimic organic bubbles bursting
        const freqMod = 8000 + Math.sin(time * 8) * 450 + (Math.random() - 0.5) * 300;
        filterNodeRef.current.frequency.setValueAtTime(freqMod, time);
      }
      frameId = requestAnimationFrame(modulate);
    };
    modulate();

    return () => {
      cancelAnimationFrame(frameId);
      if (source) {
        try {
          source.stop();
        } catch (e) {}
      }
    };
  }, [audioActive]);

  // Handle Loading screen completion
  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="bg-[#0C0204] text-cream min-h-screen selection:bg-amber-500 selection:text-black">
      
      {isLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <div id="application-content-wrapper" className="relative flex flex-col min-h-screen">
          
          {/* Custom Trailing Cursor */}
          <CustomCursor />

          {/* Stick navigation header */}
          <Navbar onAudioToggle={setAudioActive} audioActive={audioActive} />

          {/* Sub-sections of the homepage experience */}
          <main className="flex-grow">
            
            {/* 1. Cinematic Hero */}
            <Hero
              onDiscoverClick={() => handleScrollTo('story')}
              onBuyClick={() => handleScrollTo('showcase')}
            />

            {/* 2. Interactive Timeline */}
            <BrandStory />

            {/* 3. Value Props Grid */}
            <WhyDrPepper />

            {/* 4. Product Showcase & comparison tool */}
            <ProductShowcase />

            {/* 5. SVG Flavor Wheel */}
            <FlavorWheel />

            {/* 6. Culinary Recipes Directory */}
            <Recipes />

            {/* 7. Find a Store locator */}
            <StoreLocator />

            {/* 8. Perks loyalty simulator */}
            <Rewards />

            {/* 9. Fan UGC social wall */}
            <Community />

            {/* 10. Reviews slider */}
            <Testimonials />

            {/* 11. Searchable FAQs Accordion */}
            <FAQ />

            {/* 12. Confetti Newsletter signup */}
            <Newsletter />

          </main>

          {/* Multi-column Footer */}
          <Footer />

        </div>
      )}

    </div>
  );
}
