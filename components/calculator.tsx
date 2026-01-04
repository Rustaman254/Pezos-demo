"use client"

import { useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Calculator() {
  const [amount, setAmount] = useState("200")
  const exchangeRate = 129.5

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-2xl max-w-md w-full relative z-10">
      {/* Destination Selector */}
      <div className="mb-6">
        <button className="w-full flex items-center justify-between p-3 border rounded-xl hover:border-gray-400 transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-100 border relative">
              <svg viewBox="0 0 32 32" className="w-full h-full object-cover">
                <rect width="32" height="32" fill="black" />
                <rect y="10" width="32" height="12" fill="white" />
                <rect y="11" width="32" height="10" fill="#BB0000" />
                <rect y="21" width="32" height="11" fill="#006600" />
                <path
                  d="M16 6 C 16 6, 8 10, 8 16 C 8 22, 16 26, 16 26 C 16 26, 24 22, 24 16 C 24 10, 16 6, 16 6 Z"
                  fill="#BB0000"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </svg>
            </div>
            <span className="font-semibold text-slate-800">Send to Kenya</span>
          </div>
          <ChevronDown className="h-5 w-5 text-gray-500" />
        </button>
      </div>

      {/* Sending Amount */}
      <div className="bg-gray-100 rounded-xl p-4 mb-2">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-500 font-medium">You send</span>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-200">
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <rect width="32" height="32" fill="#B22234" />
                <rect y="3" width="32" height="3" fill="white" />
                <rect y="9" width="32" height="3" fill="white" />
                <rect y="15" width="32" height="3" fill="white" />
                <rect y="21" width="32" height="3" fill="white" />
                <rect y="27" width="32" height="3" fill="white" />
                <rect width="14" height="18" fill="#3C3B6E" />
              </svg>
            </div>
            <span className="font-bold text-slate-800">USD</span>
          </div>
        </div>
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full bg-transparent text-2xl font-bold text-slate-900 outline-none"
        />
      </div>

      {/* Promo Box */}
      <div className="bg-felix-lime rounded-xl p-3 mb-2 flex items-center gap-3 relative overflow-hidden">
        <div className="bg-black/10 p-1.5 rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              fill="black"
              stroke="black"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <div className="text-sm font-bold text-black">Promo on your first transaction</div>
          <div className="text-sm font-medium text-black">1 USD = {exchangeRate} KES</div>
        </div>
      </div>

      {/* Receiving Amount */}
      <div className="bg-gray-100 rounded-xl p-4 mb-6">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-500 font-medium">Your beneficiary receives</span>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full overflow-hidden bg-gray-100 border relative">
              <svg viewBox="0 0 32 32" className="w-full h-full object-cover">
                <rect width="32" height="32" fill="black" />
                <rect y="10" width="32" height="12" fill="white" />
                <rect y="11" width="32" height="10" fill="#BB0000" />
                <rect y="21" width="32" height="11" fill="#006600" />
              </svg>
            </div>
            <span className="font-bold text-slate-800">KES</span>
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900">
          {(Number.parseFloat(amount || "0") * exchangeRate).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>

      {/* WhatsApp Input */}
      <div className="mb-6">
        <label className="block text-sm text-gray-500 font-medium mb-2">Your Whatsapp</label>
        <div className="flex items-center border rounded-xl overflow-hidden hover:border-gray-400 transition-colors bg-white">
          <div className="pl-3 pr-2 py-3 bg-gray-50/50 border-r flex items-center gap-2">
            <div className="w-5 h-4 overflow-hidden rounded-sm">
              <svg viewBox="0 0 32 20" className="w-full h-full object-cover">
                <rect width="32" height="20" fill="#B22234" />
                <rect y="2" width="32" height="2" fill="white" />
                <rect y="6" width="32" height="2" fill="white" />
                <rect y="10" width="32" height="2" fill="white" />
                <rect y="14" width="32" height="2" fill="white" />
                <rect y="18" width="32" height="2" fill="white" />
                <rect width="14" height="11" fill="#3C3B6E" />
              </svg>
            </div>
            <span className="text-sm font-medium text-slate-700">+1</span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </div>
          <input
            type="tel"
            placeholder="201-555-0123"
            className="w-full py-3 px-3 outline-none text-slate-900 placeholder:text-slate-300"
          />
        </div>
      </div>

      {/* Commission & CTA */}
      <div className="flex justify-between items-center text-sm mb-4">
        <span className="text-slate-500">Commission</span>
        <div className="flex items-center gap-1">
          <span className="text-slate-400 line-through">2.99 USD</span>
          <span className="font-bold text-slate-900">(First transaction free)</span>
        </div>
      </div>

      <Button className="w-full bg-felix-dark hover:bg-felix-dark-hover text-white py-6 text-lg rounded-full font-bold mb-4">
        <MessageCircle className="mr-2 h-5 w-5" />
        Start free transfer
      </Button>

      <div className="text-[10px] text-center text-gray-400 leading-tight px-4">
        *Promoción válida para envíos de hasta $2,300. Al continuar aceptas los{" "}
        <a href="#" className="underline">
          términos de uso
        </a>{" "}
        y{" "}
        <a href="#" className="underline">
          políticas de privacidad
        </a>{" "}
        de Pezos.
      </div>
    </div>
  )
}
