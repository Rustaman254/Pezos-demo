"use client"

import { Sidebar } from "./sidebar"
import { TopNav } from "./top-nav"
import type { ReactNode } from "react"

import { Suspense } from "react"

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      <Suspense fallback={<div className="w-[280px] bg-white border-r border-gray-100 hidden md:flex" />}>
        <Sidebar className="hidden md:flex" />
      </Suspense>
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  )
}
