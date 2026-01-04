import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { BusinessHero } from "@/components/business/business-hero"
import { TrustedCompanies } from "@/components/business/trusted-companies"
import { WhyPezos } from "@/components/business/why-pezos"
import { PartnershipTabs } from "@/components/business/partnership-tabs"
import { ApiSection } from "@/components/business/api-section"
import { Footer } from "@/components/footer"

export default function BusinessPage() {
  return (
    <main className="min-h-screen bg-white font-sans selection:bg-felix-cyan selection:text-felix-dark">
      <TopBanner />
      <Navbar />
      <BusinessHero />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <TrustedCompanies />
        <WhyPezos />
        <PartnershipTabs />
        <ApiSection />
        <Footer />
      </div>
    </main>
  )
}
