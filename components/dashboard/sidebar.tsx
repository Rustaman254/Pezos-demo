"use client"

import {
  LayoutGrid,
  BarChart3,
  CreditCard,
  LogOut,
  Search,
  Send,
  Wallet,
  FileText,
  Users,
  ArrowLeftRight,
  GraduationCap,
  Heart,
  Shield,
  Lock,
  FileSearch,
  FileBarChart,
  Webhook,
  UsersRound,
  User,
  LifeBuoy,
  Bell,
  Settings,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { useState, useRef, useEffect } from "react"
import dummyData from "@/lib/dummy-data.json"
import { cn } from "@/lib/utils"

interface SidebarProps {
  className?: string
  onNavClick?: () => void
}

export function Sidebar({ className, onNavClick }: SidebarProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { logout, user } = useAuth()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }

    const query = searchQuery.toLowerCase()
    const results = []

    // Search Navigation
    const navResults = allNavItems
      .filter(item => item.label.toLowerCase().includes(query))
      .map(item => ({ type: "Page", title: item.label, subtitle: "Navigate", href: item.href, icon: item.icon }))
    results.push(...navResults)

    // Search Transactions (Activities)
    const newData = dummyData as any
    if (newData.activities) {
      const txResults = newData.activities
        .filter((tx: any) =>
          tx.activity.toLowerCase().includes(query) ||
          tx.orderId.toLowerCase().includes(query) ||
          tx.price.toLowerCase().includes(query)
        )
        .slice(0, 3)
        .map((tx: any) => ({
          type: "Transaction",
          title: tx.activity,
          subtitle: `${tx.price} • ${tx.date}`,
          href: "/transactions", // Ideally deep link
          icon: CreditCard
        }))
      results.push(...txResults)
    }

    // Search Reports
    if (newData.reports) {
      const reportResults = newData.reports
        .filter((r: any) => r.title.toLowerCase().includes(query))
        .slice(0, 2)
        .map((r: any) => ({
          type: "Report",
          title: r.title,
          subtitle: r.date,
          href: "/reports",
          icon: FileBarChart
        }))
      results.push(...reportResults)
    }

    // Search Beneficiaries
    if (newData.beneficiaries) {
      const benResults = newData.beneficiaries
        .filter((b: any) => b.name.toLowerCase().includes(query))
        .slice(0, 2)
        .map((b: any) => ({
          type: "Beneficiary",
          title: b.name,
          subtitle: b.bank,
          href: "/beneficiaries",
          icon: Users
        }))
      results.push(...benResults)
    }

    setSearchResults(results)
    setIsSearchOpen(true)
  }, [searchQuery])

  const handleResultClick = (href: string) => {
    router.push(href)
    setIsSearchOpen(false)
    setSearchQuery("")
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const allNavItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
    { href: "/wallets", label: "Wallets", icon: Wallet },
    { href: "/financials?tab=payments", label: "Payments", icon: Send },
    // { href: "/financials?tab=collections", label: "Collections", icon: FileText },
    // { href: "/financials?tab=transactions", label: "Transactions", icon: CreditCard },
    // { href: "/financials?tab=settlements", label: "Settlements", icon: ArrowLeftRight },
    { href: "/beneficiaries", label: "Beneficiaries", icon: Users },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/reports", label: "Reports", icon: FileBarChart },
    // Moved to More Menu
    // { href: "/api-webhooks", label: "API & Webhooks", icon: Webhook },
    // { href: "/team-roles", label: "Team & Roles", icon: UsersRound },
    // { href: "/account-settings", label: "Account Settings", icon: User },
  ]

  const getInitials = (name: string) => {
    if (!name) return "JD"
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className={cn("w-[280px] h-screen bg-white border-r border-gray-100 flex flex-col font-sans", className)}>
      {/* Logo */}
      <Link href="/" className="p-8 flex items-center gap-2" onClick={onNavClick}>
        <div className="w-12 h-12 rounded-xl bg-[#003b2f] flex items-center justify-center shadow-xl shadow-emerald-900/10 transition-transform hover:scale-105 active:scale-95">
          <div
            className="w-7 h-7 bg-[#3dfbe2] rounded"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
        </div>
        <span className="font-black text-2xl tracking-tighter text-[#003b2f]">Glaxier Money</span>
      </Link>

      {/* Search */}
      <div className="px-6 mb-6 relative" ref={searchRef}>
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#003b2f] transition-colors" />
          <input
            type="text"
            placeholder="Search console..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => { if (searchQuery) setIsSearchOpen(true) }}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent focus:border-gray-100 focus:bg-white rounded-xl text-xs focus:outline-none focus:ring-4 focus:ring-[#003b2f]/5 transition-all font-medium text-gray-900 shadow-sm"
          />
        </div>



        {/* Search Results Dropdown */}
        {isSearchOpen && searchResults.length > 0 && (
          <div className="absolute left-6 right-6 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
            <div className="max-h-[300px] overflow-y-auto py-2">
              {searchResults.map((result, i) => (
                <button
                  key={i}
                  onClick={() => handleResultClick(result.href)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 group transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-[#003b2f] group-hover:text-[#3dfbe2] transition-colors shrink-0">
                    <result.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">{result.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[9px] font-bold text-[#003b2f] uppercase tracking-widest bg-emerald-50 px-1 rounded">{result.type}</span>
                      <p className="text-[10px] text-gray-400 truncate font-medium">{result.subtitle}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 overflow-y-auto no-scrollbar flex flex-col">
        <div className="flex-1">
          {allNavItems.map((item) => {
            const Icon = item.icon
            let isActive = pathname === item.href
            if (item.href.includes('?')) {
              const [path, query] = item.href.split('?')
              const params = new URLSearchParams(query)
              const tab = params.get('tab')
              isActive = pathname === path && searchParams.get('tab') === tab
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavClick}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl mb-1.5 transition-all group ${isActive
                  ? "bg-[#003b2f] text-[#3dfbe2] shadow-xl shadow-emerald-900/20 active:scale-95"
                  : "hover:bg-gray-50 text-gray-400 hover:text-gray-900"
                  }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-[#3dfbe2]" : "group-hover:text-[#003b2f] transition-colors"}`} />
                <span className={`text-[13px] uppercase tracking-widest font-normal ${isActive ? "opacity-100 font-medium" : "opacity-70 group-hover:opacity-100"}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
          {/* The original `navItems.length === 0` check is removed as `allNavItems` is always populated */}
        </div>

        {/* Support at bottom */}
        <div className="mt-auto border-t border-gray-50 pt-6 mb-4">
          <Link
            href="/support"
            onClick={onNavClick}
            className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl mb-1.5 transition-all group ${pathname === "/support"
              ? "bg-[#003b2f] text-[#3dfbe2] shadow-xl shadow-emerald-900/20 active:scale-95"
              : "hover:bg-gray-50 text-gray-400 hover:text-gray-900"
              }`}
          >
            <LifeBuoy className={`w-5 h-5 ${pathname === "/support" ? "text-[#3dfbe2]" : "group-hover:text-[#003b2f]"}`} />
            <span className={`text-[13px] uppercase tracking-widest font-normal ${pathname === "/support" ? "opacity-100 font-medium" : "opacity-70 group-hover:opacity-100"}`}>
              Support
            </span>
          </Link>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all font-normal uppercase tracking-widest group"
          >
            <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <span className="text-[13px] opacity-70 group-hover:opacity-100">Log out</span>
          </button>
        </div>
      </nav>

      {/* Profile Section */}
      <div className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="bg-[#003b2f] rounded-3xl p-3 text-white shadow-2xl shadow-emerald-900/40 flex items-center gap-4 border border-white/5 relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
              {/* Decorative polish */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover:bg-white/10 transition-colors" />

              <div className="w-12 h-12 rounded-2xl bg-[#3dfbe2] flex items-center justify-center text-[#003b2f] font-bold text-lg shadow-lg border border-white/10 relative z-10">
                {getInitials(user?.name)}
              </div>
              <div className="flex-1 min-w-0 relative z-10">
                <p className="text-sm font-bold truncate leading-tight uppercase tracking-tight">{user?.name || "John Doe"}</p>
                <p className="text-[9px] text-white/40 truncate font-medium uppercase tracking-widest mt-0.5">{user?.email || "john@example.com"}</p>
              </div>
              <div className="relative z-10">
                <div className="w-2 h-2 rounded-full bg-[#3dfbe2] animate-pulse shadow-[0_0_8px_#3dfbe2]"></div>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="end" className="w-64 p-3 rounded-3xl border-gray-100 shadow-2xl mb-4 ml-4">
            <DropdownMenuLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">My Account</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/account-settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer group">
                <User className="w-4 h-4 text-gray-400 group-hover:text-[#003b2f] transition-colors" />
                <span className="text-sm font-bold text-gray-600 group-hover:text-[#003b2f]">Profile</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/notifications" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer group">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-red-500 absolute -top-0.5 -right-0.5 border-2 border-white" />
                  <Users className="w-4 h-4 text-gray-400 group-hover:text-[#003b2f] transition-colors" />
                </div>
                <span className="text-sm font-bold text-gray-600 group-hover:text-[#003b2f]">Notifications</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/account-settings" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer group">
                <Shield className="w-4 h-4 text-gray-400 group-hover:text-[#003b2f] transition-colors" />
                <span className="text-sm font-bold text-gray-600 group-hover:text-[#003b2f]">Settings</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-2 bg-gray-50" />

            <DropdownMenuLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">Organization</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/team-roles" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer group">
                <UsersRound className="w-4 h-4 text-gray-400 group-hover:text-[#003b2f] transition-colors" />
                <span className="text-sm font-bold text-gray-600 group-hover:text-[#003b2f]">Teams & Roles</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/api-webhooks" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer group">
                <Webhook className="w-4 h-4 text-gray-400 group-hover:text-[#003b2f] transition-colors" />
                <span className="text-sm font-bold text-gray-600 group-hover:text-[#003b2f]">API & Webhooks</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-2 bg-gray-50" />

            <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 cursor-pointer group text-red-600 focus:text-red-700 focus:bg-red-50">
              <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              <span className="text-sm font-bold">Log Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
