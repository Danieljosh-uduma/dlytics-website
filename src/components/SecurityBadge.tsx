import React from 'react';

const SecurityBadge = () => {
  return (
    <section className="py-16 border-y border-white/5 bg-background">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-3xl">shield_locked</span>
          </div>
          <div>
            <h3 className="font-geist text-2xl font-bold text-white mb-1">Enterprise-Grade Security</h3>
            <p className="font-inter text-sm text-on-surface-variant">Your data never leaves your secure VPC.</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-8 items-center justify-center md:justify-end opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">verified</span>
            <span className="font-mono text-sm tracking-widest">SOC 2 TYPE II</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">gpp_good</span>
            <span className="font-mono text-sm tracking-widest">HIPAA COMPLIANT</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">policy</span>
            <span className="font-mono text-sm tracking-widest">GDPR READY</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityBadge;
