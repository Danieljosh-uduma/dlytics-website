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
    actions: ['Define KPI Framework', 'Map Existing Data Silos', 'Establish Security Protocols']
  },
  {
    number: '02',
    title: 'Data Extraction',
    desc: 'Secure automated protocols harvest raw data from your specified sources, ensuring complete integrity and zero loss during the transit phase.',
    icon: 'data_exploration',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB32zEe1riBnqhzWlA6WTrQ88MK5_ne5gL5wQHnxNheUtgNdZd_CSLZrA8vuAK2uDld7m5dlguDkYcGBqyzan3ww83yW__jU0CFhAyH1q9-uONfd_OwksrT9ha3vLGEP-SZwEE3lm2LCNPoBqhk-jCbr3Nz0uD3egE8AsXzjKd4_Mp4arQFdGOrv4bNpiz2cdORKAUoQRROIhbgSUgzSdIRAOudTl9YpsYBCLpLkKhkdpgSTspDzl6_vPj_wrEZg2H5Pd9W5fUGVL0',
    actions: ['Zero-Loss Transit Check', 'Multi-Source Aggregation', 'Real-time Pipeline Setup']
  },
  {
    number: '03',
    title: 'Authentication & Setup',
    desc: 'Integration with our processing core via encrypted API tokens or secure read-only access points.',
    icon: 'security',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_AI8AIsSEgKQksEvqTF70MZqB8Xlk8V2H-JPZRy4k6zeUyjtKb6nK4t552Y48YaP1-qTO_XxzwrA1O93rbESiRt7dHrYRP513ctQV5iTlThk8ID1SVf8OaT48aaaxlbWLuxahdYdvwy9Z_02jcQqQ9PHCXnqFfh7QRCz1gxYJBO_XZ73grkAFE9281aU0XT5mGMOSiRzxAtEldsQ4a7IdOsN_8PMGUd-c6CAM_g2c7lhd6oQDv-QvzWR4n2Ac2AUocGa-wVqsAF0',
    warning: 'CRITICAL: DO NOT SEND PASSWORDS',
    actions: ['Generate API Keys', 'Configure OAuth Flows', 'Establish VPN Tunnels']
  },
  {
    number: '04',
    title: 'Normalization',
    desc: 'Our algorithms scrub, format, and normalize disparate data points into a unified schema, removing anomalies and duplicates automatically.',
    icon: 'cleaning_services',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqFvl7epc_5oX08z9phbRvW9RTzp0Jd9xfxyGrAyprZwXy2wuEbzv6O4kjEyZP5FwZej5dDN_llGCzwQ98Lk8lTeySIz57kcJoUMuNlfL7rP4UNvgdM8FEvs8Ipbx-dK1oHBbcqlsz8a3niA0vzmAT0ELj_bKdpN8TfeguBSm8F_nTeAWupqqGtfGF30qbBuMnT70p_yAkVoMu-G404T7fS80HSDmEJ0WuHV53CEW6HaiD2Pd8ryYePUMS5AxB1lTB9VW2Hgko1pw',
    actions: ['Schema Unification', 'Automated Deduplication', 'Missing Value Imputation']
  },
  {
    number: '05',
    title: 'Algorithmic Analysis',
    desc: 'Leveraging machine learning models to identify trends, correlations, and predictive patterns that are invisible to the naked eye.',
    icon: 'psychology',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWLgRKF2auN6lmxrGiEdRmtnyEDzc9p0zYdbkLQTmCb0bkMOsIGPUTzs2vymdogAi-f_qExwb_GsHlrcHJNR9nqrhMC2u0OVthbMOMYAIh-bVmiVPsswY5sWt8CL9uMN70E_ZH3TdD9mabZ7msU10KsQ2s4Lq5gvB6COg5WFYucQwY7mqPlfLVmLKj3k6hIzTQBVd5j-Kdr7VmbnfiShpJ0a93V3HYpR8pHfUvt9bXX_CAsewo9pGLl5FnIvUeM5_98myZn0rYWn8',
    actions: ['Train ML Models', 'Run Predictive Analytics', 'Extract Core Insights']
  },
  {
    number: '06',
    title: 'Visualization',
    desc: 'Complex results are rendered into intuitive, interactive dashboards that allow your stakeholders to explore the data with ease.',
    icon: 'dashboard',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaR8eiIXrQUVSihjW5lRx6NaY-FqO_WL_YT2pOWClubJhwnDYAeuzNoclca7WgYHh9NEI3jUX0VsL90e50xzwpSquMYJd0uvTEIED-AYXqx5nJvJ9unLsuLzvf9oHOe9NgajanMdjnRbKG0cpiL8NKMWlCHppsbOMIKYXoy5DzVpZOckOfpDtV-TmNXt3BSfCPs9RCZfcaS2h7UaIYK4XXR0PCyEec63wc3CLu2zACWmZ75A1wmIFCILUaXVTL3lX1uWWbg7OcxPs',
    actions: ['Custom Dashboard Build', 'Interactive Filtering', 'C-Suite Reporting']
  },
  {
    number: '07',
    title: 'Strategic Delivery',
    desc: 'The final phase includes a comprehensive hand-off with tailored recommendations for immediate business implementation.',
    icon: 'rocket_launch',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXYjjYJmqn5yuFSYiPnQHQz5QOWgJNSt_lE_mvk_ttcd-8iMoQTqJC9LwIp4C3zZYDM7RU-PgIedOmjQ2j2as7LodxXQRmeXLJ97Hggg2ZZYpMgMpmfmfGfI4aJRtoOs5DF1GXgeq-IoD-bbySwPzTR2NzGn_UymCZnS2cMkhC1L-vifQEP0xWI7jS-LCvxN4VE9EP1o6g0mhV7YZisvf2DCoyMRBczwyLbQTiBznyLaTqRpVmB-K8XlBvyb1gshBf9-6ttW0XAII',
    actions: ['Executive Summary', 'Actionable Roadmap', 'Ongoing Support Setup']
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
    <section id="how-it-works" ref={container} className="py-24 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
      <div className="mb-20 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-geist text-xs font-bold uppercase tracking-wider">
          The Journey
        </span>
        <h2 className="font-geist text-4xl md:text-5xl text-on-surface mb-6 leading-tight">
          Data Precision <br/><span className="text-primary">Step by Step.</span>
        </h2>
        <p className="font-inter text-lg text-on-surface-variant max-w-2xl mx-auto">
          Our systematic approach transforms complex raw data into actionable business intelligence through a rigorous 7-step journey designed for accuracy and scale.
        </p>
      </div>

      <div className="relative">
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-outline-variant/30"></div>
        <div className="space-y-24 md:space-y-48 relative">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className={`step-row flex flex-col md:flex-row items-center justify-between gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`w-full md:w-[45%] text-center ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary md:hidden">
                  <span className="material-symbols-outlined">{step.icon}</span>
                </div>
                <h3 className="font-geist text-2xl md:text-3xl font-bold mb-4">{step.title}</h3>
                <p className="font-inter text-md text-on-surface-variant mb-6">{step.desc}</p>
                <div className="flex flex-col gap-2 mb-4">
                  {step.actions.map((action, idx) => (
                    <div key={idx} className={`flex items-center gap-2 font-inter text-sm justify-center ${index % 2 !== 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                      <span className="material-symbols-outlined text-[16px] text-primary">arrow_forward</span>
                      <span className="text-on-surface-variant text-left">{action}</span>
                    </div>
                  ))}
                </div>
                {step.warning && (
                  <div className="mt-6 inline-flex items-center gap-3 bg-red-50 text-red-700 px-4 py-3 rounded-xl border border-red-100">
                    <span className="material-symbols-outlined text-red-600">warning</span>
                    <span className="font-geist text-xs font-bold uppercase">{step.warning}</span>
                  </div>
                )}
              </div>

              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg border-2 border-primary z-10 font-geist font-bold text-primary">
                {step.number}
              </div>

              <div className="w-full md:w-[45%]">
                <div className="rounded-2xl overflow-hidden glass-card p-2 shadow-glass">
                  <img className="w-full h-64 object-cover rounded-xl" src={step.image} alt={step.title} />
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
