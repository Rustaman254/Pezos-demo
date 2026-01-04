"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { FileBarChart, Download, Plus } from "lucide-react"
import { toast } from "sonner"
import { CreateReportModal } from "@/components/dashboard/modals/create-report-modal"
import { StatCards } from "@/components/dashboard/stat-cards"

interface ReportsViewProps {
    reports: any[]
}

export function ReportsView({ reports }: ReportsViewProps) {
    const [isCreateReportModalOpen, setIsCreateReportModalOpen] = useState(false)

    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Reports</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Financial Insights & Operational Data</p>
                    </div>
                    <Button
                        onClick={() => setIsCreateReportModalOpen(true)}
                        className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Create New Report</span>
                    </Button>
                </div>

                <StatCards />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reports.map((report, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between hover:shadow-xl hover:border-[#003b2f]/20 transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-[#003b2f] transition-colors">
                                    <FileBarChart className="w-7 h-7 text-[#003b2f] group-hover:text-[#3dfbe2] transition-colors" />
                                </div>
                                <div>
                                    <h3 className="font-black text-gray-900">{report.title}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{report.date}</p>
                                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                                        <span className="text-[10px] font-black text-[#003b2f] uppercase tracking-widest bg-emerald-50 px-1.5 py-0.5 rounded">{report.type}</span>
                                    </div>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => toast.success(`Downloaded ${report.title}`)}
                                className="text-gray-300 hover:text-[#003b2f] hover:bg-gray-50 rounded-xl"
                            >
                                <Download className="w-5 h-5" />
                            </Button>
                        </div>
                    ))}
                    {reports.length === 0 && (
                        <div className="col-span-2 text-center py-12 text-gray-400 font-medium">
                            No reports found. Create one to get started.
                        </div>
                    )}
                </div>

                <CreateReportModal isOpen={isCreateReportModalOpen} onClose={() => setIsCreateReportModalOpen(false)} />
            </div>
        </DashboardLayout>
    )
}
