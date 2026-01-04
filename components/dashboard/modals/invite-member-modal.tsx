"use client"

import { useState } from "react"
import { X, UserPlus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"

interface InviteMemberModalProps {
    isOpen: boolean
    onClose: () => void
}

export function InviteMemberModal({ isOpen, onClose }: InviteMemberModalProps) {
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState("")
    const [role, setRole] = useState("Viewer")
    const [name, setName] = useState("")

    if (!isOpen) return null

    const handleSubmit = () => {
        // Simulated API call
        setStep(2)
        setTimeout(() => {
            toast.success(`Invitation sent to ${email}`)
            setStep(1)
            setEmail("")
            setName("")
            setRole("Viewer")
            onClose()
        }, 2000)
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200">
            <Card className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl border-0 overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#003b2f]/5 rounded-bl-full -mr-8 -mt-8 pointer-events-none" />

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
                                <UserPlus className="w-7 h-7 text-[#3dfbe2]" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Invite Member</h2>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Add to your team</p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g., John Doe"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="e.g., john@company.com"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Role</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {["Viewer", "Editor", "Admin"].map((r) => (
                                        <button
                                            key={r}
                                            onClick={() => setRole(r)}
                                            className={`py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${role === r
                                                    ? "bg-[#003b2f] text-white border-[#003b2f] shadow-lg shadow-emerald-900/20 transform scale-105"
                                                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                                }`}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Button
                            onClick={handleSubmit}
                            disabled={!email || !name}
                            className="w-full mt-8 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-xl"
                        >
                            Send Invitation
                        </Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center py-12 animate-in zoom-in-95 duration-300">
                        <div className="relative w-20 h-20 mx-auto mb-6">
                            <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-25"></div>
                            <div className="relative w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-white shadow-xl">
                                <Check className="w-10 h-10 text-[#003b2f]" />
                            </div>
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">Invitation Sent!</h3>
                        <p className="text-gray-500 font-medium">We've sent an email to <span className="text-gray-900 font-bold">{email}</span></p>
                        <div className="mt-8 flex justify-center">
                            <div className="h-1.5 w-1.5 bg-gray-300 rounded-full mx-1 animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="h-1.5 w-1.5 bg-gray-300 rounded-full mx-1 animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="h-1.5 w-1.5 bg-gray-300 rounded-full mx-1 animate-bounce"></div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}
