"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { ChevronDownIcon, ArrowRightIcon } from "@heroicons/react/24/outline"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"

export function Navbar({ isDark = false, onOpenCalculator }: { isDark?: boolean; onOpenCalculator?: () => void }) {
  const { isAuthenticated, logout } = useAuth()
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Become sticky after scrolling ~50% of the hero section height (min-h-[60vh] = ~60% of viewport)
      // So 50% of that = ~30vh
      const stickyThreshold = window.innerHeight * 0.3
      setIsSticky(window.scrollY > stickyThreshold)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Reserve space in the document flow only when sticky (prevents content jump) */}
      {isSticky && <div className="h-[72px] w-full" />}

      <nav
        className={`w-full z-50 transition-all py-[1rem] duration-300 ${isSticky
          ? `fixed top-0 left-0 right-0 animate-in fade-in slide-in-from-top-2 duration-300 ${isDark
            ? "bg-felix-dark/95 backdrop-blur-lg border-b border-white/10 shadow-lg"
            : "bg-white/95 backdrop-blur-lg border-b border-slate-200/80 shadow-md"
          }`
          : isDark
            ? "relative bg-felix-dark"
            : "relative bg-white"
          }`}
        style={{ fontFamily: 'Saans, Verdana, sans-serif' }}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-1 cursor-pointer">
              <span className={`text-3xl font-black tracking-tighter ${isDark ? "text-white" : "text-slate-900"}`}>Glaxier Money</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className={`flex items-center gap-6 text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
              {/* Send Money Mega Menu */}
              <div className="relative group">
                <button className={`flex items-center gap-1.5 px-4 py-2 rounded-full cursor-pointer font-bold transition-colors ${isDark
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                  }`}>
                  Send Money <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>

                {/* Two Column Detailed Mega Menu */}
                <div className="absolute top-full left-0 w-[640px] bg-white shadow-2xl rounded-3xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 p-6 mt-4">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                    {[
                      { country: "Mexico", code: "mx", sub: "Coppel, Elektra and 50,000 more" },
                      { country: "Colombia", code: "co", sub: "Bancolombia, Nequi, Daviplata and 35,000 more" },
                      { country: "Kenya", code: "ke", sub: "M-Pesa, Airtel Money and 15 more" },
                      { country: "Nigeria", code: "ng", sub: "Bank Transfer, Paga and 20 more" },
                      { country: "Ghana", code: "gh", sub: "MTN, Vodafone and 12 more" },
                      { country: "Uganda", code: "ug", sub: "MTN, Airtel and 10 more" },
                      { country: "Tanzania", code: "tz", sub: "Vodacom, Tigo and 8 more" },
                      { country: "Rwanda", code: "rw", sub: "MTN, Airtel and 5 more" },
                      { country: "Ethiopia", code: "et", sub: "Commercial Bank, Telebirr and 3 more" },
                    ].map((item) => (
                      <Link
                        key={item.code}
                        href={`/send/${item.country.toLowerCase().replace(" ", "-")}`}
                        className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors group/item"
                      >
                        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-slate-100 shadow-sm">
                          <img
                            src={`https://flagicons.lipis.dev/flags/4x3/${item.code}.svg`}
                            alt={item.country}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover/item:text-felix-dark transition-colors">
                            Send money to {item.country}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 leading-tight">
                            {item.sub}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <Link
                      href="/countries"
                      className="flex items-center justify-center gap-2 py-2 text-sm font-bold text-felix-dark hover:text-felix-dark/80 transition-colors"
                    >
                      See more countries <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Resources Mega Menu */}
              <div className="relative group">
                <button className={`flex items-center gap-1 cursor-pointer py-2 font-bold ${isDark ? "text-white hover:text-felix-cyan" : "hover:text-felix-dark"}`}>
                  Resources <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>

                <div className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 p-4 mt-4">
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Help &amp; Guides</h3>
                    {[
                      { name: "Help Center", href: "/help" },
                      { name: "Blog", href: "/blog" },
                      { name: "API Documentation", href: "/api" },
                      { name: "Developer Guides", href: "/developers" },
                      { name: "FAQs", href: "/help#faq" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block px-3 py-2 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                    <div className="my-2 border-t border-slate-100" />
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Company</h3>
                    {[
                      { name: "About Us", href: "/about" },
                      { name: "Careers", href: "/careers" },
                      { name: "Contact", href: "/support" },
                      { name: "Legal", href: "/legal" },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="block px-3 py-2 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <Link href="/business" className={`cursor-pointer font-bold ${isDark ? "text-white hover:text-felix-cyan" : "hover:text-felix-dark"}`}>
                Enterprise
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link href="/dashboard" className={`text-sm font-bold ${isDark ? "text-slate-300 hover:text-white" : "text-slate-700 hover:text-felix-dark"}`}>
                    Dashboard
                  </Link>
                  <div className={`h-4 w-px ${isDark ? "bg-white/20" : "bg-slate-200"}`}></div>
                  <button onClick={logout} className={`text-sm font-bold transition-colors ${isDark ? "text-slate-400 hover:text-red-400" : "text-slate-500 hover:text-red-600"}`}>
                    Log out
                  </button>
                </div>
              ) : (
                <button
                  onClick={(e) => {
                    if (onOpenCalculator) {
                      e.preventDefault()
                      onOpenCalculator()
                    }
                  }}
                  className="bg-felix-cyan font-bold text-[#082422] hover:bg-[#b3fff5]/90 cursor-pointer rounded-full px-8 py-3 transition-transform hover:scale-105 shadow-lg shadow-[#b3fff5]/20 flex items-center gap-2 text-sm tracking-widest border-none"
                  style={{ fontFamily: "Saans, Verdana, sans-serif" }}
                >
                  Start Transaction
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}