"use client"

import { ArrowRight } from "lucide-react"

interface TopBannerProps {
  onOpenCalculator?: () => void
}

export function TopBanner({ onOpenCalculator }: TopBannerProps) {
  return (
    <div
      onClick={onOpenCalculator}
      className="bg-felix-cyan text-felix-dark py-2 px-4 text-center text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer hover:underline"
    >
      <span>No fee on your first transaction</span>
      <ArrowRight className="h-4 w-4" />
    </div>
  )
}
