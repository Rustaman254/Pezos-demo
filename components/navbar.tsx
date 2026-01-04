"use client"

import Link from "next/link"
import { ChevronDown, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"

export function Navbar() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full bg-white relative z-50">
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
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-felix-dark cursor-pointer py-2 font-bold">
              Send Money <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50 p-2">
              <Link
                href="/send/kenya"
                className="block px-4 py-2 hover:bg-slate-50 rounded-lg text-slate-600 hover:text-felix-dark cursor-pointer font-medium"
              >
                To Kenya
              </Link>
              <Link
                href="/send/uganda"
                className="block px-4 py-2 hover:bg-slate-50 rounded-lg text-slate-600 hover:text-felix-dark cursor-pointer font-medium"
              >
                To Uganda
              </Link>
              <Link
                href="/send/tanzania"
                className="block px-4 py-2 hover:bg-slate-50 rounded-lg text-slate-600 hover:text-felix-dark cursor-pointer font-medium"
              >
                To Tanzania
              </Link>
            </div>
          </div>

          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-felix-dark cursor-pointer py-2 font-bold">
              Resources <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 w-48 bg-white shadow-xl rounded-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 z-50 p-2">
              <Link
                href="/help"
                className="block px-4 py-2 hover:bg-slate-50 rounded-lg text-slate-600 hover:text-felix-dark cursor-pointer font-medium"
              >
                Help Center
              </Link>
              <Link
                href="/blog"
                className="block px-4 py-2 hover:bg-slate-50 rounded-lg text-slate-600 hover:text-felix-dark cursor-pointer font-medium"
              >
                Blog
              </Link>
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
              <Link href="/login" className="text-sm font-bold text-slate-700 hover:text-felix-dark">
                Log in
              </Link>
              <Link href="/signup">
                <Button className="bg-felix-dark text-white hover:bg-felix-dark-hover font-bold rounded-full px-6 transition-colors shadow-sm">
                  Sign up
                </Button>
              </Link>
            </>
          )}

          <Link href="/send/kenya">
            <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan-hover font-bold rounded-full px-6 cursor-pointer transition-colors shadow-sm hover:shadow-md ml-2">
              Start transaction
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Menu Button would go here */}
    </nav>
  )
}
