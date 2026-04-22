import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ProblemSolution from "@/components/ProblemSolution";
import ProductPreview from "@/components/ProductPreview";
import Benefits from "@/components/Benefits";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ProblemSolution />
        <ProductPreview />
        <Benefits />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

