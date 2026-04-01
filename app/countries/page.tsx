"use client"

import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { BusinessFooter } from "@/components/business/business-footer"
import { Button } from "@/components/ui/button"
import { ArrowRightIcon, GlobeAmericasIcon } from "@heroicons/react/24/outline"

export default function CountriesPage() {
    const regions = [
        {
            name: "Africa",
            description: "Our primary focus. Enabling seamless transfers to the continent's most vibrant economies.",
            countries: [
                { name: "Kenya", code: "ke", sub: "M-Pesa, Airtel Money, Bank Transfer" },
                { name: "Nigeria", code: "ng", sub: "Bank Transfer, Paga, Mobile Money" },
                { name: "Ghana", code: "gh", sub: "MTN, Vodafone, AirtelTigo" },
                { name: "Uganda", code: "ug", sub: "MTN, Airtel, Bank Transfer" },
                { name: "Tanzania", code: "tz", sub: "Vodacom, Tigo, Airtel" },
                { name: "Rwanda", code: "rw", sub: "MTN, Airtel, Bank Transfer" },
                { name: "Ethiopia", code: "et", sub: "CBE, Telebirr, Mobile Money" },
                { name: "Equatorial Guinea", code: "gq", sub: "Bank Transfer, Mobile Money" },
            ]
        },
        {
            name: "Latin America",
            description: "Fast-tracking payments to our partners across LATAM.",
            countries: [
                { name: "Mexico", code: "mx", sub: "Coppel, Elektra, Bank Transfer" },
                { name: "Colombia", code: "co", sub: "Bancolombia, Davivienda, Movii" },
                { name: "Guatemala", code: "gt", sub: "Banrural, Industrial, G&T" },
                { name: "Honduras", code: "hn", sub: "Atlántida, Occidente, Ficohsa" },
                { name: "El Salvador", code: "sv", sub: "Agrícola, FedeCrédito, Bank" },
                { name: "Dominican Republic", code: "do", sub: "BanReservas, Popular, Vimenca" },
            ]
        }
    ]

    return (
        <main className="min-h-screen bg-felix-dark flex flex-col">
            <Navbar isDark={true} />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-felix-cyan mb-8">
                        <GlobeAmericasIcon className="w-5 h-5" />
                        <span className="text-sm font-bold uppercase tracking-wider">Global Coverage</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 tracking-tight">
                        Supported Countries
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Glaxier Money is expanding rapidly across Africa and Latin America, bringing instant WhatsApp-based transfers to millions.
                    </p>
                </div>
            </section>

            {/* Regions & Countries */}
            <section className="pb-32 px-6">
                <div className="max-w-7xl mx-auto space-y-24">
                    {regions.map((region) => (
                        <div key={region.name} className="space-y-12">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-4xl font-bold text-white mb-4">{region.name}</h2>
                                    <p className="text-lg text-slate-400">{region.description}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {region.countries.map((country) => (
                                    <Link
                                        key={country.code}
                                        href={`/send/${country.name.toLowerCase().replace(/\s+/g, '-')}`}
                                        className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:bg-white/10 transition-all group"
                                    >
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shadow-lg">
                                                <img
                                                    src={`https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`}
                                                    alt={country.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <h3 className="text-xl font-bold text-white group-hover:text-felix-cyan transition-colors">
                                                {country.name}
                                            </h3>
                                        </div>
                                        <p className="text-sm text-slate-400 mb-6 line-clamp-2">
                                            {country.sub}
                                        </p>
                                        <div className="flex items-center gap-1 text-felix-cyan font-bold text-sm">
                                            Send now <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6 bg-white/5 border-y border-white/5">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">Don't see your country?</h2>
                    <p className="text-lg text-slate-400">
                        We're launching in new countries every month. Join our waitlist to be notified when we arrive in your region.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-12 py-8 text-xl shadow-xl shadow-felix-cyan/20">
                            Join the waitlist
                        </Button>
                        <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold rounded-full px-12 py-8 text-xl">
                            Contact Sales
                        </Button>
                    </div>
                </div>
            </section>

            <BusinessFooter />
        </main>
    )
}
