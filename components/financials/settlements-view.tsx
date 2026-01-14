"use client"

import { useState } from "react"
import { StatCards } from "@/components/dashboard/stat-cards"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { CreateReportModal } from "@/components/dashboard/modals/create-report-modal"

export function SettlementsView() {
    const [isReportModalOpen, setIsReportModalOpen] = useState(false)

    return (
        <div className="space-y-8 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black mb-1 tracking-tight text-gray-900 uppercase">Settlements</h2>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Bank Payouts & Fund Processing</p>
                </div>
                <Button
                    variant="outline"
                    onClick={() => setIsReportModalOpen(true)}
                    className="gap-2 h-10 px-6 font-black uppercase tracking-widest border-gray-100 text-gray-600 hover:bg-gray-50 flex items-center transition-all"
                >
                    <Download className="w-3.5 h-3.5 mr-2" />
                    <span>Settlement Report</span>
                </Button>
            </div>

            <StatCards />
            <RecentActivities title="Settlement Log" />

            <CreateReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
        </div>
    )
}
