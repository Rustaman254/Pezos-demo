"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { Star } from "lucide-react"
import { Calculator } from "../calculator"

interface Partner {
  name: string
  logo?: string
}

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
  partners: Partner[]
  deliveryTime: string
  receivingPlaces?: string
  code: string
}

export function SendMoneyHero({
  country,
  onOpenCalculator,
}: {
  country: CountryData
  onOpenCalculator?: () => void
}) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const handleStartTransfer = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault()
      if (onOpenCalculator) {
        onOpenCalculator()
      } else {
        router.push(`/login?redirect=/send/${country.code || country.name.toLowerCase()}`)
      }
    }
  }

  return (
    <section className="bg-white text-[#003b2f] py-12 md:py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-1 mb-8">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-[#00b67a] text-[#00b67a]" />
              ))}
            </div>
            <span className="text-sm font-bold ml-2">Trustpilot</span>
            <span className="text-sm font-medium text-slate-400 ml-2">Excellent</span>
          </div>

          <h1 className="md:text-7xl !text-[3.5rem] font-black mb-8 leading-[1.05] tracking-tight">
            Send money to <br />
            {country.name} <br />
            by <span className="text-[#00b09b]">WhatsApp</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-500 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed font-medium">
            Fast, secure, and the best exchange rate. <br className="hidden md:block" />
            No apps, just WhatsApp.
          </p>

          <Button
            onClick={handleStartTransfer}
            className="bg-[#003b2f] text-white hover:bg-[#003b2f]/90 font-black rounded-full px-12 py-8 text-2xl cursor-pointer transition-all shadow-xl hover:scale-105 active:scale-95 border-none mb-4"
          >
            Send Money Now
          </Button>

          <div className="flex items-center justify-center md:justify-start gap-2 mt-4 text-[#00b09b] font-bold">
            <span className="flex h-2.5 w-2.5 rounded-full bg-[#00b09b] animate-pulse"></span>
            Promo on your first transaction
          </div>
        </div>

        <div className="flex-1 flex justify-center lg:justify-end relative pr-4">
          <Calculator />

          {/* Decorative Backdrops */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00b09b]/5 rounded-full blur-[100px] -z-0"></div>
        </div>
      </div>
    </section>
  )
}


