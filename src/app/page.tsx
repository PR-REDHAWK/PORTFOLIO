import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GalleryBackdrop } from "@/components/exhibition/GalleryBackdrop";
import { ExhibitionRail } from "@/components/exhibition/ExhibitionRail";
import { BeginningSection } from "@/components/exhibition/BeginningSection";
import { ExplorerSection } from "@/components/exhibition/ExplorerSection";
import { WorkshopSection } from "@/components/exhibition/WorkshopSection";
import { DiscoverySection } from "@/components/exhibition/DiscoverySection";
import { AcademySection } from "@/components/exhibition/AcademySection";
import { HorizonSection } from "@/components/exhibition/HorizonSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-text-primary relative">
      {/* Persistent Continuous Painting Crossfade Canvas */}
      <GalleryBackdrop />

      {/* Minimal Exhibition Header & Plate Rail */}
      <Header />
      <ExhibitionRail />

      <main className="flex-1 flex flex-col relative z-10">
        {/* Page 01 — The Beginning (The Voyage of Life: Childhood — Thomas Cole) */}
        <BeginningSection />

        {/* Page 02 — The Explorer (Wanderer Above the Sea of Fog — Caspar David Friedrich) */}
        <ExplorerSection />

        {/* Page 03 — The Workshop (Musei di Parma) */}
        <WorkshopSection />

        {/* Page 04 — The Discovery (Disputation of the Holy Sacrament — Raphael) */}
        <DiscoverySection />

        {/* Page 05 — The Academy (The School of Athens — Raphael) */}
        <AcademySection />

        {/* Page 06 — Beyond the Horizon (The Starry Night — Vincent van Gogh) */}
        <HorizonSection />
      </main>

      <Footer />
    </div>
  );
}
