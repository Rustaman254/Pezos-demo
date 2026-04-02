"use client"

import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SendMoneyHero } from "@/components/send/send-money-hero"
import { SendMoneyCalculator } from "@/components/send/send-money-calculator"
import { WhyPezos } from "@/components/send/why-pezos"
import { SendMoneyFAQ } from "@/components/send/send-money-faq"
import { PayoutPartners } from "@/components/send/payout-partners"
import { TestimonialsSection } from "@/components/send/testimonials"
import { OtherCountriesSection } from "@/components/send/other-countries"
import { RecommendationSection } from "@/components/send/recommendation"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { countryData } from "@/lib/send-data"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Calculator } from "@/components/calculator"

export function SendMoneyClient({ country }: { country: string }) {
  const data = countryData[country] || countryData.kenya
  const { isAuthenticated } = useAuth()
  const router = useRouter()
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false)

  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner onOpenCalculator={() => setIsCalculatorOpen(true)} />
      <Navbar onOpenCalculator={() => setIsCalculatorOpen(true)} />
      <SendMoneyHero country={data} onOpenCalculator={() => setIsCalculatorOpen(true)} />
      <TestimonialsSection />
      <PayoutPartners country={data} />
      <WhyPezos country={data} />
      <SendMoneyCalculator country={data} />
      <SendMoneyFAQ country={data} />
      <RecommendationSection />
      <OtherCountriesSection />
      <Footer />

      <Dialog open={isCalculatorOpen} onOpenChange={setIsCalculatorOpen}>
        <DialogContent className="sm:max-w-[500px] p-0 gap-0 bg-transparent border-none">
          <Calculator />
        </DialogContent>
      </Dialog>
    </main>
  )
}

