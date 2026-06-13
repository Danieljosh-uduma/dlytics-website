'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Analysis', href: '/analysis' },
    { name: 'About Us', href: '/about' },
    { name: 'Pricing', href: '/pricing' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-white/10 shadow-glass">
      <div className="flex justify-between items-center h-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-geist text-2xl font-bold text-primary">
            Dlytics
          </Link>
          <div className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className={`font-geist text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
        <Link 
          href="/contact"
          className="bg-primary text-on-primary font-geist text-sm font-medium px-6 py-2.5 rounded-xl active:scale-95 transition-all duration-300 hover:opacity-90"
        >
          Request Analysis
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
