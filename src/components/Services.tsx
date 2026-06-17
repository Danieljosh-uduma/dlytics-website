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
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-secondary-container text-on-secondary-container font-geist text-xs font-bold uppercase tracking-wider">
          Our Core Expertise
        </span>
        <h2 className="font-geist text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
          Precision Data Engineering for <span className="text-primary">Strategic Growth</span>
        </h2>
        <p className="font-inter text-lg text-on-surface-variant leading-relaxed">
          We transform raw complex data into high-fidelity actionable insights through our seven core analytic pillars, designed for modern enterprise performance. Our solutions are tailored to scale with your business intelligence needs.
        </p>
      </div>

      <div className="bento-grid grid grid-cols-12 gap-6">
        {/* Pillar 1: Business Data Analysis */}
        <div className="service-item col-span-12 md:col-span-8 glass-card rounded-2xl p-8 flex flex-col justify-between group overflow-hidden relative">
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
              <span className="material-symbols-outlined fill-1">analytics</span>
            </div>
            <h3 className="font-geist text-2xl md:text-3xl font-bold mb-4">Business Data Analysis</h3>
            <p className="font-inter text-md text-on-surface-variant max-w-md mb-6">
              Comprehensive evaluation of organizational data to identify trends, outliers, and opportunities for operational optimization. We bridge the gap between numbers and strategy.
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center text-sm font-inter text-on-surface">
                <span className="material-symbols-outlined text-primary text-sm mr-2">check_circle</span>
                Predictive Churn Modeling & LTV Calculation
              </li>
              <li className="flex items-center text-sm font-inter text-on-surface">
                <span className="material-symbols-outlined text-primary text-sm mr-2">check_circle</span>
                Market Basket Analysis & Cross-Selling Patterns
              </li>
              <li className="flex items-center text-sm font-inter text-on-surface">
                <span className="material-symbols-outlined text-primary text-sm mr-2">check_circle</span>
                Operational Efficiency & Bottleneck Identification
              </li>
            </ul>
          </div>
          <div className="mt-4 flex items-center text-primary font-geist text-sm font-bold group-hover:gap-2 transition-all">
            Learn about methodology <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
          </div>
          <div className="absolute right-0 bottom-0 w-[45%] h-full opacity-10 pointer-events-none grayscale group-hover:grayscale-0 transition-all duration-700">
            <img 
              className="w-full h-full object-cover rounded-tl-3xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBP2bYrxbOEBRDcziHXRk8mc5-xWjQmZ18Q6VUBZW8lX89NraZMZtBBMSV47pdyM_3Vu6wwmFst4ZSsv1IN5D0KDl1963GKeummq-M706B_QDdZKjwv8sn4xF5PrZ_J_8mA7J98z6qC8ZGzqAk4sGjgYw8dyps7vX3m6boHfsV8gJUIwRjJspVCnJsGheQZHpHIMm0fUIe8N68M2n7Vy7eZU6Z27beqaXz0vgUb7CDJa5GLtjN6QUCvJVUleTNcD2nf__1o3RmnDM"
              alt="Analytics visual"
            />
          </div>
        </div>

        {/* Pillar 2: Dashboards & Reporting */}
        <div className="service-item col-span-12 md:col-span-4 glass-card rounded-2xl p-8 flex flex-col group">
          <div className="w-12 h-12 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary mb-6">
            <span className="material-symbols-outlined">dashboard</span>
          </div>
          <h3 className="font-geist text-xl font-bold mb-4">Dashboards & Reporting</h3>
          <p className="font-inter text-sm text-on-surface-variant mb-6">
            Real-time visual intelligence platforms tailored for C-suite decision makers. Interactive, clean, and blazingly fast.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-2 py-1 bg-surface-variant text-xs rounded-md">Tableau</span>
            <span className="px-2 py-1 bg-surface-variant text-xs rounded-md">PowerBI</span>
            <span className="px-2 py-1 bg-surface-variant text-xs rounded-md">Looker</span>
            <span className="px-2 py-1 bg-surface-variant text-xs rounded-md">Custom React</span>
          </div>
          <div className="mt-auto pt-4 border-t border-outline-variant/30 flex justify-between items-center">
            <span className="font-geist text-xs text-outline">Real-time Sync</span>
            <span className="material-symbols-outlined text-primary">monitoring</span>
          </div>
        </div>

        {/* Pillar 3: Data Cleaning */}
        <div className="service-item col-span-12 md:col-span-4 glass-card rounded-2xl p-8 flex flex-col group">
          <div className="w-12 h-12 rounded-xl bg-secondary-container/20 flex items-center justify-center text-secondary mb-6">
            <span className="material-symbols-outlined">cleaning_services</span>
          </div>
          <h3 className="font-geist text-xl font-bold mb-4">Data Cleaning</h3>
          <p className="font-inter text-sm text-on-surface-variant mb-6">
            Transforming fragmented, messy datasets into structured, high-integrity assets. We ensure your foundation is flawless.
          </p>
          <ul className="space-y-2 mb-6 text-xs text-on-surface-variant">
            <li>• Outlier & Anomaly Removal</li>
            <li>• Missing Value Imputation</li>
            <li>• Deduplication & Standardization</li>
          </ul>
          <div className="mt-auto space-y-2">
            <div className="h-1 w-full bg-surface-variant rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-full animate-pulse"></div>
            </div>
            <span className="font-geist text-xs font-bold text-secondary">99.9% Accuracy Rate</span>
          </div>
        </div>

        {/* Pillar 4: Sales/Profit/Expense Analysis */}
        <div className="service-item col-span-12 md:col-span-4 glass-card rounded-2xl p-8 flex flex-col group">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
            <span className="material-symbols-outlined">payments</span>
          </div>
          <h3 className="font-geist text-xl font-bold mb-4">Sales/Profit Analysis</h3>
          <p className="font-inter text-sm text-on-surface-variant mb-6">
            Granular tracking of financial health. Identify leakages and maximize margins through deep transactional audits and forecasting.
          </p>
          <ul className="space-y-2 mb-6 text-xs text-on-surface-variant">
            <li>• Gross Margin Optimization</li>
            <li>• Cohort Retention Tracking</li>
            <li>• Expense Anomaly Detection</li>
          </ul>
          <div className="mt-auto flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-primary-container border-2 border-white flex items-center justify-center text-[10px] font-bold text-primary">Q1</div>
            <div className="w-8 h-8 rounded-full bg-secondary-container border-2 border-white flex items-center justify-center text-[10px] font-bold text-secondary">Q2</div>
            <div className="w-8 h-8 rounded-full bg-tertiary-container border-2 border-white flex items-center justify-center text-[10px] font-bold text-tertiary">Q3</div>
          </div>
        </div>

        {/* Pillar 5: Automation & Monthly Packs */}
        <div className="service-item col-span-12 md:col-span-4 glass-card rounded-2xl p-8 flex flex-col group bg-primary text-on-primary">
          <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-6">
            <span className="material-symbols-outlined">autorenew</span>
          </div>
          <h3 className="font-geist text-xl font-bold mb-4">Automation & Monthly Packs</h3>
          <p className="font-inter text-sm text-white/80 mb-6">
            Continuous insight delivery through automated Python pipelines and cloud functions. Monthly subscription models for sustained analytical support.
          </p>
          <div className="flex flex-wrap gap-2 mb-8 text-xs text-white/90">
            <span className="px-2 py-1 bg-white/10 rounded-full border border-white/20">Cron Jobs</span>
            <span className="px-2 py-1 bg-white/10 rounded-full border border-white/20">Airflow</span>
            <span className="px-2 py-1 bg-white/10 rounded-full border border-white/20">ETL</span>
          </div>
          <button className="mt-auto w-full py-3 bg-white text-primary font-geist text-sm font-bold rounded-xl hover:bg-white/90 transition-colors">
            View Pricing
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
