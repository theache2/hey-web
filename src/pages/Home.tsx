import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/sections/HeroSection";
import SolucionesSection from "@/sections/SolucionesSection";
import UltimosTrabajosSection from "@/sections/UltimosTrabajosSection";
import ContactoSection from "@/sections/ContactoSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-hey-bg">
      <Header />
      <main>
        <HeroSection />
        <SolucionesSection />
        <UltimosTrabajosSection />
        <ContactoSection />
      </main>
      <Footer />
    </div>
  );
}
