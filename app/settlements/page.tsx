"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatCards } from "@/components/dashboard/stat-cards"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { CreateReportModal } from "@/components/dashboard/modals/create-report-modal"

export default function SettlementsPage() {
    const [isReportModalOpen, setIsReportModalOpen] = useState(false)

    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Settlements</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Bank Payouts & Fund Processing</p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => setIsReportModalOpen(true)}
                        className="gap-2 h-11 px-6 font-black uppercase tracking-widest border-gray-100 text-gray-600 hover:bg-gray-50 flex items-center transition-all"
                    >
                        <Download className="w-3.5 h-3.5 mr-2" />
                        <span>Settlement Report</span>
                    </Button>
                </div>

                <StatCards />
                <RecentActivities title="Settlement Log" />

                <CreateReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} />
            </div>
        </DashboardLayout>
    )
}
