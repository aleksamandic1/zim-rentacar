import { Navbar } from "@/components/navbar";
import { HeroBooking } from "@/components/hero-booking";
import { FleetSection } from "@/components/fleet-section";
import { AboutSection } from "@/components/about-section";
import { SpecialOffer } from "@/components/special-offer";
import { VideoSection } from "@/components/video-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroBooking />
        <FleetSection />
        <AboutSection />
        <SpecialOffer />
        <VideoSection />
      </main>
      <Footer />
    </>
  );
}
