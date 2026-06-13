'use client';

import React from 'react';

const tiers = [
  {
    name: 'Basic Analysis',
    desc: 'For small businesses needing core insights.',
    price: '$1,490',
    unit: '/month',
    features: [
      '5 Analysis Domains',
      'Standard Dashboards',
      'Monthly Reports',
      'Email Support'
    ],
    cta: 'Get Started',
    featured: false
  },
  {
    name: 'Professional Plus',
    desc: 'For growing firms seeking deeper intelligence.',
    price: '$4,250',
    unit: '/month',
    features: [
      '15 Analysis Domains',
      'Interactive BI Dashboards',
      'Weekly Alerts',
      'WhatsApp Priority Support',
      'Forecasting Basics'
    ],
    cta: 'Get Started',
    featured: true
  },
  {
    name: 'Custom Enterprise',
    desc: 'For institutional-scale data engineering.',
    price: 'Custom',
    unit: '',
    features: [
      'Full 35 Domains',
      'Bespoke Automation',
      'Real-time Data Engineering',
      'Dedicated Analyst',
      'Predictive Modeling'
    ],
    cta: 'Request Consultation',
    featured: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-geist text-xs font-bold uppercase tracking-wider">
          Pricing Plans
        </span>
        <h2 className="font-geist text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
          Scalable Intelligence <br/><span className="text-primary">Options.</span>
        </h2>
        <p className="font-inter text-lg text-on-surface-variant max-w-2xl mx-auto">
          Choose the level of analytical depth that aligns with your operational scale. Transparent, predictable, and performance-driven.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {tiers.map((tier) => (
          <div 
            key={tier.name}
            className={`glass-card p-8 rounded-3xl flex flex-col transition-all duration-300 ${
              tier.featured 
                ? 'border-2 border-primary scale-105 z-10 bg-white/80 shadow-glass-lg' 
                : 'border border-outline-variant/30 hover:border-primary/30'
            }`}
          >
            {tier.featured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                Most Popular
              </div>
            )}
            <div className="mb-8">
              <h3 className="font-geist text-2xl font-bold text-on-surface mb-2">{tier.name}</h3>
              <p className="font-inter text-sm text-on-surface-variant">{tier.desc}</p>
            </div>
            <div className="mb-8">
              <span className="font-geist text-4xl font-bold text-primary">{tier.price}</span>
              {tier.unit && <span className="font-geist text-sm text-on-surface-variant ml-1">{tier.unit}</span>}
            </div>
            <ul className="space-y-4 mb-10 flex-grow">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="font-inter text-md">{feature}</span>
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 px-6 rounded-xl font-geist text-sm font-bold transition-all active:scale-95 ${
              tier.featured 
                ? 'bg-primary text-on-primary hover:bg-primary/90 shadow-lg shadow-primary/20' 
                : 'border border-primary text-primary hover:bg-primary/5'
            }`}>
              {tier.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
