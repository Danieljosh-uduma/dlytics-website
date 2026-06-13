import Navbar from "@/components/Navbar";
import AnalysisDomains from "@/components/AnalysisDomains";
import Footer from "@/components/Footer";

export default function AnalysisPage() {
  return (
    <main className="min-h-screen flex flex-col selection:bg-primary/20">
      <Navbar />
      <div className="pt-20">
        <AnalysisDomains />
      </div>
      <Footer />
    </main>
  );
}
