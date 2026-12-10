import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import ToolsSection from "@/components/ToolsSection";
import TaglineRevealSection from "@/components/TaglineRevealSection";
import PredatorSection from "@/components/PredatorSection";
import WorkflowSection from "@/components/WorkflowSection";
import ProofSection from "@/components/ProofSection";
import FaqSection from "@/components/FaqSection";
import CtaAndRequestSection from "@/components/CtaAndRequestSection";
import Footer from "@/components/Footer";
import PrivacyNotice from "@/components/PrivacyNotice";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ProblemSolutionSection />
        <ToolsSection />
        <TaglineRevealSection />
        <PredatorSection />
        <WorkflowSection />
        <ProofSection />
        <FaqSection />
        <CtaAndRequestSection />
      </main>
      <Footer />
      <PrivacyNotice />
    </div>
  );
}
