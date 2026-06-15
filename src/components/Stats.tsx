'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Stats = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.fromTo('.stat-card', 
      { opacity: 0, y: 30 },
      {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 85%',
        },
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      }
    );
  }, { scope: container });

  return (
    <section ref={container} className="pb-16 pt-4 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card glass-card p-8 rounded-2xl flex flex-col items-center md:items-start">
          <span className="material-symbols-outlined text-4xl text-primary mb-4">hub</span>
          <div className="font-geist text-5xl font-bold text-on-surface">35</div>
          <div className="font-geist text-sm font-medium text-on-surface-variant">Analysis Domains</div>
          <p className="font-inter text-sm text-outline mt-2 text-center md:text-left">Full spectrum coverage across every operational facet.</p>
        </div>
        <div className="stat-card glass-card p-8 rounded-2xl flex flex-col items-center md:items-start">
          <span className="material-symbols-outlined text-4xl text-tertiary mb-4">query_stats</span>
          <div className="font-geist text-5xl font-bold text-on-surface">794</div>
          <div className="font-geist text-sm font-medium text-on-surface-variant">Specialized Analysis Types</div>
          <p className="font-inter text-sm text-outline mt-2 text-center md:text-left">Granular data processing for precise decision making.</p>
        </div>
        <div className="stat-card glass-card p-8 rounded-2xl flex flex-col items-center md:items-start">
          <span className="material-symbols-outlined text-4xl text-secondary mb-4">domain</span>
          <div className="font-geist text-5xl font-bold text-on-surface">50+</div>
          <div className="font-geist text-sm font-medium text-on-surface-variant">Industry & Service Sectors</div>
          <p className="font-inter text-sm text-outline mt-2 text-center md:text-left">Adapted intelligence for diverse global markets.</p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
