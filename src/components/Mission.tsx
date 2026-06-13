'use client';

import React from 'react';

const Mission = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-geist text-xs font-bold uppercase tracking-wider">
            Our Mission
          </span>
          <h2 className="font-geist text-4xl md:text-5xl text-on-surface mb-8 leading-tight">
            Converting Complexity into <br/><span className="text-primary">Commercial Alpha</span>
          </h2>
          <p className="font-inter text-lg text-on-surface-variant mb-12 leading-relaxed">
            Dlytics provides elite data engineering and strategic analysis for high-stakes decisions. We bridge the gap between raw data chaos and actionable market superiority through proprietary algorithms and human expertise.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <span className="font-geist text-4xl font-bold text-primary">+12.4%</span>
              <span className="font-geist text-xs font-bold text-on-surface-variant uppercase block">Average Alpha Gain</span>
            </div>
            <div className="space-y-2">
              <span className="font-geist text-4xl font-bold text-secondary">100%</span>
              <span className="font-geist text-xs font-bold text-on-surface-variant uppercase block">Zero Leakage</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden glass-card p-4">
            <img 
              alt="Team Strategy" 
              className="w-full h-full object-cover rounded-xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS1DeiDR0bGNeM8xycw9b2Ab7z5Z2vCQNB3FymrOpOJtDD5YyQ8twY21UIYvBRqrbi69UKpZxni5nWeCUbPCXKffJRyFKqKaVMwVPVrT8OIAD5dq5Mw4rC3Mk5KG83tNE3753h_zK2nj9AU4bNBTZsjgGcCcN2bN9A2Ett0Du9Ydm-u8Hl-0zeBaI1-rJSI49dfMcmJwNwHpc3a_sR7zVsHa4R17GAXWONeUmC2kVrdSKeNHEWKIUDZ_o-fVIDmp9pT-obkVA0Rqc"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-xl border-primary/20 shadow-glass-lg bg-white/90 backdrop-blur-xl">
            <div className="flex items-center space-x-3 mb-2">
              <span className="material-symbols-outlined text-secondary">verified</span>
              <span className="font-geist text-xs font-bold uppercase tracking-wider text-on-surface">Trusted Partner</span>
            </div>
            <p className="font-inter text-xs text-on-surface-variant">Top-tier Advisory Ranking 2024</p>
          </div>
        </div>
      </div>
      
      {/* Confidentiality CTA */}
      <div className="mt-32 glass-panel rounded-[2rem] p-12 md:p-20 relative overflow-hidden text-center">
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mx-auto mb-8">
            <span className="material-symbols-outlined text-3xl text-primary">lock</span>
          </div>
          <h2 className="font-geist text-3xl md:text-4xl font-bold mb-6">Ironclad Confidentiality</h2>
          <p className="font-inter text-lg text-on-surface-variant mb-10 leading-relaxed">
            Your data is your most valuable asset. We treat it as such with clean-room environments and SOC2 Type II compliant pipelines.
          </p>
          <button className="btn-primary">Learn about Security</button>
        </div>
      </div>
    </section>
  );
};

export default Mission;
