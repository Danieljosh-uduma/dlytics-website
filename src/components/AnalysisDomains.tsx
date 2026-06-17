'use client';

import React, { useState } from 'react';

const domains = [
  {
    title: 'Algorithmic Finance',
    category: 'Finance',
    desc: 'High-frequency trend detection and predictive modeling for global equity markets and decentralized liquidity pools.',
    status: 'Active Tracking',
    features: ['Real-time Risk Assessment', 'Quantitative Backtesting', 'Alpha Generation Models']
  },
  {
    title: 'Infrastructure Scaling',
    category: 'Tech',
    desc: 'Analysis of cloud-native architectures to optimize latency and minimize operational overhead across multi-region deployments.',
    status: 'Ready to Deploy',
    features: ['Resource Utilization Tracking', 'Cost Leakage Audits', 'Load Predictive Analytics']
  },
  {
    title: 'Smart Supply Chain',
    category: 'Operations',
    desc: 'Leveraging IoT telemetry to predict logistics bottlenecks before they impact your bottom line. Precision in movement.',
    status: 'Optimized',
    features: ['Predictive Maintenance Alerts', 'Fleet Route Optimization', 'Inventory Forecasting']
  },
  {
    title: 'Genomic Data Ethics',
    category: 'Niche',
    desc: 'Niche analysis of privacy-preserving biological data sets for next-gen healthcare research and compliance protocols.',
    status: 'Highly Specialized',
    features: ['HIPAA/GDPR Compliance Scans', 'Encrypted Pattern Recognition', 'Anomaly Detection']
  },
  {
    title: 'Consumer Sentiment',
    category: 'Finance',
    desc: 'Deep-dive linguistic analysis across social platforms to quantify market shifts in real-time. Uncover the "why" behind the numbers.',
    status: 'Real-time NLP',
    features: ['Brand Polarity Scoring', 'Trend Micro-burst Detection', 'Competitive Benchmarking']
  }
];

const categories = ['All Domains', 'Finance', 'Operations', 'Tech', 'Niche'];

const AnalysisDomains = () => {
  const [activeCategory, setActiveCategory] = useState('All Domains');

  const filteredDomains = activeCategory === 'All Domains' 
    ? domains 
    : domains.filter(d => d.category === activeCategory);

  return (
    <section id="analysis" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <header className="mb-20 text-center md:text-left max-w-3xl">
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-geist text-xs font-bold uppercase tracking-wider">
          Our Specializations
        </span>
        <h2 className="font-geist text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
          Global Analysis <span className="text-primary">Intelligence</span>
        </h2>
        <p className="font-inter text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Explore our specialized data domains. From predictive finance to hyper-local niche logistics, we apply deep-tech precision to every byte.
        </p>
      </header>

      <div className="mb-12 sticky top-24 z-40 bg-background/50 backdrop-blur-md py-4 border-b border-outline-variant/10">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="relative w-full md:w-96 group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">search</span>
            <input 
              className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none font-inter transition-all shadow-sm" 
              placeholder="Search domains..." 
              type="text"
            />
          </div>
          <div className="flex flex-wrap gap-3 items-center justify-center">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-geist text-xs font-bold transition-all border ${
                  activeCategory === cat 
                    ? 'bg-primary text-on-primary border-primary' 
                    : 'bg-white border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDomains.map((domain) => (
          <div key={domain.title} className="glass-card p-8 rounded-xl flex flex-col h-full hover:border-primary/50 transition-all duration-300">
            <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 border border-primary/10 text-primary">
              <span className="material-symbols-outlined">analytics</span>
            </div>
            <h3 className="font-geist text-xl font-bold mb-3">{domain.title}</h3>
            <p className="font-inter text-md text-on-surface-variant mb-6 flex-grow">
              {domain.desc}
            </p>
            <ul className="mb-8 space-y-2">
              {domain.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-xs text-on-surface-variant font-inter">
                  <span className="material-symbols-outlined text-[14px] text-primary mr-2">done</span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between pt-6 border-t border-outline-variant/20 mt-auto">
              <span className="font-geist text-[10px] font-bold text-primary uppercase tracking-widest">{domain.status}</span>
              <span className="material-symbols-outlined text-outline-variant hover:text-primary cursor-pointer transition-colors">arrow_forward</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AnalysisDomains;
