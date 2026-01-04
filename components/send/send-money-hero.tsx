"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Calculator } from "../calculator"

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
}

export function SendMoneyHero({ country }: { country: CountryData }) {
  return (
    <section className="bg-gradient-to-br from-felix-dark via-emerald-900 to-teal-900 py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-block mb-6">
          <span className="text-6xl">{country.flagEmoji}</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-black text-white mb-6 font-serif">
          Send money to <br className="md:hidden" />
          <span className="text-felix-cyan">{country.name}</span>
        </h1>

        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Fast, secure, and affordable money transfers to {country.name}. Send money in seconds through WhatsApp.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan-hover font-bold rounded-full px-8 py-6 text-lg cursor-pointer transition-all shadow-lg hover:shadow-xl">
                Start free transfer
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] p-0 border-none bg-transparent">
              <Calculator />
            </DialogContent>
          </Dialog>
          <Button
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 font-bold rounded-full px-8 py-6 text-lg cursor-pointer transition-all bg-transparent"
          >
            See exchange rates
          </Button>
        </div>

        <p className="text-white/70 text-sm mt-6">💰 First transaction fee-free • ⚡ Money arrives in seconds</p>
      </div>

      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-felix-cyan rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-400 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}
