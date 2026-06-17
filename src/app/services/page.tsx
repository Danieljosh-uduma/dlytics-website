import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import Link from "next/link";
import TechStack from "@/components/TechStack";
import MaturityAssessment from "@/components/MaturityAssessment";
import SecurityBadge from "@/components/SecurityBadge";
import CaseStudies from "@/components/CaseStudies";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-on-background selection:bg-primary/30">
      <Navbar />
      
      {/* Services Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto w-full flex flex-col items-center text-center border-b border-white/5">
        <span className="inline-block px-4 py-2 border border-primary/40 bg-primary/10 text-primary font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] mb-6">
          Enterprise Solutions
        </span>
        <h1 className="font-geist text-5xl md:text-8xl font-bold text-on-surface mb-8 leading-[0.9] max-w-5xl tracking-tighter">
          Transforming Raw Data Into <span className="text-outline">Strategic Assets</span>
        </h1>
        <p className="font-inter text-xl text-on-surface-variant max-w-2xl mb-12 font-light">
          We build high-performance data pipelines, predictive models, and intuitive dashboards to help you make decisions with absolute certainty.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
          <Link href="/contact" className="btn-primary">
            Get a Custom Solution
          </Link>
          <a href="#services" className="btn-ghost">
            Explore Capabilities
          </a>
        </div>
      </section>

      <TechStack />

      {/* Main Content */}
      <div className="bg-surface-container-low pt-12">
        <Services />
        
        {/* Additional Detail Section */}
        <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-geist text-4xl md:text-5xl font-bold mb-6">Built for the Modern Data Ecosystem</h2>
              <p className="font-inter text-lg text-on-surface-variant mb-8 font-light">
                Our services seamlessly integrate with your existing infrastructure. We support all major cloud providers, data warehouses, and BI tools.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">cloud</span>
                  <span className="font-geist font-bold text-lg">AWS & GCP</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">database</span>
                  <span className="font-geist font-bold text-lg">Snowflake & BigQuery</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">insights</span>
                  <span className="font-geist font-bold text-lg">Tableau & Looker</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary text-2xl">integration_instructions</span>
                  <span className="font-geist font-bold text-lg">dbt & Airflow</span>
                </div>
              </div>
            </div>
            <div className="glass-card p-10 relative overflow-hidden bg-primary/5 border-primary/20">
              <div className="relative z-10">
                <h3 className="font-geist text-3xl font-bold mb-4 text-white">Need a dedicated data team?</h3>
                <p className="font-inter mb-8 text-on-surface-variant">
                  Instead of hiring a full-time data engineer, analyst, and scientist, our managed monthly plans give you access to a full data pod at a fraction of the cost.
                </p>
                <Link href="/pricing" className="btn-primary inline-block">
                  View Managed Plans
                </Link>
              </div>
              <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-[100px]"></div>
            </div>
          </div>
        </section>

        <HowItWorks />
        <CaseStudies />
        <MaturityAssessment />
        <SecurityBadge />
      </div>

      <Footer />
    </main>
  );
}
