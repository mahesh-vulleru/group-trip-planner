import HeroSection from "../components/landing/HeroSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <>
      <main style={{ maxWidth: "1040px", paddingBottom: "24px" }}>
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  );
}
