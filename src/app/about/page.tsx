import Navbar from "@/components/Navbar";
import Mission from "@/components/Mission";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col selection:bg-primary/20">
      <Navbar />
      <div className="pt-20">
        <Mission />
      </div>
      <Footer />
    </main>
  );
}
