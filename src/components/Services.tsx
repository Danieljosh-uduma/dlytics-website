'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.service-header', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.from('.service-item', {
      scrollTrigger: {
        trigger: '.bento-grid',
        start: 'top 80%',
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <section id="services" ref={container} className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="service-header mb-20 text-center md:text-left max-w-3xl">
        <span className="inline-block px-4 py-2 border border-primary/40 bg-primary/10 text-primary font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-6">
          Our Core Expertise
        </span>
        <h2 className="font-geist text-5xl md:text-6xl text-white mb-6 leading-tight tracking-tighter">
          Precision Engineering for <span className="text-primary">Strategic Growth</span>
        </h2>
        <p className="font-inter text-lg text-on-surface-variant leading-relaxed font-light">
          We transform complex data into high-fidelity actionable insights through our core analytic pillars, designed exclusively for mid-market scaling.
        </p>
      </div>

      <div className="bento-grid grid grid-cols-12 gap-6">
        {/* Pillar 1: Business Data Analysis */}
        <div className="service-item col-span-12 md:col-span-8 glass-card p-10 flex flex-col justify-between group overflow-hidden relative">
          <div className="relative z-10">
            <div className="w-12 h-12 border border-primary/30 bg-primary/10 flex items-center justify-center text-primary mb-8">
              <span className="material-symbols-outlined">analytics</span>
            </div>
            <h3 className="font-geist text-3xl md:text-4xl font-bold mb-4 text-white">Business Data Analysis</h3>
            <p className="font-inter text-md text-on-surface-variant max-w-md mb-8 font-light">
              Comprehensive evaluation of organizational data to identify trends, outliers, and opportunities for operational optimization. We bridge the gap between numbers and strategy.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-sm font-mono tracking-wider text-on-surface">
                <span className="material-symbols-outlined text-primary text-sm mr-4">arrow_forward</span>
                PREDICTIVE CHURN MODELING
              </li>
              <li className="flex items-center text-sm font-mono tracking-wider text-on-surface">
                <span className="material-symbols-outlined text-primary text-sm mr-4">arrow_forward</span>
                MARKET BASKET ANALYSIS
              </li>
              <li className="flex items-center text-sm font-mono tracking-wider text-on-surface">
                <span className="material-symbols-outlined text-primary text-sm mr-4">arrow_forward</span>
                OPERATIONAL BOTTLENECK IDENTIFICATION
              </li>
            </ul>
          </div>
          <div className="mt-4 flex items-center text-primary font-mono text-xs uppercase tracking-widest font-bold group-hover:gap-4 transition-all duration-300 cursor-pointer">
            View Methodology <span className="material-symbols-outlined ml-2 text-sm">trending_flat</span>
          </div>
          <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-20 pointer-events-none mix-blend-screen transition-all duration-700">
            <div className="w-full h-full bg-gradient-to-l from-primary/40 to-transparent"></div>
          </div>
        </div>

        {/* Pillar 2: Dashboards & Reporting */}
        <div className="service-item col-span-12 md:col-span-4 glass-card p-10 flex flex-col group">
          <div className="w-12 h-12 border border-primary/30 bg-primary/10 flex items-center justify-center text-primary mb-8">
            <span className="material-symbols-outlined">dashboard</span>
          </div>
          <h3 className="font-geist text-2xl font-bold mb-4 text-white">Dashboards & Reporting</h3>
          <p className="font-inter text-sm text-on-surface-variant mb-8 font-light">
            Real-time visual intelligence platforms tailored for C-suite decision makers. Interactive, clean, and blazingly fast.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="px-3 py-1 border border-white/10 text-xs font-mono text-white/70">TABLEAU</span>
            <span className="px-3 py-1 border border-white/10 text-xs font-mono text-white/70">POWERBI</span>
            <span className="px-3 py-1 border border-white/10 text-xs font-mono text-white/70">LOOKER</span>
          </div>
          <div className="mt-auto pt-6 border-t border-white/10 flex justify-between items-center">
            <span className="font-mono text-xs tracking-widest text-primary">REAL-TIME SYNC</span>
            <span className="material-symbols-outlined text-white">sync</span>
          </div>
        </div>

        {/* Pillar 3: Data Cleaning */}
        <div className="service-item col-span-12 md:col-span-4 glass-card p-10 flex flex-col group">
          <div className="w-12 h-12 border border-primary/30 bg-primary/10 flex items-center justify-center text-primary mb-8">
            <span className="material-symbols-outlined">cleaning_services</span>
          </div>
          <h3 className="font-geist text-2xl font-bold mb-4 text-white">Data Cleaning</h3>
          <p className="font-inter text-sm text-on-surface-variant mb-8 font-light">
            Transforming fragmented, messy datasets into structured, high-integrity assets. We ensure your foundation is flawless.
          </p>
          <ul className="space-y-3 mb-8 text-xs font-mono text-on-surface-variant tracking-wider">
            <li>+ ANOMALY REMOVAL</li>
            <li>+ VALUE IMPUTATION</li>
            <li>+ DEDUPLICATION</li>
          </ul>
          <div className="mt-auto pt-6 border-t border-white/10">
            <span className="font-mono text-xs tracking-widest text-white">99.9% INTEGRITY</span>
          </div>
        </div>

        {/* Pillar 4: Sales/Profit Analysis */}
        <div className="service-item col-span-12 md:col-span-4 glass-card p-10 flex flex-col group">
          <div className="w-12 h-12 border border-primary/30 bg-primary/10 flex items-center justify-center text-primary mb-8">
            <span className="material-symbols-outlined">payments</span>
          </div>
          <h3 className="font-geist text-2xl font-bold mb-4 text-white">Profit Analysis</h3>
          <p className="font-inter text-sm text-on-surface-variant mb-8 font-light">
            Granular tracking of financial health. Identify leakages and maximize margins through deep transactional audits.
          </p>
          <ul className="space-y-3 mb-8 text-xs font-mono text-on-surface-variant tracking-wider">
            <li>+ MARGIN OPTIMIZATION</li>
            <li>+ COHORT RETENTION</li>
            <li>+ EXPENSE AUDITS</li>
          </ul>
          <div className="mt-auto pt-6 border-t border-white/10">
            <span className="font-mono text-xs tracking-widest text-white">MAXIMIZE LTV</span>
          </div>
        </div>

        {/* Pillar 5: Automation */}
        <div className="service-item col-span-12 md:col-span-4 p-10 flex flex-col group bg-primary border border-primary text-white hover:bg-primary-container transition-all duration-500 cursor-pointer">
          <div className="w-12 h-12 border border-white/30 bg-white/10 flex items-center justify-center text-white mb-8">
            <span className="material-symbols-outlined">autorenew</span>
          </div>
          <h3 className="font-geist text-2xl font-bold mb-4">Managed Data Pods</h3>
          <p className="font-inter text-sm text-white/80 mb-8 font-light">
            Continuous insight delivery through automated Python pipelines and cloud functions. Monthly subscription models for sustained support.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <span className="px-3 py-1 border border-white/20 text-xs font-mono text-white bg-white/5">AIRFLOW</span>
            <span className="px-3 py-1 border border-white/20 text-xs font-mono text-white bg-white/5">DBT CORE</span>
          </div>
          <div className="mt-auto pt-6 border-t border-white/20 flex justify-between items-center group-hover:gap-2 transition-all">
            <span className="font-mono text-xs tracking-widest font-bold">VIEW PRICING</span>
            <span className="material-symbols-outlined">trending_flat</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
