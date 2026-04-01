"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatCards } from "@/components/dashboard/stat-cards"
import { WalletSection } from "@/components/dashboard/wallet-section"
import { CashFlowChart } from "@/components/dashboard/cash-flow-chart"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { TransferModal } from "@/components/dashboard/transfer-modal"
import { FilterModal } from "@/components/dashboard/modals/filter-modal"
import { Button } from "@/components/ui/button"
import { ChevronDown, RotateCcw, Send, Download } from "lucide-react"
import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"

export default function DashboardPage() {
    const [sendModalOpen, setSendModalOpen] = useState(false)
    const [receiveModalOpen, setReceiveModalOpen] = useState(false)
    const [filterModalOpen, setFilterModalOpen] = useState(false)
    const { isAuthenticated } = useAuth()
    const router = useRouter()

    useEffect(() => {
        // If not authenticated, redirect to login
        // In a real app, you might want to show a loading state first
        if (!isAuthenticated) {
            const savedUser = localStorage.getItem('Glaxier Money_money_user');
            if (!savedUser) {
                router.push("/login")
            }
        }
    }, [isAuthenticated, router])

    if (!isAuthenticated) {
        return <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] font-sans">
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-[#003b2f] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-500 font-bold">Checking authentication...</p>
            </div>
        </div>
    }

    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Overview</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Payouts & Collections Summary</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            onClick={() => setSendModalOpen(true)}
                            className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                        >
                            <Send className="w-4 h-4" />
                            <span>Send Money</span>
                        </Button>
                        <Button
                            onClick={() => setReceiveModalOpen(true)}
                            variant="outline"
                            className="gap-2 h-11 px-6 font-black uppercase tracking-widest border-gray-100 text-gray-600 hover:bg-gray-50 flex items-center transition-all"
                        >
                            <Download className="w-4 h-4" />
                            <span>Receive</span>
                        </Button>
                        <button
                            onClick={() => setFilterModalOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 transition-all font-bold text-xs uppercase tracking-widest text-gray-700 h-11"
                        >
                            <span>This Month</span>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* Stat Cards */}
                <StatCards />

                {/* Wallet and Cash Flow */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <WalletSection />
                    <CashFlowChart />
                </div>

                {/* Recent Activities */}
                <RecentActivities title="Recent Activity" />

                <TransferModal isOpen={sendModalOpen} onClose={() => setSendModalOpen(false)} type="send" />
                <TransferModal isOpen={receiveModalOpen} onClose={() => setReceiveModalOpen(false)} type="receive" />
                <FilterModal isOpen={filterModalOpen} onClose={() => setFilterModalOpen(false)} />
            </div>
        </DashboardLayout>
    )
}
