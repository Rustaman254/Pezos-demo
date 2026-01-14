"use client"

import { useState } from "react"
import { StatCards } from "@/components/dashboard/stat-cards"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { CreateLinkModal } from "@/components/dashboard/modals/create-link-modal"

export function CollectionsView() {
    const [isCreateLinkModalOpen, setIsCreateLinkModalOpen] = useState(false)

    return (
        <div className="space-y-8 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black mb-1 tracking-tight text-gray-900 uppercase">Collections</h2>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Incoming Funds & Payment Links</p>
                </div>
                <Button
                    onClick={() => setIsCreateLinkModalOpen(true)}
                    className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-10 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                >
                    <Plus className="w-4 h-4" />
                    <span>Create Link</span>
                </Button>
            </div>

            <StatCards />
            <RecentActivities title="Collection History" />

            <CreateLinkModal isOpen={isCreateLinkModalOpen} onClose={() => setIsCreateLinkModalOpen(false)} />
        </div>
    )
}
