"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Calculator } from "./calculator"

const partners = [
  { name: "M-Pesa", logo: "/logos/mpesa.jpg" },
  { name: "Equity Bank", logo: "/logos/equity.jpg" },
  { name: "KCB", logo: "/logos/kcb.jpg" },
  { name: "Co-op Bank", logo: "/logos/coop.jpg" },
  { name: "Airtel Money", logo: "/logos/airtel.jpg" },
  { name: "T-Kash", logo: "/logos/tkash.jpg" },
  { name: "Family Bank", logo: "/logos/family.jpg" },
  { name: "NCBA", logo: "/logos/ncba.jpg" },
  { name: "Stanbic", logo: "/logos/stanbic.jpg" },
  { name: "DTB", logo: "/logos/dtb.jpg" },
  { name: "Absa", logo: "/logos/absa.jpg" },
  { name: "I&M Bank", logo: "/logos/im.jpg" },
]

export function LocationsSection() {
  return (
    <section className="bg-[#f2f2f2] py-20 px-6 rounded-t-[3rem] -mt-8 relative z-0">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif-heading font-bold text-slate-900 mb-6 tracking-tight">
          Over 40,000 locations
          <br />
          to send your money
        </h2>
        <p className="text-slate-600 text-lg mb-12 max-w-2xl mx-auto">
          Send from the United States to bank accounts, mobile wallets and to withdraw cash in Kenya, Uganda, Tanzania,
          Rwanda, and South Sudan
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white h-20 rounded-xl flex items-center justify-center p-4 hover:shadow-sm transition-shadow"
            >
              <img
                src={partner.logo || "/placeholder.svg"}
                alt={`${partner.name} logo`}
                className="h-10 w-auto object-contain"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-felix-dark text-white rounded-full px-8 py-6 text-lg font-bold hover:bg-felix-dark-hover cursor-pointer">
                Start free transaction
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] p-0 border-none bg-transparent">
              <Calculator />
            </DialogContent>
          </Dialog>
          <Button variant="link" className="text-slate-500 font-medium underline decoration-slate-300 cursor-pointer">
            See all locations
          </Button>
        </div>
      </div>
    </section>
  )
}
