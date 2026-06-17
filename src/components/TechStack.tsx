import React from 'react';

const technologies = [
  { name: 'Snowflake', icon: 'ac_unit' },
  { name: 'Databricks', icon: 'dataset' },
  { name: 'AWS', icon: 'cloud' },
  { name: 'Google Cloud', icon: 'cloud_queue' },
  { name: 'dbt', icon: 'account_tree' },
  { name: 'Tableau', icon: 'insights' },
  { name: 'PowerBI', icon: 'bar_chart' },
  { name: 'Fivetran', icon: 'sync_alt' }
];

const TechStack = () => {
  return (
    <section className="py-24 border-y border-white/5 bg-surface-container-low overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Official Partnerships & Integrations</span>
        <h2 className="font-geist text-3xl font-bold text-on-surface">The Modern Data Stack, Mastered.</h2>
      </div>
      
      <div className="relative w-full flex overflow-x-hidden">
        <div className="py-4 animate-marquee whitespace-nowrap flex gap-16 items-center px-8">
          {[...technologies, ...technologies, ...technologies].map((tech, idx) => (
            <div key={idx} className="flex items-center gap-3 text-on-surface-variant opacity-50 hover:opacity-100 hover:text-white transition-all cursor-pointer">
              <span className="material-symbols-outlined text-3xl">{tech.icon}</span>
              <span className="font-geist font-bold text-xl">{tech.name}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low via-transparent to-surface-container-low pointer-events-none"></div>
      </div>
    </section>
  );
};

export default TechStack;
