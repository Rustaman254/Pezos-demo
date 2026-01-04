"use client"

import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth-provider"

export function TopNav() {
  const pathname = usePathname()

  // Extract the current page from the pathname for the breadcrumb
  const getPageName = (path: string) => {
    if (path === "/dashboard") return "Dashboard"
    const name = path.split("/").pop() || "Dashboard"
    return name
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <div className="h-16 flex items-center justify-between px-6">
      {/* Left: Breadcrumb */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400 font-medium">Pezos</span>
          <span className="text-gray-300">/</span>
          <span className="font-bold text-[#003b2f]">{getPageName(pathname)}</span>
        </div>
      </div>

      {/* Search Bar in Header for production feel */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-100/50 rounded-lg border border-gray-200/50">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status:</span>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Normal</span>
        </div>
      </div>
    </div>
  )
}
