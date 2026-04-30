import TopologyBackground from "@/components/TopologyBackground";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ProjectMatrix from "@/components/ProjectMatrix";
import TacticalScheduler from "@/components/TacticalScheduler";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a]">
      {/* Topology animated background */}
      <TopologyBackground />

      {/* Radial vignette overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.04) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <HeroSection />
        <StatsBar />
        <ProjectMatrix />
        <TacticalScheduler />
        <Footer />
      </div>
    </main>
  );
}
