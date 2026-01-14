"use client"

import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { Download, Search } from "lucide-react"
import { toast } from "sonner"
import { StatCards } from "@/components/dashboard/stat-cards"

export function TransactionsView() {
    return (
        <div className="space-y-8 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black mb-1 tracking-tight text-gray-900 uppercase">Transactions</h2>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">History of all account movements</p>
                </div>
                <Button
                    variant="outline"
                    onClick={() => toast("Exporting CSV...")}
                    className="gap-2 h-10 px-6 font-black uppercase tracking-widest border-gray-100 text-gray-600 hover:bg-gray-50 flex items-center transition-all"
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
    )
}
