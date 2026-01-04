"use client"

import { useState } from "react"
import { X, FileText, Check, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"
import { createReport } from "@/app/actions/reports"

interface CreateReportModalProps {
    isOpen: boolean
    onClose: () => void
}

export function CreateReportModal({ isOpen, onClose }: CreateReportModalProps) {
    const [step, setStep] = useState(1)
    const [reportType, setReportType] = useState("Financial Statements")
    const [period, setPeriod] = useState("Last 30 Days")

    if (!isOpen) return null

    const handleSubmit = async () => {
        setStep(2)

        try {
            const formData = new FormData()
            formData.append('type', reportType)
            formData.append('title', `${reportType} - ${period}`)

            await createReport(formData)

            setTimeout(() => {
                toast.success("Report generated and saved successfully")
                setStep(1)
                onClose()
            }, 1500)
        } catch (error) {
            toast.error("Failed to generate report")
            setStep(1)
        }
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
                                <FileText className="w-7 h-7 text-[#3dfbe2]" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight">Generate Report</h2>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Select Parameters</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Report Type</label>
                                <div className="space-y-2">
                                    {["Financial Statements", "Transaction History", "User Activity Log"].map((type) => (
                                        <div
                                            key={type}
                                            onClick={() => setReportType(type)}
                                            className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group ${reportType === type
                                                ? "bg-[#003b2f]/5 border-[#003b2f] shadow-sm"
                                                : "bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                                                }`}
                                        >
                                            <span className={`font-bold text-sm ${reportType === type ? "text-[#003b2f]" : "text-gray-600"}`}>
                                                {type}
                                            </span>
                                            {reportType === type && <div className="w-2 h-2 rounded-full bg-[#003b2f]" />}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3 ml-1">Time Period</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {["Last 7 Days", "Last 30 Days", "This Quarter", "Custom Range"].map((p) => (
                                        <button
                                            key={p}
                                            onClick={() => setPeriod(p)}
                                            className={`py-3 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${period === p
                                                ? "bg-gray-900 text-white border-gray-900"
                                                : "bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                                                }`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Button
                            onClick={handleSubmit}
                            className="w-full mt-8 h-12 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-900/10 transition-all active:scale-95 rounded-xl"
                        >
                            Generate PDF
                        </Button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center py-12 animate-in zoom-in-95 duration-300">
                        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                            <div className="absolute inset-0 rounded-full border-4 border-emerald-100 border-t-[#003b2f] animate-spin"></div>
                            <FileText className="w-8 h-8 text-[#003b2f]" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900 mb-2">Processing Data...</h3>
                        <p className="text-gray-500 font-medium text-sm">Compiling {reportType} for {period}.</p>
                        <p className="text-gray-400 text-xs mt-2">Download will start automatically.</p>
                    </div>
                )}
            </Card>
        </div>
    )
}
