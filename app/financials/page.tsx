"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { PaymentsView } from "@/components/financials/payments-view"
import { CollectionsView } from "@/components/financials/collections-view"
import { TransactionsView } from "@/components/financials/transactions-view"
import { SettlementsView } from "@/components/financials/settlements-view"
import { LayoutGrid, FileText, CreditCard, ArrowLeftRight } from "lucide-react"

function FinancialsContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const tabParam = searchParams.get("tab")
    const [activeTab, setActiveTab] = useState("payments")

    useEffect(() => {
        if (tabParam) {
            setActiveTab(tabParam)
        }
    }, [tabParam])

    const handleTabChange = (value: string) => {
        setActiveTab(value)
        router.push(`/financials?tab=${value}`, { scroll: false })
    }

    return (
        <div className="p-6 font-sans space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Financial Hub</h1>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Manage your organization's finances</p>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full space-y-6">
                <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 shadow-sm w-full md:w-fit h-auto grid grid-cols-2 md:grid-cols-4 gap-2">
                    <TabsTrigger
                        value="payments"
                        className="rounded-xl data-[state=active]:bg-[#003b2f] data-[state=active]:text-[#3dfbe2] py-3 text-xs font-black uppercase tracking-widest transition-all"
                    >
                        <LayoutGrid className="w-4 h-4 mr-2" />
                        Payments
                    </TabsTrigger>
                    <TabsTrigger
                        value="collections"
                        className="rounded-xl data-[state=active]:bg-[#003b2f] data-[state=active]:text-[#3dfbe2] py-3 text-xs font-black uppercase tracking-widest transition-all"
                    >
                        <FileText className="w-4 h-4 mr-2" />
                        Collections
                    </TabsTrigger>
                    <TabsTrigger
                        value="transactions"
                        className="rounded-xl data-[state=active]:bg-[#003b2f] data-[state=active]:text-[#3dfbe2] py-3 text-xs font-black uppercase tracking-widest transition-all"
                    >
                        <CreditCard className="w-4 h-4 mr-2" />
                        Transactions
                    </TabsTrigger>
                    <TabsTrigger
                        value="settlements"
                        className="rounded-xl data-[state=active]:bg-[#003b2f] data-[state=active]:text-[#3dfbe2] py-3 text-xs font-black uppercase tracking-widest transition-all"
                    >
                        <ArrowLeftRight className="w-4 h-4 mr-2" />
                        Settlements
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="payments" className="focus-visible:outline-none focus-visible:ring-0">
                    <PaymentsView />
                </TabsContent>
                <TabsContent value="collections" className="focus-visible:outline-none focus-visible:ring-0">
                    <CollectionsView />
                </TabsContent>
                <TabsContent value="transactions" className="focus-visible:outline-none focus-visible:ring-0">
                    <TransactionsView />
                </TabsContent>
                <TabsContent value="settlements" className="focus-visible:outline-none focus-visible:ring-0">
                    <SettlementsView />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default function FinancialsPage() {
    return (
        <DashboardLayout>
            <Suspense fallback={<div className="p-8">Loading...</div>}>
                <FinancialsContent />
            </Suspense>
        </DashboardLayout>
    )
}
