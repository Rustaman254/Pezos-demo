"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { ChevronDownIcon, ArrowRightIcon } from "@heroicons/react/24/outline"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"

export function Navbar({ isDark = false }: { isDark?: boolean }) {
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
        className={`w-full z-50 transition-all duration-300 ${isSticky
            ? `fixed top-0 left-0 right-0 animate-in fade-in slide-in-from-top-2 duration-300 ${isDark
              ? "bg-felix-dark/95 backdrop-blur-lg border-b border-white/10 shadow-lg"
              : "bg-white/95 backdrop-blur-lg border-b border-slate-200/80 shadow-md"
            }`
            : isDark
              ? "relative bg-felix-dark"
              : "relative bg-white"
          }`}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-1 cursor-pointer">
              <span className={`text-3xl font-black tracking-tighter ${isDark ? "text-white" : "text-slate-900"}`}>Pezos</span>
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
                      { country: "Kenya", code: "ke", sub: "M-Pesa, Airtel Money and 15 more" },
                      { country: "Uganda", code: "ug", sub: "MTN, Airtel and 10 more" },
                      { country: "Tanzania", code: "tz", sub: "Vodacom, Tigo and 8 more" },
                      { country: "Nigeria", code: "ng", sub: "Bank Transfer, Paga and 20 more" },
                      { country: "Ghana", code: "gh", sub: "MTN, Vodafone and 12 more" },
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
                <Link href="/login">
                  <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-6 py-2 transition-transform hover:scale-105 shadow-sm flex items-center gap-2 text-base border-none">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>Start transaction</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}