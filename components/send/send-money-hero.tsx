"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { Star } from "lucide-react"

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

export function SendMoneyHero({ country }: { country: CountryData }) {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const handleStartTransfer = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault()
      router.push(`/login?redirect=/send/${country.code || country.name.toLowerCase()}`)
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

          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.05] tracking-tight">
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

        {/* Realistic Phone Mockup based on Screenshot */}
        <div className="flex-1 flex justify-center lg:justify-end relative pr-4">
          <div className="relative w-[340px] h-[680px] bg-white rounded-[3.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[12px] border-[#1a1a1a] z-10 overflow-hidden">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-[#1a1a1a] rounded-b-3xl z-30"></div>
            
            {/* App UI */}
            <div className="h-full bg-slate-50 relative">
               {/* Chat Header */}
               <div className="bg-[#003b2f] p-6 pt-10 text-white flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-700"></div>
                  <div>
                    <div className="font-bold text-sm">Félix</div>
                    <div className="text-[10px] opacity-70">online</div>
                  </div>
               </div>

               {/* Chat Bubbles */}
               <div className="p-4 space-y-4">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] border border-slate-100">
                    <p className="text-xs text-slate-700 font-medium">¡Hola! Quiero enviar dinero a {country.name} {country.flagEmoji}</p>
                    <span className="text-[9px] text-slate-400 block mt-1 text-right">10:45 AM</span>
                  </div>

                  <div className="bg-[#003b2f] text-white p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] ml-auto">
                    <p className="text-xs font-medium">¡Con gusto! El tipo de cambio actual es:</p>
                    <div className="bg-white/10 rounded-xl p-2 mt-2 font-bold text-sm text-center">
                       1 USD = {country.rate} {country.currencyCode}
                    </div>
                    <span className="text-[9px] opacity-70 block mt-1 text-right">10:45 AM</span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl shadow-md border border-slate-100 mt-6 overflow-hidden">
                     <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-full bg-[#00b09b] flex items-center justify-center text-white text-[10px] font-bold">F</div>
                        <span className="text-xs font-bold text-[#003b2f]">Resumen del envío</span>
                     </div>
                     <div className="space-y-2 text-[11px]">
                        <div className="flex justify-between">
                           <span className="text-slate-400">Tú envías</span>
                           <span className="font-bold">$100.00 USD</span>
                        </div>
                        <div className="flex justify-between text-[#00b09b] font-bold bg-[#00b09b]/5 p-1 rounded">
                           <span>Comisión</span>
                           <span>$0.00</span>
                        </div>
                        <div className="flex justify-between border-t border-slate-100 pt-2 font-black text-sm text-[#003b2f]">
                           <span>Reciben</span>
                           <span>{(100 * country.rate).toFixed(2)} {country.currencyCode}</span>
                        </div>
                     </div>
                     <button className="w-full bg-[#003b2f] text-white py-2 rounded-xl mt-4 text-[11px] font-black">
                        Confirmar envío
                     </button>
                  </div>
               </div>
            </div>
          </div>
          
          {/* Decorative Backdrops */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00b09b]/5 rounded-full blur-[100px] -z-0"></div>
        </div>
      </div>
    </section>
  )
}


