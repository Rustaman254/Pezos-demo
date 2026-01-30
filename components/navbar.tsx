"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { ChevronDownIcon, ArrowRightIcon } from "@heroicons/react/24/outline"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"

export function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Hero section height is roughly the threshold
      // Let's use 100px as a starting point or dynamic height if possible
      // But for now, 500px is a safe bet for "past hero"
      const threshold = 500
      setIsSticky(window.scrollY > threshold)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={isSticky ? "h-[88px] w-full" : "w-full"}>
      <nav
        className={`w-full z-50 ${isSticky
          ? "fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl bg-white/80 backdrop-blur-lg shadow-2xl rounded-[2rem] border border-slate-200/50 p-4 py-3 animate-in fade-in slide-in-from-top-2 duration-500"
          : "relative bg-white p-6"
          }`}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-1 cursor-pointer">
              <span className="text-3xl font-black tracking-tighter text-slate-900">Pezos</span>
            </Link>

            {/* <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600">
            <button className="hover:text-black cursor-pointer font-bold text-black">EN</button>
            <span className="text-slate-300">|</span>
            <button className="hover:text-black cursor-pointer text-slate-400 hover:font-bold">ES</button>
          </div> */}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-6 text-sm font-medium text-slate-700">
              {/* Send Money Mega Menu */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 px-4 py-2 rounded-full cursor-pointer font-bold transition-colors">
                  Send Money <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>

                {/* Two Column Detailed Mega Menu */}
                <div className="absolute top-full left-0 w-[640px] bg-white shadow-2xl rounded-3xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 p-6 mt-4">
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                    {[
                      { country: "Mexico", code: "mx", sub: "Coppel, Elektra and 42 more" },
                      { country: "Guatemala", code: "gt", sub: "Banrural, Industrial Bank and 23 more" },
                      { country: "Honduras", code: "hn", sub: "Banco Atlántida, Banco de Occidente and 10 more" },
                      { country: "El Salvador", code: "sv", sub: "Banco Agrícola, FedeCrédito and 21 more" },
                      { country: "Dominican Republic", code: "do", sub: "BanReservas, Banco Popular and 10 more" },
                      { country: "Colombia", code: "co", sub: "Bancolombia, Banco Davivienda and 7 more" },
                      { country: "Nicaragua", code: "ni", sub: "Banco Ficohsa, BAC Credomatic and 2 more" },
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
                </div>
              </div>

              {/* Resources Mega Menu */}
              <div className="relative group">
                <button className="flex items-center gap-1 hover:text-felix-dark cursor-pointer py-2 font-bold">
                  Resources <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>

                <div className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 p-4 mt-4">
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Help & Guides</h3>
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

              <Link href="/business" className="hover:text-felix-dark cursor-pointer font-bold">
                Enterprise
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link href="/dashboard" className="text-sm font-bold text-slate-700 hover:text-felix-dark">
                    Dashboard
                  </Link>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <button onClick={logout} className="text-sm font-bold text-slate-500 hover:text-red-600 transition-colors">
                    Log out
                  </button>
                </div>
              ) : (
                <Link href="/login">
                  <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-6 py-6 transition-transform hover:scale-105 shadow-sm flex items-center gap-2 text-base">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <span>Start transaction</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Button would go here */}
        </div>
      </nav>
    </div>
  )
}