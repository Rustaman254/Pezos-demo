"use client"

import { useState } from "react"
import { X, UserPlus, Check, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"

interface AddBeneficiaryModalProps {
    isOpen: boolean
    onClose: () => void
}

export function AddBeneficiaryModal({ isOpen, onClose }: AddBeneficiaryModalProps) {
    const [step, setStep] = useState(1)
    const [name, setName] = useState("")
    const [bank, setBank] = useState("M-Pesa")
    const [account, setAccount] = useState("")

    if (!isOpen) return null

    const handleSubmit = () => {
        setStep(2)
        setTimeout(() => {
            toast.success(`${name} added to beneficiaries`)
            setStep(1)
            setName("")
            setAccount("")
            setBank("M-Pesa")
            onClose()
        }, 2000)
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200">
            <Card className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl border-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#003b2f] to-[#3dfbe2]" />

                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full"
                >
                    <X className="w-4 h-4" />
                </button>

                {step === 1 && (
                    <div className="animate-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-[#003b2f] flex items-center justify-center shadow-lg shadow-emerald-900/10">
                                <Building2 className="w-7 h-7 text-[#3dfbe2]" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Add Beneficiary</h2>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">New Recipient</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Recipient Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g., Sarah Smith"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Payment Method</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {["M-Pesa", "Bank Transfer", "Airtel Money", "MTN Momo"].map((b) => (
                                        <button
                                            key={b}
                                            onClick={() => setBank(b)}
                                            className={`py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${bank === b
                                                    ? "bg-[#003b2f] text-white border-[#003b2f] shadow-lg shadow-emerald-900/20 transform scale-[1.02]"
                                                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                                }`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">
                                    {bank === "Bank Transfer" ? "Account Number" : "Phone Number"}
                                </label>
                                <input
                                    type="text"
                                    value={account}
                                    onChange={(e) => setAccount(e.target.value)}
                                    placeholder={bank === "Bank Transfer" ? "e.g., 1234567890" : "e.g., +254 7XX XXX XXX"}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400 font-mono tracking-wide"
                                />
                            </div>
                        </div>

                        <Button
                            onClick={handleSubmit}
                            disabled={!name || !account}
                            className="w-full mt-8 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-xl"
                        >
                            Save Recipient
                        </Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center py-12 animate-in zoom-in-95 duration-300">
                        <div className="relative w-24 h-24 mx-auto mb-6">
                            <div className="relative w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                                <UserPlus className="w-10 h-10 text-[#003b2f]" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white shadow-lg animate-bounce">
                                <Check className="w-5 h-5 text-white" />
                            </div>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">Beneficiary Added!</h3>
                        <p className="text-gray-500 font-medium">You can now send money to <span className="text-gray-900 font-bold">{name}</span> instantly.</p>
                    </div>
                )}
            </Card>
        </div>
    )
}
