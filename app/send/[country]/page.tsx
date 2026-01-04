"use client"

import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SendMoneyHero } from "@/components/send/send-money-hero"
import { SendMoneyCalculator } from "@/components/send/send-money-calculator"
import { WhyPezos } from "@/components/send/why-pezos"
import { SendMoneyFAQ } from "@/components/send/send-money-faq"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const countryData: Record<
  string,
  {
    name: string
    currency: string
    currencyCode: string
    rate: number
    flagEmoji: string
  }
> = {
  kenya: {
    name: "Kenya",
    currency: "Kenyan Shilling",
    currencyCode: "KES",
    rate: 129.5,
    flagEmoji: "🇰🇪",
  },
  uganda: {
    name: "Uganda",
    currency: "Ugandan Shilling",
    currencyCode: "UGX",
    rate: 3680.0,
    flagEmoji: "🇺🇬",
  },
  tanzania: {
    name: "Tanzania",
    currency: "Tanzanian Shilling",
    currencyCode: "TZS",
    rate: 2580.0,
    flagEmoji: "🇹🇿",
  },
}

export default function SendMoneyPage({ params }: { params: { country: string } }) {
  const { country } = params
  const data = countryData[country] || countryData.kenya
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      const savedUser = localStorage.getItem('pezos_money_user');
      if (!savedUser) {
        router.push(`/login?redirect=/send/${country}`)
      }
    }
  }, [isAuthenticated, router, country])

  if (!isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center bg-white font-sans">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#003b2f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-500 font-bold">Checking authentication...</p>
      </div>
    </div>
  }

  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner />
      <Navbar />
      <SendMoneyHero country={data} />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <SendMoneyCalculator country={data} />
        <WhyPezos country={data} />
        <SendMoneyFAQ country={data} />
        <Footer />
      </div>
    </main>
  )
}
