import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProofDashboards from "@/components/ProofDashboards";
import Process from "@/components/Process";
import BreakEven from "@/components/BreakEven";
import EcomClients from "@/components/EcomClients";
import LeadGenClients from "@/components/LeadGenClients";
import ChaosToProfit from "@/components/ChaosToProfit";
import AuditSocialProof from "@/components/AuditSocialProof";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <FadeIn>
        <ProofDashboards />
      </FadeIn>
      <FadeIn>
        <Process />
      </FadeIn>
      <FadeIn>
        <BreakEven />
      </FadeIn>
      <FadeIn>
        <EcomClients />
      </FadeIn>
      <FadeIn>
        <LeadGenClients />
      </FadeIn>
      <FadeIn>
        <ChaosToProfit />
      </FadeIn>
      <FadeIn>
        <AuditSocialProof />
      </FadeIn>
      <Footer />
    </main>
  );
}
