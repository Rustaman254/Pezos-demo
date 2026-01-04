"use client"

import { useState } from "react"
import { X, Webhook, Check, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"

interface AddWebhookModalProps {
    isOpen: boolean
    onClose: () => void
}

export function AddWebhookModal({ isOpen, onClose }: AddWebhookModalProps) {
    const [step, setStep] = useState(1)
    const [url, setUrl] = useState("")
    const [events, setEvents] = useState<string[]>([])

    const availableEvents = [
        "payment.success", "payment.failed",
        "payout.completed", "payout.failed",
        "customer.created"
    ]

    if (!isOpen) return null

    const toggleEvent = (event: string) => {
        if (events.includes(event)) {
            setEvents(events.filter(e => e !== event))
        } else {
            setEvents([...events, event])
        }
    }

    const handleSubmit = () => {
        setStep(2)
        setTimeout(() => {
            toast.success("Webhook endpoint configured")
            setStep(1)
            setUrl("")
            setEvents([])
            onClose()
        }, 1500)
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200">
            <Card className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl border-0 overflow-hidden">

                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full z-10"
                >
                    <X className="w-4 h-4" />
                </button>

                {step === 1 && (
                    <div className="animate-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-[#003b2f] flex items-center justify-center shadow-lg shadow-emerald-900/10">
                                <Webhook className="w-7 h-7 text-[#3dfbe2]" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Add Webhook</h2>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Real-time Events</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-2 ml-1">Endpoint URL</label>
                                <div className="relative">
                                    <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="url"
                                        value={url}
                                        onChange={(e) => setUrl(e.target.value)}
                                        placeholder="https://api.your-domain.com/webhooks"
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#003b2f] focus:bg-white transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Subscribe to Events</label>
                                <div className="grid grid-cols-1 gap-2">
                                    {availableEvents.map((event) => (
                                        <div
                                            key={event}
                                            onClick={() => toggleEvent(event)}
                                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${events.includes(event)
                                                    ? "bg-[#003b2f]/5 border-[#003b2f]"
                                                    : "bg-white border-gray-100 hover:bg-gray-50"
                                                }`}
                                        >
                                            <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${events.includes(event) ? "bg-[#003b2f] border-[#003b2f]" : "border-gray-300 bg-white"
                                                }`}>
                                                {events.includes(event) && <Check className="w-3 h-3 text-white" />}
                                            </div>
                                            <span className={`text-sm font-mono font-medium ${events.includes(event) ? "text-[#003b2f]" : "text-gray-600"}`}>{event}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Button
                            onClick={handleSubmit}
                            disabled={!url || events.length === 0}
                            className="w-full mt-8 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none rounded-xl"
                        >
                            Create Webhook
                        </Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center py-12 animate-in zoom-in-95 duration-300">
                        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Check className="w-10 h-10 text-[#003b2f]" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">Webhook Live</h3>
                        <p className="text-gray-500 font-medium text-sm">We'll send a test event shortly.</p>
                    </div>
                )}
            </Card>
        </div>
    )
}
