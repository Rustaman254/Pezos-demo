"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { WalletSection } from "@/components/dashboard/wallet-section"
import { Button } from "@/components/ui/button"
import { Plus, Wallet } from "lucide-react"

import { RecentActivities } from "@/components/dashboard/recent-activities"

export default function WalletsPage() {
    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Wallets</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Assets Management</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    <WalletSection />
                    <RecentActivities title="Wallet History" />
                </div>
            </div>
        </DashboardLayout>
    )
}
