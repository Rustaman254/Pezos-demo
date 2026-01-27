"use client"

import { paymentMethods } from "@/lib/payment-methods"
import { CreditCardIcon } from "@heroicons/react/24/outline"

interface PaymentMethodLogoProps {
  logoId: string
  size?: "sm" | "md" | "lg"
}

const logoComponents: Record<string, React.ReactNode> = {
  mpesa: <span className="text-lg font-bold text-green-600">M-Pesa</span>,
  airtel: <span className="text-lg font-bold text-red-600">Airtel</span>,
  mtn: <span className="text-lg font-bold text-yellow-500">MTN</span>,
  equity: <span className="text-lg font-bold text-blue-700">Equity</span>,
  kcb: <span className="text-lg font-bold text-red-700">KCB</span>,
  coop: <span className="text-lg font-bold text-green-700">Co-op</span>,
  flutterwave: <span className="text-lg font-bold text-purple-600">Flutterwave</span>,
  stripe: <span className="text-lg font-bold text-blue-600">Stripe</span>,
  paypal: <span className="text-lg font-bold text-blue-500">PayPal</span>,
  wise: <span className="text-lg font-bold text-emerald-600">Wise</span>,
  remitly: <span className="text-lg font-bold text-blue-600">Remitly</span>,
  westernunion: <span className="text-lg font-bold text-purple-700">WU</span>,
  cash: <span className="text-lg font-bold text-green-600">Cash</span>,
  bankdeposit: <span className="text-lg font-bold text-slate-700">Bank</span>,
}

export function PaymentMethodLogo({ logoId, size = "md" }: PaymentMethodLogoProps) {
  const sizeMap = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }

  return (
    <div
      className={`${sizeMap[size]} flex items-center justify-center bg-gray-100 rounded-lg font-semibold text-center`}
    >
      {logoComponents[logoId] || <CreditCardIcon className="w-full h-full p-1" />}
    </div>
  )
}

interface PaymentMethodSelectProps {
  selectedMethod?: string
  onSelect: (methodId: string) => void
  size?: "compact" | "default"
}

export function PaymentMethodSelect({ selectedMethod, onSelect, size = "default" }: PaymentMethodSelectProps) {
  return (
    <div className={size === "compact" ? "space-y-2" : "space-y-4"}>
      <div className="space-y-3">
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => onSelect(method.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
              selectedMethod === method.id
                ? "border-felix-dark bg-felix-dark/5"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <PaymentMethodLogo logoId={method.logo} size="md" />
            <div className="text-left flex-1">
              <div className="font-bold text-slate-900">{method.label}</div>
              <div className="text-xs text-slate-500">{method.category}</div>
            </div>
            {selectedMethod === method.id && <div className="w-4 h-4 rounded-full bg-felix-dark" />}
          </button>
        ))}
      </div>
    </div>
  )
}

interface PaymentMethodGridProps {
  selectedMethod?: string
  onSelect: (methodId: string) => void
  maxColumns?: number
}

export function PaymentMethodGrid({ selectedMethod, onSelect, maxColumns = 2 }: PaymentMethodGridProps) {
  return (
    <div className={`grid gap-3`} style={{ gridTemplateColumns: `repeat(${maxColumns}, 1fr)` }}>
      {paymentMethods.map((method) => (
        <button
          key={method.id}
          onClick={() => onSelect(method.id)}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
            selectedMethod === method.id
              ? "border-felix-dark bg-felix-dark/10"
              : "border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50"
          }`}
        >
          <PaymentMethodLogo logoId={method.logo} size="lg" />
          <div className="text-center">
            <div className="text-xs font-bold text-slate-900">{method.label}</div>
            <div className="text-xs text-slate-400">{method.category}</div>
          </div>
        </button>
      ))}
    </div>
  )
}
