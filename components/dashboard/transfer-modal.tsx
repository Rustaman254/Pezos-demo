"use client"

import { useState } from "react"
import { X, Check, ArrowRight } from "lucide-react"
import {
  CheckCircleIcon,
  CreditCardIcon,
  BuildingLibraryIcon,
  ArrowDownIcon,
  ArrowUpIcon,
} from "@heroicons/react/24/solid"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { paymentMethods } from "@/lib/payment-methods"

interface TransferModalProps {
  isOpen: boolean
  onClose: () => void
  type: "send" | "receive"
}

export function TransferModal({ isOpen, onClose, type }: TransferModalProps) {
  const [step, setStep] = useState(1)
  const [amount, setAmount] = useState("")
  const [recipient, setRecipient] = useState("")
  const [currency, setCurrency] = useState("KES")
  const [paymentMethod, setPaymentMethod] = useState("")

  if (!isOpen) return null

  const handleSubmit = () => {
    // Simulated transfer
    setStep(3)
    setTimeout(() => {
      setStep(1)
      setAmount("")
      setRecipient("")
      setPaymentMethod("")
      onClose()
    }, 4000)
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200">
      <Card className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl border-0 overflow-hidden">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none opacity-50" />

        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 1 && (
          <div className="relative animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[#003b2f] flex items-center justify-center shadow-lg shadow-emerald-900/10">
                {type === "send" ? (
                  <ArrowUpIcon className="w-7 h-7 text-[#3dfbe2]" />
                ) : (
                  <ArrowDownIcon className="w-7 h-7 text-[#3dfbe2]" />
                )}
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-900 tracking-tight">{type === "send" ? "Send Money" : "Receive Money"}</h2>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                  {type === "send" ? "Transfer to East Africa" : "Get money from anywhere"}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Amount</label>
                <div className="flex gap-2">
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-black text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#003b2f] transition-all"
                  >
                    <option value="KES">KES</option>
                    <option value="TZS">TZS</option>
                    <option value="UGX">UGX</option>
                    <option value="RWF">RWF</option>
                  </select>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-black text-lg text-gray-900 placeholder:text-gray-300"
                  />
                </div>
              </div>

              {type === "send" && (
                <div>
                  <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Recipient</label>
                  <input
                    type="tel"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder="+254 7XX XXX XXX"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400 font-mono tracking-wide"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  {paymentMethods.slice(0, 4).map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${paymentMethod === method.id
                          ? "bg-[#003b2f] text-white border-[#003b2f] shadow-lg shadow-emerald-900/20 transform scale-[1.02]"
                          : "bg-white text-gray-500 border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                        }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              onClick={() => setStep(2)}
              disabled={!amount || (type === "send" && !recipient) || !paymentMethod}
              className="w-full mt-8 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-xl"
            >
              Continue
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-black text-gray-900 mb-6 tracking-tight flex items-center gap-2">
              Simulate Transaction
              <span className="text-gray-400 text-sm font-bold uppercase tracking-widest">(Review)</span>
            </h2>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Amount</span>
                <span className="font-black text-xl text-gray-900">
                  {currency} {amount}
                </span>
              </div>
              {type === "send" && (
                <div className="flex justify-between items-center border-t border-gray-200 pt-3">
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Recipient</span>
                  <span className="font-mono font-medium text-gray-700">{recipient}</span>
                </div>
              )}
              <div className="flex justify-between items-center border-t border-gray-200 pt-3">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Method</span>
                <span className="font-bold text-gray-700">{paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center border-t border-gray-200 pt-3">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Fee</span>
                <span className="font-bold text-gray-700">
                  {currency} {(Number.parseFloat(amount) * 0.02).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-dashed border-gray-300 pt-3 mt-2">
                <span className="text-xs font-black text-gray-900 uppercase tracking-widest">Total</span>
                <span className="font-black text-2xl text-[#003b2f]">
                  {currency} {(Number.parseFloat(amount) * 1.02).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 h-12 rounded-xl border-gray-200 font-bold uppercase tracking-widest hover:bg-gray-50 transition-all"
              >
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95 rounded-xl"
              >
                Confirm Transfer
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12 animate-in zoom-in-95 duration-300">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-25"></div>
              <div className="relative w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                <Check className="w-10 h-10 text-[#003b2f]" />
              </div>
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Transfer Successful!</h3>
            <p className="text-gray-500 font-medium mb-1">
              Your {type === "send" ? "money has been sent" : "account is ready to receive"}
            </p>
            <div className="mt-8 bg-gray-50 rounded-xl p-4 border border-gray-100 inline-block">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Transaction ID</p>
              <p className="font-mono text-sm text-gray-900">{Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
