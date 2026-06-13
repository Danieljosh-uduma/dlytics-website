import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import TrustBanner from "@/components/TrustBanner";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col selection:bg-primary/20">
      <Navbar />
      <Hero />
      <Stats />
      <TrustBanner />
      
      {/* Featured Services Preview */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto text-center">
        <h2 className="font-geist text-3xl md:text-4xl font-bold mb-6">Expert Solutions for Your Business</h2>
        <p className="font-inter text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
          From data cleaning to predictive analytics, we provide the tools you need to succeed in a data-driven world.
        </p>
        <Link href="/services" className="btn-primary inline-block">
          Explore All Services
        </Link>
      </section>

      <Footer />
      
      {/* Support Widget */}
      <div className="fixed bottom-6 right-6 rounded-full p-4 bg-white/90 backdrop-blur-lg shadow-xl border border-white/20 flex flex-row items-center space-x-2 cursor-pointer active:shadow-sm hover:scale-110 transition-transform group z-50">
        <div className="hidden group-hover:flex flex-col pr-2">
          <span className="font-geist text-[10px] font-bold text-on-surface leading-none">Dlytics Support</span>
          <span className="text-[8px] text-primary">Online now</span>
        </div>
        <span className="material-symbols-outlined text-secondary">chat</span>
      </div>
    </main>
  );
}
