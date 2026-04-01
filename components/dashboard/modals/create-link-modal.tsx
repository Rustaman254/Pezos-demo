"use client"

import { useState } from "react"
import { X, Link as LinkIcon, Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"

interface CreateLinkModalProps {
    isOpen: boolean
    onClose: () => void
}

export function CreateLinkModal({ isOpen, onClose }: CreateLinkModalProps) {
    const [step, setStep] = useState(1)
    const [amount, setAmount] = useState("")
    const [description, setDescription] = useState("")

    if (!isOpen) return null

    const handleSubmit = () => {
        setStep(2)
        setTimeout(() => {
            setStep(1)
            setAmount("")
            setDescription("")
            onClose()
        }, 4000) // Longer delay to read the link
    }

    const copyLink = () => {
        toast.success("Payment link copied to clipboard")
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200">
            <Card className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl border-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#3dfbe2]/20 rounded-bl-full -mr-4 -mt-4 pointer-events-none" />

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
                                <LinkIcon className="w-7 h-7 text-[#3dfbe2]" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Create Link</h2>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Receive Payments</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Amount (Optional)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">KES</span>
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        placeholder="0.00"
                                        className="w-full pl-14 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-black text-lg text-gray-900 placeholder:text-gray-300"
                                    />
                                </div>
                                <p className="text-[10px] text-gray-400 mt-1 ml-1 font-medium">Leave empty for open amount transactions</p>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="What is this payment for?"
                                    rows={3}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400 resize-none"
                                />
                            </div>
                        </div>

                        <Button
                            onClick={handleSubmit}
                            className="w-full mt-8 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 transition-all active:scale-95 rounded-xl"
                        >
                            Generate Payment Link
                        </Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center py-8 animate-in zoom-in-95 duration-300">
                        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Check className="w-8 h-8 text-[#003b2f]" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">Link Ready!</h3>
                        <p className="text-gray-500 font-medium text-sm mb-6">Anyone with this link can pay you directly.</p>

                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center justify-between mb-2">
                            <code className="text-sm font-mono text-[#003b2f] font-bold truncate max-w-[200px]">Glaxier Money.money/pay/{Math.random().toString(36).substring(7)}</code>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-400 hover:text-[#003b2f]" onClick={copyLink}>
                                <Copy className="w-4 h-4" />
                            </Button>
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Share via WhatsApp or Email</p>
                    </div>
                )}
            </Card>
        </div>
    )
}
