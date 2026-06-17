'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Initial Consultation',
    desc: 'We begin by defining your core objectives and identifying the specific data parameters required to drive your business KPIs forward.',
    icon: 'query_stats',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbU6xQ4JN_8E3SCv-R3pSUgo1Phek0g-t2SiRxoBXxtSctq7AMTzlqMId5kvSf3eJm2JBApuTiVkQOI0-JB3ReBYUK3L1cpai4WKvC96dbouh2yR2NcxXWLXW3SDiDWFAGPA3j5wtNnD-xYiB94unXTpL9quEG9v-ivZVgKuHa8aXNLpqLxagvck-BInvPH_erpi45Y3MuRjyEfAuaNfBBItbAuhZxsmhENTKHP9y0MNku1SYNTGqPXRBEC3mYf3JsJAEEr4mB-hA',
    actions: ['DEFINE KPI FRAMEWORK', 'MAP EXISTING SILOS', 'SECURITY PROTOCOLS']
  },
  {
    number: '02',
    title: 'Data Extraction',
    desc: 'Secure automated protocols harvest raw data from your specified sources, ensuring complete integrity and zero loss during the transit phase.',
    icon: 'data_exploration',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB32zEe1riBnqhzWlA6WTrQ88MK5_ne5gL5wQHnxNheUtgNdZd_CSLZrA8vuAK2uDld7m5dlguDkYcGBqyzan3ww83yW__jU0CFhAyH1q9-uONfd_OwksrT9ha3vLGEP-SZwEE3lm2LCNPoBqhk-jCbr3Nz0uD3egE8AsXzjKd4_Mp4arQFdGOrv4bNpiz2cdORKAUoQRROIhbgSUgzSdIRAOudTl9YpsYBCLpLkKhkdpgSTspDzl6_vPj_wrEZg2H5Pd9W5fUGVL0',
    actions: ['ZERO-LOSS TRANSIT', 'SOURCE AGGREGATION', 'REAL-TIME PIPELINES']
  },
  {
    number: '03',
    title: 'Authentication & Setup',
    desc: 'Integration with our processing core via encrypted API tokens or secure read-only access points.',
    icon: 'security',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_AI8AIsSEgKQksEvqTF70MZqB8Xlk8V2H-JPZRy4k6zeUyjtKb6nK4t552Y48YaP1-qTO_XxzwrA1O93rbESiRt7dHrYRP513ctQV5iTlThk8ID1SVf8OaT48aaaxlbWLuxahdYdvwy9Z_02jcQqQ9PHCXnqFfh7QRCz1gxYJBO_XZ73grkAFE9281aU0XT5mGMOSiRzxAtEldsQ4a7IdOsN_8PMGUd-c6CAM_g2c7lhd6oQDv-QvzWR4n2Ac2AUocGa-wVqsAF0',
    warning: 'CRITICAL: DO NOT SEND PASSWORDS',
    actions: ['API KEY GENERATION', 'OAUTH FLOW CONFIG', 'VPN TUNNELING']
  },
  {
    number: '04',
    title: 'Normalization',
    desc: 'Our algorithms scrub, format, and normalize disparate data points into a unified schema, removing anomalies and duplicates automatically.',
    icon: 'cleaning_services',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqFvl7epc_5oX08z9phbRvW9RTzp0Jd9xfxyGrAyprZwXy2wuEbzv6O4kjEyZP5FwZej5dDN_llGCzwQ98Lk8lTeySIz57kcJoUMuNlfL7rP4UNvgdM8FEvs8Ipbx-dK1oHBbcqlsz8a3niA0vzmAT0ELj_bKdpN8TfeguBSm8F_nTeAWupqqGtfGF30qbBuMnT70p_yAkVoMu-G404T7fS80HSDmEJ0WuHV53CEW6HaiD2Pd8ryYePUMS5AxB1lTB9VW2Hgko1pw',
    actions: ['SCHEMA UNIFICATION', 'DEDUPLICATION', 'MISSING VALUES IMPUTATION']
  },
  {
    number: '05',
    title: 'Algorithmic Analysis',
    desc: 'Leveraging machine learning models to identify trends, correlations, and predictive patterns that are invisible to the naked eye.',
    icon: 'psychology',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWLgRKF2auN6lmxrGiEdRmtnyEDzc9p0zYdbkLQTmCb0bkMOsIGPUTzs2vymdogAi-f_qExwb_GsHlrcHJNR9nqrhMC2u0OVthbMOMYAIh-bVmiVPsswY5sWt8CL9uMN70E_ZH3TdD9mabZ7msU10KsQ2s4Lq5gvB6COg5WFYucQwY7mqPlfLVmLKj3k6hIzTQBVd5j-Kdr7VmbnfiShpJ0a93V3HYpR8pHfUvt9bXX_CAsewo9pGLl5FnIvUeM5_98myZn0rYWn8',
    actions: ['TRAIN ML MODELS', 'PREDICTIVE ANALYTICS', 'EXTRACT INSIGHTS']
  },
  {
    number: '06',
    title: 'Visualization',
    desc: 'Complex results are rendered into intuitive, interactive dashboards that allow your stakeholders to explore the data with ease.',
    icon: 'dashboard',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaR8eiIXrQUVSihjW5lRx6NaY-FqO_WL_YT2pOWClubJhwnDYAeuzNoclca7WgYHh9NEI3jUX0VsL90e50xzwpSquMYJd0uvTEIED-AYXqx5nJvJ9unLsuLzvf9oHOe9NgajanMdjnRbKG0cpiL8NKMWlCHppsbOMIKYXoy5DzVpZOckOfpDtV-TmNXt3BSfCPs9RCZfcaS2h7UaIYK4XXR0PCyEec63wc3CLu2zACWmZ75A1wmIFCILUaXVTL3lX1uWWbg7OcxPs',
    actions: ['DASHBOARD DEPLOYMENT', 'INTERACTIVE FILTERING', 'C-SUITE REPORTING']
  },
  {
    number: '07',
    title: 'Strategic Delivery',
    desc: 'The final phase includes a comprehensive hand-off with tailored recommendations for immediate business implementation.',
    icon: 'rocket_launch',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXYjjYJmqn5yuFSYiPnQHQz5QOWgJNSt_lE_mvk_ttcd-8iMoQTqJC9LwIp4C3zZYDM7RU-PgIedOmjQ2j2as7LodxXQRmeXLJ97Hggg2ZZYpMgMpmfmfGfI4aJRtoOs5DF1GXgeq-IoD-bbySwPzTR2NzGn_UymCZnS2cMkhC1L-vifQEP0xWI7jS-LCvxN4VE9EP1o6g0mhV7YZisvf2DCoyMRBczwyLbQTiBznyLaTqRpVmB-K8XlBvyb1gshBf9-6ttW0XAII',
    actions: ['EXECUTIVE SUMMARY', 'ACTIONABLE ROADMAP', 'SUPPORT HANDOFF']
  }
];

const HowItWorks = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.step-row', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 60%',
      },
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.3,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <section id="how-it-works" ref={container} className="py-32 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden border-t border-white/5">
      <div className="mb-24 text-center">
        <span className="inline-block px-4 py-2 border border-primary/40 bg-primary/10 text-primary font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-6">
          The Journey
        </span>
        <h2 className="font-geist text-5xl md:text-7xl text-white mb-6 leading-tight tracking-tighter">
          Data Precision <span className="text-outline">Step by Step.</span>
        </h2>
        <p className="font-inter text-xl text-on-surface-variant max-w-2xl mx-auto font-light">
          Our systematic approach transforms complex raw data into actionable business intelligence through a rigorous 7-step journey designed for accuracy and scale.
        </p>
      </div>

      <div className="relative">
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10"></div>
        <div className="space-y-24 md:space-y-48 relative">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className={`step-row flex flex-col md:flex-row items-center justify-between gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`w-full md:w-[45%] text-center ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 border border-primary/30 bg-primary/10 text-primary md:hidden">
                  <span className="material-symbols-outlined">{step.icon}</span>
                </div>
                <h3 className="font-geist text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">{step.title}</h3>
                <p className="font-inter text-lg text-on-surface-variant mb-8 font-light">{step.desc}</p>
                <div className="flex flex-col gap-3 mb-8">
                  {step.actions.map((action, idx) => (
                    <div key={idx} className={`flex items-center gap-3 font-mono text-xs tracking-widest text-white/70 justify-center ${index % 2 !== 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <span className="material-symbols-outlined text-primary text-[14px]">arrow_forward</span>
                      <span className="text-left">{action}</span>
                    </div>
                  ))}
                </div>
                {step.warning && (
                  <div className="mt-8 inline-flex items-center gap-4 bg-red-900/20 text-red-400 px-6 py-4 border border-red-500/20">
                    <span className="material-symbols-outlined">warning</span>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">{step.warning}</span>
                  </div>
                )}
              </div>

              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-16 h-16 bg-background border border-primary z-10 font-mono text-sm font-bold text-primary shadow-glow">
                {step.number}
              </div>

              <div className="w-full md:w-[45%]">
                <div className="glass-card p-4">
                  <img className="w-full h-72 object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700" src={step.image} alt={step.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
