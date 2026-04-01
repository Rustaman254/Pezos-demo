"use client"

import Link from "next/link"
import { ArrowRightIcon } from "@heroicons/react/24/outline"

export function OtherCountriesSection() {
  const countries = [
    { name: "Guatemala", flag: "🇬🇹", code: "gt" },
    { name: "Colombia", flag: "🇨🇴", code: "co" },
    { name: "Honduras", flag: "🇭🇳", code: "hn" },
    { name: "El Salvador", flag: "🇸🇻", code: "sv" },
    { name: "Nicaragua", flag: "🇳🇮", code: "ni" },
    { name: "Dominican Republic", flag: "🇩🇴", code: "do" }
  ]

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#003b2f] mb-4">
            Where else can I send <br /> money with <span className="text-[#00b09b]">Glaxier Money</span>?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((c) => (
            <Link
              key={c.code}
              href={`/send/${c.name.toLowerCase().replace(" ", "-")}`}
              className="bg-white p-8 rounded-[2rem] flex items-center justify-between border border-slate-100 hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-6">
                <span className="text-5xl">{c.flag}</span>
                <span className="text-xl font-black text-[#003b2f]">Send money to {c.name}</span>
              </div>
              <ArrowRightIcon className="w-6 h-6 text-[#00b09b] transform group-hover:translate-x-2 transition-transform" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
