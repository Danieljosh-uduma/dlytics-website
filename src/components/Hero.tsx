'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to('.hero-gradient', { opacity: 0.3, duration: 3, ease: 'power2.inOut'})
      .to('.reveal-text', { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power4.out', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }, '-=2.5');
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 border-b border-white/5">
      <div className="absolute inset-0 z-0 bg-background">
        <div className="hero-gradient absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-primary/40 rounded-full blur-[150px] opacity-0 pointer-events-none"></div>
        {/* Animated grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00619420_1px,transparent_1px),linear-gradient(to_bottom,#00619420_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>
      </div>
      
      <div className="relative z-10 px-6 max-w-7xl mx-auto w-full text-center flex flex-col items-center">
        <div className="overflow-hidden mb-6">
          <span className="reveal-text inline-block px-4 py-2 border border-primary/40 bg-primary/10 text-primary font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] translate-y-full opacity-0" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}>
            Data Intelligence For SMEs
          </span>
        </div>
        
        <h1 className="font-geist text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.85] mb-10 text-on-surface">
          <div className="overflow-hidden pb-2"><div className="reveal-text translate-y-full opacity-0" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}>GROWTH</div></div>
          <div className="overflow-hidden pb-4"><div className="reveal-text translate-y-full opacity-0 text-outline" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}>ENGINEERED</div></div>
        </h1>
        
        <div className="overflow-hidden max-w-3xl mx-auto mb-16">
          <p className="reveal-text font-inter text-lg md:text-2xl text-on-surface-variant font-light translate-y-full opacity-0" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}>
            We transform raw operational data into precision insights, giving SMEs and mid-market businesses the certainty to make massive decisions.
          </p>
        </div>

        <div className="overflow-hidden">
          <div className="reveal-text flex flex-col sm:flex-row gap-6 justify-center translate-y-full opacity-0" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' }}>
            <button className="btn-primary">
              Unlock Insights
            </button>
            <button className="btn-ghost">
              Explore Platform
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
