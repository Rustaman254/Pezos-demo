"use client"

import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SendMoneyHero } from "@/components/send/send-money-hero"
import { SendMoneyCalculator } from "@/components/send/send-money-calculator"
import { WhyGlaxier Money } from "@/components/send/why-Glaxier Money"
import { SendMoneyFAQ } from "@/components/send/send-money-faq"
import { PayoutPartners } from "@/components/send/payout-partners"
import { TestimonialsSection } from "@/components/send/testimonials"
import { OtherCountriesSection } from "@/components/send/other-countries"
import { RecommendationSection } from "@/components/send/recommendation"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { countryData } from "@/lib/send-data"

export function SendMoneyClient({ country }: { country: string }) {
    const data = countryData[country] || countryData.kenya
    const { isAuthenticated } = useAuth()
    const router = useRouter()

    return (
        <main className="min-h-screen bg-white font-sans">
            <Navbar />
            <SendMoneyHero country={data} />
            <TestimonialsSection />
            <PayoutPartners country={data} />
            <WhyGlaxier Money country={data} />
            <SendMoneyCalculator country={data} />
            <SendMoneyFAQ country={data} />
            <RecommendationSection />
            <OtherCountriesSection />
            <Footer />
        </main>
    )
}

