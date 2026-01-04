"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { Download, Search } from "lucide-react"
import { toast } from "sonner"

import { StatCards } from "@/components/dashboard/stat-cards"

export default function TransactionsPage() {
    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Transactions</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">History of all account movements</p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => toast("Exporting CSV...")}
                        className="gap-2 h-11 px-6 font-black uppercase tracking-widest border-gray-100 text-gray-600 hover:bg-gray-50 flex items-center transition-all"
                    >
                        <Download className="w-3.5 h-3.5 mr-2" />
                        <span>Export CSV</span>
                    </Button>
                </div>

                <StatCards />

                <div className="mb-6 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#003b2f] transition-colors" />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#003b2f]/5 font-bold text-gray-900 transition-all shadow-sm"
                    />
                </div>

                <RecentActivities title="All Transactions" />
            </div>
        </DashboardLayout>
    )
}
