"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Calculator } from "../calculator"

export function BusinessHero() {
  return (
    <section className="bg-felix-dark text-white py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Pezos partners with platforms building the future of global payments
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            From digital wallets and financial institutions to fintech enablers, we provide the tools and rails to move
            money from the U.S. to East Africa securely, quickly, and intuitively.
          </p>
          <div className="flex flex-wrap gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-8 py-6 text-lg cursor-pointer transition-all shadow-lg hover:shadow-xl">
                  Get in touch
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] p-0 border-none bg-transparent">
                <Calculator />
              </DialogContent>
            </Dialog>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-felix-dark font-bold rounded-full px-8 py-6 text-lg cursor-pointer transition-all bg-transparent"
            >
              View documentation <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
