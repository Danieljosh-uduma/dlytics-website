import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TrustBanner from "@/components/TrustBanner";
import Footer from "@/components/Footer";
import Link from "next/link";
import Services from "@/components/Services";

// New specialized components
import TechStack from "@/components/TechStack";
import SecurityBadge from "@/components/SecurityBadge";
import CaseStudies from "@/components/CaseStudies";
import Industries from "@/components/Industries";
import MaturityAssessment from "@/components/MaturityAssessment";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-background selection:bg-primary/30">
      <Navbar />
      <Hero />
      
      {/* Massive Statement Section */}
      <section className="min-h-screen flex items-center justify-center px-6 relative z-10 bg-background py-32 border-b border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-px h-32 bg-gradient-to-b from-transparent to-primary mx-auto mb-16"></div>
          <h2 className="font-geist text-4xl md:text-5xl lg:text-7xl font-medium leading-[1.1] mb-16 text-on-surface-variant">
            SMEs operate in the dark. We build the <span className="text-white font-bold">headlights</span>. Uncovering hidden margins, predicting churn, and plotting exact growth trajectories.
          </h2>
          <div className="w-px h-32 bg-gradient-to-b from-primary to-transparent mx-auto"></div>
        </div>
      </section>

      <TechStack />
      <SecurityBadge />
      
      <div className="bg-surface-container-low border-t border-white/5 pt-12">
        <Stats />
        <Services />
        <Industries />
        <CaseStudies />
        <MaturityAssessment />
        
        {/* Featured Services Preview */}
        <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto text-center border-t border-white/5 mt-12">
          <h2 className="font-geist text-3xl md:text-5xl font-bold mb-6">Expert Solutions for Your Business</h2>
          <p className="font-inter text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
            From data cleaning to predictive analytics, we provide the tools you need to succeed in a data-driven world.
          </p>
          <Link href="/services" className="btn-primary inline-block">
            Explore All Services
          </Link>
        </section>
      </div>

      <Footer />
      
      {/* Support Widget */}
      <div className="fixed bottom-6 right-6 rounded-full p-4 bg-surface/90 backdrop-blur-lg shadow-xl border border-white/10 flex flex-row items-center space-x-2 cursor-pointer hover:border-primary/50 hover:bg-surface-container-high transition-all group z-50">
        <div className="hidden group-hover:flex flex-col pr-2">
          <span className="font-geist text-[10px] font-bold text-white uppercase tracking-widest leading-none mb-1">Dlytics Support</span>
          <span className="text-[8px] text-primary uppercase tracking-widest font-mono">Online now</span>
        </div>
        <span className="material-symbols-outlined text-primary">chat</span>
      </div>
    </main>
  );
}
