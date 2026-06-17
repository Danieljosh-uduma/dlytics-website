import React from 'react';

const cases = [
  {
    client: "Global Logistics Firm",
    challenge: "Data silos causing 48-hour delays in route optimization reporting.",
    approach: "Built a centralized Snowflake data warehouse with real-time Fivetran pipelines.",
    outcome: "Reduced reporting time by 98% and saved $1.2M annually in fuel costs."
  },
  {
    client: "Mid-Market Fintech",
    challenge: "High customer churn due to inability to predict risky behavior.",
    approach: "Deployed machine learning models on AWS to score customer risk daily.",
    outcome: "Decreased churn by 22% within the first quarter of deployment."
  },
  {
    client: "E-Commerce Retailer",
    challenge: "Inconsistent inventory data leading to stockouts and lost revenue.",
    approach: "Implemented a unified dbt transformation layer and Tableau dashboards.",
    outcome: "Achieved 99.9% inventory accuracy and boosted Q4 sales by 15%."
  }
];

const CaseStudies = () => {
  return (
    <section className="py-32 px-6 md:px-16 max-w-7xl mx-auto border-t border-white/5">
      <div className="mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-4 block">Proven Impact</span>
        <h2 className="font-geist text-4xl md:text-6xl font-bold mb-6">Results Engineered.</h2>
        <p className="font-inter text-xl text-on-surface-variant max-w-2xl">
          We don't just build pipelines; we engineer measurable business outcomes. Here is how we've transformed operations for mid-market leaders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {cases.map((study, idx) => (
          <div key={idx} className="glass-card p-10 flex flex-col justify-between group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full translate-x-16 -translate-y-16 group-hover:bg-primary/20 transition-all duration-500"></div>
            
            <div className="relative z-10">
              <div className="text-primary font-mono text-xs mb-8 tracking-widest">{study.client}</div>
              
              <div className="mb-8">
                <div className="text-white/50 text-xs font-mono uppercase tracking-widest mb-2">Challenge</div>
                <p className="font-inter text-on-surface text-lg">{study.challenge}</p>
              </div>
              
              <div className="mb-8">
                <div className="text-white/50 text-xs font-mono uppercase tracking-widest mb-2">Approach</div>
                <p className="font-inter text-on-surface-variant text-md">{study.approach}</p>
              </div>
            </div>

            <div className="relative z-10 pt-8 border-t border-white/10">
              <div className="text-primary text-xs font-mono uppercase tracking-widest mb-2">Outcome</div>
              <p className="font-geist font-bold text-2xl text-white">{study.outcome}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
