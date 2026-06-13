'use client';

import React from 'react';

const TrustBanner = () => {
  return (
    <section className="py-12 bg-surface-container-low border-y border-outline-variant/30 overflow-hidden">
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-70">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">verified_user</span>
            <span className="font-geist text-sm font-bold uppercase tracking-widest text-on-surface">Secure Infrastructure</span>
          </div>
          <div className="flex flex-wrap justify-center gap-12 font-geist text-xl grayscale font-bold">
            <span>FORTUNE 500</span>
            <span>ISO 27001</span>
            <span>SOC2 READY</span>
            <span>ENCRYPTED</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;
