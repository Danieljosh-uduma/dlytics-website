import React from 'react';

const industries = [
  {
    name: "E-Commerce & Retail",
    desc: "Predictive inventory, dynamic pricing algorithms, and customer LTV modeling.",
    icon: "shopping_cart"
  },
  {
    name: "Fintech & SaaS",
    desc: "Real-time risk scoring, user behavior analytics, and MRR forecasting.",
    icon: "account_balance"
  },
  {
    name: "Logistics & Supply Chain",
    desc: "Route optimization, fleet telemetry analysis, and automated dispatch logic.",
    icon: "local_shipping"
  },
  {
    name: "Healthcare Tech",
    desc: "HIPAA-compliant data lakes, patient outcome prediction, and resource allocation.",
    icon: "monitor_heart"
  }
];

const Industries = () => {
  return (
    <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Domain Expertise</span>
        <h2 className="font-geist text-4xl md:text-5xl font-bold mb-6">Built For Your Industry.</h2>
        <p className="font-inter text-xl text-on-surface-variant max-w-2xl mx-auto">
          We don't build generic dashboards. We implement domain-specific statistical models tailored to the exact mechanics of your sector.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {industries.map((industry, idx) => (
          <div key={idx} className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-500">
            <span className="material-symbols-outlined text-primary text-4xl mb-6">{industry.icon}</span>
            <h3 className="font-geist text-xl font-bold text-white mb-3">{industry.name}</h3>
            <p className="font-inter text-sm text-on-surface-variant leading-relaxed">{industry.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;
