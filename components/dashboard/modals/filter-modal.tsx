"use client"

import { useState } from "react"
import { X, Filter, Calendar, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "sonner"

interface FilterModalProps {
    isOpen: boolean
    onClose: () => void
}

export function FilterModal({ isOpen, onClose }: FilterModalProps) {
    const [dateRange, setDateRange] = useState("This Month")
    const [status, setStatus] = useState("All")
    const [type, setType] = useState("All")

    if (!isOpen) return null

    const handleApply = () => {
        toast.info("Filters applied to view")
        onClose()
    }

    const handleReset = () => {
        setDateRange("This Month")
        setStatus("All")
        setType("All")
        toast("Filters reset")
    }

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-all animate-in fade-in duration-200">
            <Card className="bg-white rounded-3xl max-w-sm w-full p-6 relative shadow-2xl border-0 overflow-hidden">

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
                        <Filter className="w-5 h-5 text-[#003b2f]" />
                        Filters
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-900 transition-colors bg-gray-50 hover:bg-gray-100 p-2 rounded-full"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 block ml-1 flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            Date Range
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {["Today", "This Week", "This Month", "Last 3 Months"].map((r) => (
                                <button
                                    key={r}
                                    onClick={() => setDateRange(r)}
                                    className={`py-2 px-3 rounded-xl text-xs font-black uppercase tracking-wider border transition-all text-center ${dateRange === r
                                            ? "bg-[#003b2f] text-white border-[#003b2f]"
                                            : "bg-white text-gray-500 border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                                        }`}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 block ml-1 flex items-center gap-2">
                            <Tag className="w-3 h-3" />
                            Status
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {["All", "Completed", "Pending", "Failed"].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setStatus(s)}
                                    className={`py-2 px-4 rounded-xl text-xs font-bold transition-all ${status === s
                                            ? "bg-gray-900 text-white"
                                            : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex gap-3">
                        <Button
                            variant="outline"
                            onClick={handleReset}
                            className="flex-1 border-gray-200 text-gray-500 hover:text-gray-900 font-bold uppercase tracking-wider"
                        >
                            Reset
                        </Button>
                        <Button
                            onClick={handleApply}
                            className="flex-1 bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] font-black uppercase tracking-widest shadow-lg shadow-emerald-900/10"
                        >
                            Apply
                        </Button>
                    </div>
                </div>

            </Card>
        </div>
    )
}
