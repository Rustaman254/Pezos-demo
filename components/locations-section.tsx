"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Calculator } from "./calculator"

import {
  siWesternunion,
  siGooglepay,
  siMoneygram,
  siPaypal,
  siWise,
  siRevolut,
  siAirtel,
  siVisa,
  siMastercard,
  siApplepay,
  siSamsungpay,
  siCashapp,
} from "simple-icons/icons"

const partners = [
  { name: "Western Union", icon: siWesternunion },
  { name: "MoneyGram", icon: siMoneygram },
  { name: "Google Pay", icon: siGooglepay },
  { name: "Apple Pay", icon: siApplepay },
  { name: "PayPal", icon: siPaypal },
  { name: "Wise", icon: siWise },
  { name: "Revolut", icon: siRevolut },
  { name: "Cash App", icon: siCashapp },
  { name: "Visa", icon: siVisa },
  { name: "Mastercard", icon: siMastercard },
  { name: "Samsung Pay", icon: siSamsungpay },
  { name: "Airtel", icon: siAirtel },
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
              className="bg-white h-32 rounded-3xl flex items-center justify-center p-6 hover:shadow-md transition-all group"
            >
              <svg
                role="img"
                viewBox="0 0 24 24"
                className="h-16 w-16 transition-transform group-hover:scale-110"
                style={{ fill: `#${partner.icon.hex}` }}
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d={partner.icon.path} />
              </svg>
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
            See more payment methods
          </Button>
        </div>
      </div>
    </section>
  )
}
