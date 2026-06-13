'use client';

import React, { useState } from 'react';

const Contact = () => {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <section id="contact" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-geist text-xs font-bold uppercase tracking-wider">
          Request Analysis
        </span>
        <h2 className="font-geist text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
          Secure Data <br/><span className="text-primary">Consultation.</span>
        </h2>
        <p className="font-inter text-lg text-on-surface-variant max-w-2xl mx-auto">
          Start your transformation journey by providing the initial operational context. Our team will review your requirements and provide a strategic analysis roadmap.
        </p>
      </div>

      <div className="max-w-4xl mx-auto glass-panel rounded-3xl overflow-hidden shadow-glass-lg">
        {/* Tabs */}
        <div className="grid grid-cols-3 border-b border-outline-variant/30">
          <div className={`flex flex-col items-center py-6 border-b-2 transition-all duration-300 ${step >= 1 ? 'border-primary' : 'border-transparent'}`}>
            <span className={`material-symbols-outlined mb-1 ${step >= 1 ? 'text-primary' : 'text-on-surface-variant'}`}>person</span>
            <span className={`font-geist text-xs font-bold uppercase ${step >= 1 ? 'text-primary' : 'text-on-surface-variant'}`}>Identity</span>
          </div>
          <div className={`flex flex-col items-center py-6 border-b-2 transition-all duration-300 ${step >= 2 ? 'border-primary' : 'border-transparent'}`}>
            <span className={`material-symbols-outlined mb-1 ${step >= 2 ? 'text-primary' : 'text-on-surface-variant'}`}>query_stats</span>
            <span className={`font-geist text-xs font-bold uppercase ${step >= 2 ? 'text-primary' : 'text-on-surface-variant'}`}>Scope</span>
          </div>
          <div className={`flex flex-col items-center py-6 border-b-2 transition-all duration-300 ${step >= 3 ? 'border-primary' : 'border-transparent'}`}>
            <span className={`material-symbols-outlined mb-1 ${step >= 3 ? 'text-primary' : 'text-on-surface-variant'}`}>output</span>
            <span className={`font-geist text-xs font-bold uppercase ${step >= 3 ? 'text-primary' : 'text-on-surface-variant'}`}>Output</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8 md:p-12">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-geist text-xs font-bold text-on-surface-variant uppercase tracking-wider">Full Name</label>
                  <input className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-inter text-md" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="font-geist text-xs font-bold text-on-surface-variant uppercase tracking-wider">Enterprise Email</label>
                  <input className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-inter text-md" placeholder="john@company.com" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="font-geist text-xs font-bold text-on-surface-variant uppercase tracking-wider">Organization</label>
                  <input className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-inter text-md" placeholder="Acme Corp" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="font-geist text-xs font-bold text-on-surface-variant uppercase tracking-wider">Department</label>
                  <select className="w-full h-12 px-4 rounded-lg border border-outline-variant bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-inter text-md">
                    <option>Business Intelligence</option>
                    <option>Data Science</option>
                    <option>Operations</option>
                    <option>C-Suite</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <label className="font-geist text-xs font-bold text-on-surface-variant uppercase tracking-wider">Primary Data Source</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Cloud SQL', 'On-Premise', 'API Feed', 'Flat Files'].map((source) => (
                      <div key={source} className="border border-outline-variant p-4 rounded-lg text-center cursor-pointer hover:border-primary transition-colors bg-surface-container-lowest">
                        <span className="material-symbols-outlined text-primary block mb-2">database</span>
                        <span className="font-geist text-xs font-bold uppercase tracking-tight">{source}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="font-geist text-xs font-bold text-on-surface-variant uppercase tracking-wider">Analysis Complexity</label>
                  <input className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary" type="range" />
                  <div className="flex justify-between font-geist text-[10px] text-outline uppercase font-bold">
                    <span>Standard</span>
                    <span>Predictive</span>
                    <span>Neural</span>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="bg-primary/5 p-6 rounded-lg border border-primary/10">
                  <h3 className="font-geist text-lg font-bold text-primary mb-2">Security Confirmation</h3>
                  <p className="font-inter text-sm text-on-surface-variant">All analysis output is encrypted using AES-256 standards. Select your preferred delivery mechanism for the final report.</p>
                </div>
                <div className="space-y-4">
                  {['Secure Dashboard Portal', 'Encrypted PDF via Email', 'Direct API Integration Call'].map((opt) => (
                    <label key={opt} className="flex items-center space-x-3 cursor-pointer group">
                      <input className="w-5 h-5 text-primary border-outline-variant focus:ring-primary/20" name="output" type="radio" />
                      <span className="font-inter text-md text-on-surface-variant group-hover:text-primary transition-colors">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between pt-8 border-t border-outline-variant/20">
              <button 
                type="button"
                onClick={prevStep}
                className={`${step === 1 ? 'invisible' : 'visible'} font-geist text-xs font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 uppercase`}
              >
                <span className="material-symbols-outlined">arrow_back</span>
                Previous Step
              </button>
              <button 
                type="button"
                onClick={step === 3 ? undefined : nextStep}
                className="bg-primary text-on-primary px-8 py-3 rounded-xl font-geist text-sm font-bold hover:opacity-90 active:scale-95 transition-all shadow-lg flex items-center gap-2"
              >
                {step === 3 ? 'Submit Request' : 'Next Phase'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
