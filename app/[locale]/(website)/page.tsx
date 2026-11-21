

import Header from "@/components/layout/header";
import Topbar from "@/components/layout/topbar";
import HeroSection from "@/components/website/home/hero-section";

export default function HomePage() {
  return (
    <>
      <Topbar />
      <Header />
      <main>
        <HeroSection />
      </main>
    </>
  );
}
