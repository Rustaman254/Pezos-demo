"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { Send, Download, Filter } from "lucide-react"
import { toast } from "sonner"
import { TransferModal } from "@/components/dashboard/transfer-modal"
import { FilterModal } from "@/components/dashboard/modals/filter-modal"

import { StatCards } from "@/components/dashboard/stat-cards"

export default function PaymentsPage() {
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false)
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)

    return (
        <DashboardLayout>
            <div className="p-8 font-sans space-y-8 bg-gray-50/50 min-h-full relative overflow-hidden">
                {/* Decorative Background for Financial Feel */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#003b2f]/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Payments</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#3dfbe2] animate-pulse" />
                            Global Payouts & Transfers
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            onClick={() => setIsTransferModalOpen(true)}
                            className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                        >
                            <Send className="w-4 h-4" />
                            <span>New Payment</span>
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setIsFilterModalOpen(true)}
                            className="gap-2 h-11 px-6 font-black uppercase tracking-widest border-gray-100 text-gray-600 hover:bg-white hover:border-gray-200 flex items-center transition-all shadow-sm"
                        >
                            <Filter className="w-3.5 h-3.5 mr-2" />
                            <span>Filter</span>
                        </Button>
                    </div>
                </div>

                <StatCards />
                <RecentActivities title="Payment History" />

                <TransferModal isOpen={isTransferModalOpen} onClose={() => setIsTransferModalOpen(false)} type="send" />
                <FilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
            </div>
        </DashboardLayout>
    )
}
