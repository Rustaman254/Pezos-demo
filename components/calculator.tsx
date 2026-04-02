"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, Check, Tag } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"
import { useCountryStore } from "@/lib/country-store"
import { Checkbox } from "@/components/ui/checkbox"

export function Calculator() {
  const [amount, setAmount] = useState("200")
  const [mounted, setMounted] = useState(false)
  const { isAuthenticated } = useAuth()
  const {
    countryIndex,
    setCountryIndex,
    destCountries,
    fetchDestCountries,
    setIsInteracting,
  } = useCountryStore()

  // Dropdown state
  const [isDestOpen, setIsDestOpen] = useState(false)
  const destRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    fetchDestCountries()

    const handleClickOutside = (event: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(event.target as Node)) {
        setIsDestOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [fetchDestCountries])

  if (!mounted) {
    return null
  }

  // Ensure safe access to currentCountry
  const currentCountry = destCountries[countryIndex] || destCountries[0] || { code: 'mx', name: 'Mexico', exchangeRate: 17.77, currency: 'MXN' }

  return (
    <div
      onClick={() => setIsInteracting(true)}
      onFocusCapture={() => setIsInteracting(true)}
      className="bg-white rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.2)] max-w-[440px] w-full relative z-10 flex flex-col gap-4"
    >
      {/* Destination Selector */}
      <div className="relative" ref={destRef}>
        <button
          onClick={() => setIsDestOpen(!isDestOpen)}
          className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-2xl hover:border-gray-300 transition-all bg-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full overflow-hidden border border-gray-100 flex items-center justify-center">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/${currentCountry.code}.svg`}
                alt={currentCountry.name}
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <span className="font-bold text-gray-900 text-lg">Send to {currentCountry.name}</span>
          </div>
          <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isDestOpen ? "rotate-180" : ""}`} />
        </button>

        {/* Destination Dropdown */}
        {isDestOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[300px] overflow-y-auto">
            {destCountries.map((country, index) => (
              <button
                key={country.code}
                onClick={() => {
                  setCountryIndex(index)
                  setIsDestOpen(false)
                }}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-100 flex items-center justify-center shrink-0">
                    <img
                      src={`https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`}
                      alt={country.name}
                      className="w-full h-full object-cover scale-150"
                    />
                  </div>
                  <span className="font-semibold text-gray-700">{country.name}</span>
                </div>
                {countryIndex === index && (
                  <Check className="h-5 w-5 text-[#00241B]" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sending Amount */}
      <div className="bg-[#F3F4F6] rounded-2xl p-5 flex flex-col gap-1">
        <div className="flex justify-between items-center text-sm font-semibold text-gray-500">
          <span>You send</span>
          <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            <div className="w-5 h-5 rounded-full overflow-hidden border border-gray-100">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/us.svg`}
                alt="USD"
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <span className="text-gray-900 font-bold">USD</span>
          </div>
        </div>
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Ingresa el monto"
          className="w-full bg-transparent text-3xl font-black text-gray-900 outline-none placeholder:text-gray-300"
        />
      </div>

      {/* Promo Box */}
      <div className="bg-[#DFFF4F] rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-[#C6E63E]">
        <div className="bg-black/5 p-2 rounded-xl">
          <Tag className="w-6 h-6 text-black" />
        </div>
        <div className="flex flex-col">
          <div className="text-sm font-black text-black leading-none mb-1 text-[13px]">Promo on your first transaction</div>
          <div className="text-sm font-bold text-black flex items-baseline gap-1">
            <span>1 USD =</span>
            <span>{currentCountry.exchangeRate}</span>
            <span className="text-[10px] opacity-60 line-through">17.34</span>
            <span>{currentCountry.currency}</span>
          </div>
        </div>
      </div>

      {/* Receiving Amount */}
      <div className="bg-[#F3F4F6] rounded-2xl p-5 flex flex-col gap-1">
        <div className="flex justify-between items-center text-sm font-semibold text-gray-500">
          <span>Your beneficiary receives</span>
          <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            <div className="w-5 h-5 rounded-full overflow-hidden border border-gray-100">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/${currentCountry.code}.svg`}
                border-white
                alt={currentCountry.name}
                className="w-full h-full object-cover scale-150"
              />
            </div>
            <span className="text-gray-900 font-bold">{currentCountry.currency}</span>
          </div>
        </div>
        <div className="text-3xl font-black text-gray-900">
          {(Number.parseFloat(amount || "0") * (currentCountry.exchangeRate || 0)).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>

      {/* Commission */}
      <div className="flex justify-between items-center px-2 py-1">
        <span className="text-gray-500 font-bold text-sm">Commission</span>
        <div className="flex items-center gap-2">
          <span className="text-gray-400 line-through text-sm">2.99 USD</span>
          <span className="text-gray-900 font-black text-sm">(First transaction free)</span>
        </div>
      </div>

      {/* Checkbox */}
      <div className="flex items-start gap-3 px-2 py-2">
        <Checkbox id="info" className="mt-1 border-gray-300 data-[state=checked]:bg-[#00241B] data-[state=checked]:border-[#00241B]" />
        <label htmlFor="info" className="text-[11px] text-gray-600 font-medium leading-[1.3] cursor-pointer">
          Me gustaría recibir información de Glaxier Money a través de mensajes de texto. (SMS)
          <span className="ml-1 inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-gray-400 text-[8px] text-gray-400 font-bold">i</span>
        </label>
      </div>

      {/* Start Transaction Button */}
      <Button className="w-full bg-[#00241B] hover:bg-[#00382B] text-white py-8 text-xl rounded-2xl font-black shadow-lg transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        Start free transfer
      </Button>

      {/* Disclaimer */}
      <div className="text-[10px] text-center text-gray-500 leading-tight px-4 mt-2">
        *Valid until $2,300. By continuing you agree to Glaxier Money's{" "}
        <a href="#" className="underline font-bold">
          terms of use
        </a>{" "}
        and{" "}
        <a href="#" className="underline font-bold">
          privacy policies
        </a>
        .
      </div>
    </div>
  )
}
