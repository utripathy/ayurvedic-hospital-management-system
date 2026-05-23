import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import DoctorsSection from "@/components/home/DoctorsSection";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <ServicesSection />

      <DoctorsSection />

      <Footer />
    </>
  );
}