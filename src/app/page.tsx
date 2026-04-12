import { Navbar } from "@/components/navbar";
import { HeroBooking } from "@/components/hero-booking";
import { WhyZimSection } from "@/components/why-zim-section";
import { FleetSection } from "@/components/fleet-section";
import { CtaBanner } from "@/components/cta-banner";
import { AboutSection } from "@/components/about-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { SpecialOffer } from "@/components/special-offer";
import { VideoSection } from "@/components/video-section";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroBooking />
        <WhyZimSection />
        <FleetSection />
        <CtaBanner />
        <AboutSection />
        <TestimonialsSection />
        <SpecialOffer />
        <VideoSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
