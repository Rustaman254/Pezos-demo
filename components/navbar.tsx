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
      // Hero section is approximately 60vh, so we'll use that as threshold
      const heroHeight = window.innerHeight * 0.6
      setIsSticky(window.scrollY > heroHeight)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`flex items-center justify-between px-6 py-4 w-full transition-all duration-300 z-50 ${isSticky
          ? "fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white relative"
        }`}
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-1 cursor-pointer">
            <span className="text-3xl font-black tracking-tighter text-slate-900">Pezos</span>
          </Link>

          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600">
            <button className="hover:text-black cursor-pointer font-bold text-black">EN</button>
            <span className="text-slate-300">|</span>
            <button className="hover:text-black cursor-pointer text-slate-400 hover:font-bold">ES</button>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 text-sm font-medium text-slate-700">
            {/* Mega Menu - Services */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-felix-dark cursor-pointer py-2 font-bold">
                Services <ChevronDownIcon className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>

              {/* Three Column Mega Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] bg-white shadow-2xl rounded-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 p-8 mt-2">
                <div className="grid grid-cols-3 gap-8">
                  {/* Column 1: Send Money */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Send Money</h3>
                    <div className="space-y-1">
                      <Link
                        href="/send/kenya"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors group/item"
                      >
                        <div className="flex items-center justify-between">
                          <span>🇰🇪 To Kenya</span>
                          <ArrowRightIcon className="h-4 w-4 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                      <Link
                        href="/send/uganda"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors group/item"
                      >
                        <div className="flex items-center justify-between">
                          <span>🇺🇬 To Uganda</span>
                          <ArrowRightIcon className="h-4 w-4 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                      <Link
                        href="/send/tanzania"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors group/item"
                      >
                        <div className="flex items-center justify-between">
                          <span>🇹🇿 To Tanzania</span>
                          <ArrowRightIcon className="h-4 w-4 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                      <Link
                        href="/send/rwanda"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors group/item"
                      >
                        <div className="flex items-center justify-between">
                          <span>🇷🇼 To Rwanda</span>
                          <ArrowRightIcon className="h-4 w-4 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        </div>
                      </Link>
                      <div className="pt-2 mt-2 border-t border-slate-100">
                        <Link
                          href="/send"
                          className="block px-4 py-2.5 hover:bg-felix-dark/5 rounded-lg text-felix-dark hover:text-felix-dark cursor-pointer font-bold transition-colors"
                        >
                          View All Countries →
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Column 2: Resources */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Resources</h3>
                    <div className="space-y-1">
                      <Link
                        href="/help"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Help Center
                      </Link>
                      <Link
                        href="/blog"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Blog
                      </Link>
                      <Link
                        href="/api"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        API Documentation
                      </Link>
                      <Link
                        href="/developers"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Developer Guides
                      </Link>
                      <Link
                        href="/help#faq"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        FAQs
                      </Link>
                    </div>
                  </div>

                  {/* Column 3: Company */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Company</h3>
                    <div className="space-y-1">
                      <Link
                        href="/about"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        About Us
                      </Link>
                      <Link
                        href="/careers"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Careers
                      </Link>
                      <Link
                        href="/support"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Contact
                      </Link>
                      <Link
                        href="/legal"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Legal
                      </Link>
                      <Link
                        href="/legal#privacy"
                        className="block px-4 py-2.5 hover:bg-felix-cyan/10 rounded-lg text-slate-700 hover:text-felix-dark cursor-pointer font-medium transition-colors"
                      >
                        Privacy Policy
                      </Link>
                    </div>
                  </div>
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
              <>
                <Link href="/login" className="text-sm font-bold text-slate-700 hover:text-felix-dark flex items-center gap-1">
                  <span>Log in</span>
                </Link>
                <Link href="/signup">
                  <Button className="bg-felix-dark text-white hover:bg-felix-dark-hover font-bold rounded-full px-6 transition-colors shadow-sm flex items-center gap-2">
                    <span>Sign up</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button would go here */}
      </div>
    </nav>
  )
}
