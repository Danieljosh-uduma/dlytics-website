import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col selection:bg-primary/20">
      <Navbar />
      <div className="pt-20">
        <Services />
        <HowItWorks />
      </div>
      <Footer />
    </main>
  );
}
