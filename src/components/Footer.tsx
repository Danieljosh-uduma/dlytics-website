import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full pt-16 pb-8 bg-surface-container-low border-t border-outline-variant/30 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="md:col-span-1 space-y-4">
          <Link href="/" className="font-geist text-2xl font-bold text-on-surface">Dlytics</Link>
          <p className="font-inter text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Global leaders in high-precision data analysis and synthetic intelligence architectural consulting.
          </p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <span className="font-geist text-sm font-bold text-primary uppercase tracking-widest">Resources</span>
          <Link href="/about" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">About Us</Link>
          <Link href="/services" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Services</Link>
          <Link href="/analysis" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Analysis Domains</Link>
          <Link href="/pricing" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Pricing</Link>
        </div>

        <div className="flex flex-col space-y-4">
          <span className="font-geist text-sm font-bold text-primary uppercase tracking-widest">Company</span>
          <Link href="#" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Legal</Link>
          <Link href="#" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Documentation</Link>
          <Link href="#" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Privacy Policy</Link>
        </div>

        <div className="flex flex-col space-y-4">
          <span className="font-geist text-sm font-bold text-primary uppercase tracking-widest">Connect</span>
          <Link href="#" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">LinkedIn</Link>
          <Link href="#" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Twitter</Link>
          <Link href="/contact" className="font-inter text-sm text-on-surface-variant hover:text-primary transition-colors">Contact Us</Link>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-outline-variant/20 px-6 md:px-16 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-geist font-medium text-outline uppercase tracking-tighter">
        <span>© 2026 Dlytics Intelligence Systems. All rights reserved.</span>
        <div className="flex gap-6">
          <span>GDPR Compliant</span>
          <span>SOC2 Type II</span>
          <span>ISO 27001 Certified</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
