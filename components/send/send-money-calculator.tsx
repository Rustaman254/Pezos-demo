"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import {
  CreditCardIcon,
  BuildingLibraryIcon,
  CurrencyDollarIcon,
  StarIcon,
} from "@heroicons/react/24/outline"
import { paymentMethods } from "@/lib/payment-methods"

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
}

export function SendMoneyCalculator({ country }: { country: CountryData }) {
  const [amount, setAmount] = useState("100")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("mpesa")
  const [showPaymentDropdown, setShowPaymentDropdown] = useState(false)

  const sendAmount = Number.parseFloat(amount) || 0
  const receiveAmount = (sendAmount * country.rate).toFixed(2)
  const fee = sendAmount > 0 ? "2.99" : "0.00"

  // Map icon components for payment methods
  const iconMap: Record<string, React.ReactNode> = {
    "Mobile Money": <CreditCardIcon className="w-5 h-5" />,
    "Bank Transfer": <BuildingLibraryIcon className="w-5 h-5" />,
    "Payment Gateway": <CreditCardIcon className="w-5 h-5" />,
    "Digital Wallet": <CurrencyDollarIcon className="w-5 h-5" />,
    "Money Transfer": <CurrencyDollarIcon className="w-5 h-5" />,
    "Cash Services": <CurrencyDollarIcon className="w-5 h-5" />,
    "Bank Services": <BuildingLibraryIcon className="w-5 h-5" />,
  }

  const selectedPaymentMethod = paymentMethods.find((m) => m.id === paymentMethod)
  const displayedMethods = paymentMethods.slice(0, 6) // Show top 6 methods

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-4 font-serif">Calculate your transfer</h2>
        <p className="text-center text-slate-600 mb-12">See exactly how much your recipient will receive</p>

        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8">
          {/* You Send */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">You send</label>
            <div className="relative">
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-2xl font-bold h-16 pr-20 rounded-2xl border-2 border-slate-200 focus:border-felix-cyan"
                placeholder="0"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold">USD</div>
            </div>
            <p className="text-xs text-slate-500 mt-2">🎁 Promo on your first transaction</p>
          </div>

          {/* Exchange Rate */}
          <div className="flex items-center justify-center my-6 py-4 bg-slate-50 rounded-2xl">
            <p className="text-sm text-slate-600">
              1 USD ={" "}
              <span className="font-bold text-felix-dark">
                {country.rate.toFixed(2)} {country.currencyCode}
              </span>
            </p>
          </div>

          {/* They Receive */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">They receive</label>
            <div className="relative">
              <Input
                type="text"
                value={receiveAmount}
                readOnly
                className="text-2xl font-bold h-16 pr-24 rounded-2xl border-2 border-slate-200 bg-slate-50"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <span className="text-xl">{country.flagEmoji}</span>
                <span className="text-slate-600 font-bold">{country.currencyCode}</span>
              </div>
            </div>
          </div>

          {/* Payment Method Dropdown */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">Payment method</label>
            <div className="relative">
              <button
                onClick={() => setShowPaymentDropdown(!showPaymentDropdown)}
                className="w-full h-14 px-4 rounded-2xl border-2 border-slate-200 flex items-center justify-between hover:border-felix-cyan transition-colors cursor-pointer bg-white"
              >
                <div className="flex items-center gap-3">
                  {selectedPaymentMethod && iconMap[selectedPaymentMethod.category]}
                  <span className="font-semibold">{selectedPaymentMethod?.label}</span>
                </div>
                <ChevronDown className={`h-5 w-5 transition-transform ${showPaymentDropdown ? "rotate-180" : ""}`} />
              </button>

              {showPaymentDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border-2 border-slate-200 shadow-xl z-50 overflow-hidden max-h-64 overflow-y-auto">
                  {displayedMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => {
                        setPaymentMethod(method.id)
                        setShowPaymentDropdown(false)
                      }}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-slate-50 transition-colors cursor-pointer text-left border-b border-slate-100 last:border-b-0"
                    >
                      {iconMap[method.category]}
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900">{method.label}</div>
                        <div className="text-xs text-slate-500">{method.category}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Phone Number */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">Your WhatsApp number</label>
            <Input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="h-14 rounded-2xl border-2 border-slate-200 focus:border-felix-cyan"
            />
          </div>

          {/* Fee Breakdown */}
          <div className="bg-slate-50 rounded-2xl p-4 mb-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Commission</span>
              <span className="font-bold text-slate-900 line-through">${fee}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-felix-dark font-bold">First transaction discount</span>
              <span className="font-bold text-felix-dark">-${fee}</span>
            </div>
            <div className="border-t border-slate-200 pt-2 flex justify-between">
              <span className="font-bold text-slate-900">Total fee</span>
              <span className="font-bold text-felix-dark">$0.00</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="w-full h-14 bg-felix-cyan text-felix-dark hover:bg-felix-cyan-hover font-bold rounded-full text-lg cursor-pointer transition-all shadow-lg hover:shadow-xl">
            Start free transfer
          </Button>

          <p className="text-xs text-slate-500 text-center mt-4">
            By continuing you accept the terms of use and privacy policy of Pezos.
          </p>
        </div>
      </div>
    </section>
  )
}
