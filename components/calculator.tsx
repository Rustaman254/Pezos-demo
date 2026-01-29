"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, Check } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { StarIcon } from "@heroicons/react/24/solid"
import { useAuth } from "@/components/auth-provider"
import { useCountryStore } from "@/lib/country-store"

export function Calculator() {
  const [amount, setAmount] = useState("200")
  const [mounted, setMounted] = useState(false)
  const { isAuthenticated } = useAuth()
  const {
    countryIndex,
    setCountryIndex,
    destCountries,
    sendingCountries,
    fetchDestCountries,
    fetchSendingCountries
  } = useCountryStore()

  // Dropdown states
  const [isDestOpen, setIsDestOpen] = useState(false)
  const [isSendingOpen, setIsSendingOpen] = useState(false)
  const [sendingCountry, setSendingCountry] = useState(sendingCountries[0])

  const destRef = useRef<HTMLDivElement>(null)
  const sendingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    fetchDestCountries()
    fetchSendingCountries()

    const handleClickOutside = (event: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(event.target as Node)) {
        setIsDestOpen(false)
      }
      if (sendingRef.current && !sendingRef.current.contains(event.target as Node)) {
        setIsSendingOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [fetchDestCountries, fetchSendingCountries])

  // Update sendingCountry if the list loads and current selection is stale or default
  useEffect(() => {
    if (sendingCountries.length > 0 && (!sendingCountry || !sendingCountries.find(c => c.code === sendingCountry.code))) {
      setSendingCountry(sendingCountries[0])
    }
  }, [sendingCountries, sendingCountry])

  if (!mounted) {
    return null
  }

  // Ensure safe access to currentCountry in case index is out of bounds
  const currentCountry = destCountries[countryIndex] || destCountries[0] || { code: 'ke', name: 'Kenya', exchangeRate: 129.5, currency: 'KES' }

  return (
    <div className="bg-white rounded-[2rem] p-6 shadow-2xl max-w-md w-full relative z-10">
      {/* Destination Selector */}
      <div className="mb-6 relative" ref={destRef}>
        <button
          onClick={() => setIsDestOpen(!isDestOpen)}
          className="w-full flex items-center justify-between p-3 border rounded-xl hover:border-gray-400 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full overflow-hidden bg-gray-100 border relative flex items-center justify-center">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/${currentCountry.code}.svg`}
                alt={currentCountry.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-slate-800">Send to {currentCountry.name} ({currentCountry.code?.toUpperCase()})</span>
          </div>
          <ChevronDown className={`h-5 w-5 text-gray-500 transition-transform ${isDestOpen ? "rotate-180" : ""}`} />
        </button>

        {/* Destination Dropdown */}
        {isDestOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[300px] overflow-y-auto">
            {destCountries.map((country, index) => (
              <button
                key={country.code}
                onClick={() => {
                  setCountryIndex(index)
                  setIsDestOpen(false)
                }}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-100 border relative flex items-center justify-center shrink-0 shadow-sm">
                    <img
                      src={`https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`}
                      alt={country.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-medium text-slate-700">{country.name}</span>
                </div>
                {countryIndex === index && (
                  <Check className="h-4 w-4 text-felix-dark" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Sending Amount */}
      <div className="bg-gray-100 rounded-xl p-4 mb-2">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-500 font-medium">You send</span>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full overflow-hidden bg-slate-200 relative">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/us.svg`}
                alt="USD"
                className="w-full h-full object-cover"
              />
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
          <StarIcon className="w-5 h-5 text-black" />
        </div>
        <div>
          <div className="text-sm font-bold text-black">Promo on your first transaction</div>
          <div className="text-sm font-medium text-black">1 USD = {currentCountry.exchangeRate} {currentCountry.currency}</div>
        </div>
      </div>

      {/* Receiving Amount */}
      <div className="bg-gray-100 rounded-xl p-4 mb-6">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-500 font-medium">Your beneficiary receives</span>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full overflow-hidden bg-gray-100 border relative flex items-center justify-center">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/${currentCountry.code}.svg`}
                alt={currentCountry.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-slate-800">{currentCountry.currency}</span>
          </div>
        </div>
        <div className="text-2xl font-bold text-slate-900">
          {(Number.parseFloat(amount || "0") * (currentCountry.exchangeRate || 0)).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>

      {/* WhatsApp Input with Country Dropdown */}
      <div className="mb-6 relative" ref={sendingRef}>
        <label className="block text-sm text-gray-500 font-medium mb-2">Your Whatsapp</label>
        <div className="flex items-center border rounded-xl overflow-visible hover:border-gray-400 transition-colors bg-white relative">
          <button
            onClick={() => setIsSendingOpen(!isSendingOpen)}
            className="pl-3 pr-2 py-3 bg-gray-50/50 border-r flex items-center gap-2 rounded-l-xl hover:bg-gray-100 transition-colors shrink-0"
          >
            <div className="w-6 h-4 overflow-hidden rounded-sm relative border border-gray-200">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/${sendingCountry?.code || 'us'}.svg`}
                alt={sendingCountry?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-sm font-medium text-slate-700">{sendingCountry?.dialCode}</span>
            <ChevronDown className={`h-3 w-3 text-slate-400 transition-transform ${isSendingOpen ? "rotate-180" : ""}`} />
          </button>

          <input
            type="tel"
            placeholder={sendingCountry?.placeholder}
            className="w-full py-3 px-3 outline-none text-slate-900 placeholder:text-slate-300 rounded-r-xl"
          />

          {/* Sending Country Dropdown */}
          {isSendingOpen && (
            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[300px] overflow-y-auto">
              {sendingCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    setSendingCountry(country)
                    setIsSendingOpen(false)
                  }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-6 h-4 overflow-hidden rounded-sm relative border border-gray-200 shrink-0">
                    <img
                      src={`https://flagicons.lipis.dev/flags/4x3/${country.code}.svg`}
                      alt={country.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-slate-700">{country.name}</div>
                    <div className="text-xs text-slate-500">{country.dialCode}</div>
                  </div>
                  {sendingCountry?.code === country.code && (
                    <Check className="h-4 w-4 text-felix-dark ml-auto" />
                  )}
                </button>
              ))}
            </div>
          )}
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

      {/* Start Transaction Button */}
      {isAuthenticated ? (
        <Link href="/dashboard" className="w-full">
          <Button className="w-full bg-felix-dark hover:bg-felix-dark-hover text-white py-6 text-lg rounded-full font-bold mb-4">
            Start free transfer
          </Button>
        </Link>
      ) : (
        <Link href="/login" className="w-full">
          <Button className="w-full bg-felix-dark hover:bg-felix-dark-hover text-white py-6 text-lg rounded-full font-bold mb-4">
            Start free transfer
          </Button>
        </Link>
      )}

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
