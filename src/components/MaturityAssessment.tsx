import React from 'react';

const MaturityAssessment = () => {
  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="glass-card p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary/30 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative z-10 md:w-2/3">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Free Diagnostic</span>
          <h2 className="font-geist text-4xl md:text-5xl font-bold mb-6 text-white">How Mature is Your Data Strategy?</h2>
          <p className="font-inter text-xl text-on-surface-variant max-w-xl">
            Take our 2-minute assessment to uncover hidden bottlenecks in your data pipeline and see how you stack up against industry leaders.
          </p>
        </div>
        
        <div className="relative z-10 md:w-1/3 flex justify-end w-full">
          <button className="bg-white text-background font-mono text-sm tracking-widest uppercase px-10 py-6 hover:bg-primary hover:text-white transition-all duration-500 shadow-glow w-full md:w-auto text-center">
            Start Assessment
          </button>
        </div>
      </div>
    </section>
  );
};

export default MaturityAssessment;
