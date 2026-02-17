"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "@heroicons/react/24/outline"

export default function NotFound() {
    return (
        <main className="min-h-screen bg-felix-dark flex flex-col">
            <Navbar isDark={true} />

            <div className="flex-grow flex items-center justify-center px-6 py-24">
                <div className="max-w-7xl mx-auto w-full text-center">
                    <div className="relative mb-12">
                        <h1 className="text-[12rem] md:text-[20rem] font-black text-white/5 leading-none select-none">
                            404
                        </h1>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex flex-col items-center gap-6">
                                <div className="w-24 h-24 bg-felix-cyan rounded-3xl flex items-center justify-center animate-bounce shadow-2xl shadow-felix-cyan/20">
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-felix-dark">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                                    </svg>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
                                    Lost in transition?
                                </h2>
                            </div>
                        </div>
                    </div>

                    <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                        We couldn't find the page you're looking for. It might have been moved, deleted, or never existed in the first place.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/">
                            <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-12 py-8 text-xl shadow-xl shadow-felix-cyan/20 flex items-center gap-3">
                                <ArrowLeftIcon className="w-6 h-6" />
                                Return Home
                            </Button>
                        </Link>
                        <Link href="/support">
                            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold rounded-full px-12 py-8 text-xl">
                                Contact Support
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    )
}
