'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Hero = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.hero-badge', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' })
      .from('.hero-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' }, '-=0.5')
      .from('.hero-desc', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.hero-btns', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.hero-image', { opacity: 0, scale: 0.95, duration: 1.2, ease: 'power3.out' }, '-=0.8');
  }, { scope: container });

  return (
    <header ref={container} className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-tertiary/10 rounded-full blur-[120px]"></div>
      </div>
      <div className="relative z-10 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <span className="hero-badge inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-geist text-xs font-bold uppercase tracking-widest">
              New Perspective on Data
            </span>
            <h1 className="hero-title font-geist text-5xl md:text-6xl font-bold leading-[1.1] text-on-surface">
              Transforming Business Data into <span className="text-primary">Profitability</span> and Expansion
            </h1>
            <p className="hero-desc font-inter text-lg text-on-surface-variant max-w-xl">
              Unleash the full potential of your operational intelligence with precision-engineered analysis and domain-specific expertise.
            </p>
            <div className="hero-btns flex flex-wrap gap-4 pt-4">
              <button className="bg-primary text-on-primary font-geist text-sm font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-primary/20 transition-all duration-300">
                Get Started
              </button>
              <button className="border border-outline-variant bg-white/50 backdrop-blur-sm text-on-surface font-geist text-sm font-bold px-8 py-4 rounded-xl hover:bg-white transition-all duration-300">
                View Case Studies
              </button>
            </div>
          </div>
          <div className="hero-image relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-tertiary/20 rounded-3xl blur-2xl transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-3xl shadow-2xl border border-white/20 overflow-hidden aspect-[4/3] bg-surface-container">
              <img 
                alt="Data visualization dashboard" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJMzBvd6fjkO9U64pddRAsplc6puwj64MQ8kuHNEBQIXvOlPIFPGQ1YDpTEU7_aPKFp7VDHD6btieNnDkBW13dHFv9gqBsAUuaUIF_JCIaKHfq7ZPoCCjihVqorx5l8hUr0R8Mv5ov9U-PG_DLjjOeC865H4nVR0xMGZSMzmJ_0HKb8VAP09HIzb2Ulm-4sBbYgaMm44TVWLnbE9w-TZ5658XAaw1Uv-cZ6J_iqIqrJQnEnc7YVA2MSHPOR7SKnH26XNdc3_JO8YY"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
