"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Plus, Search } from "lucide-react"
import { toast } from "sonner"
import { AddBeneficiaryModal } from "@/components/dashboard/modals/add-beneficiary-modal"
import { TransferModal } from "@/components/dashboard/transfer-modal"

import dummyData from "@/lib/dummy-data.json"

export default function BeneficiariesPage() {
    const { beneficiaries } = dummyData
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false)

    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Beneficiaries</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Payout Contacts</p>
                    </div>
                    <Button
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Beneficiary</span>
                    </Button>
                </div>

                <div className="mb-6 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#003b2f] transition-colors" />
                    <input
                        type="text"
                        placeholder="Search contacts..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#003b2f]/5 font-bold text-gray-900 transition-all shadow-sm"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {beneficiaries.map((person, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl hover:border-[#003b2f]/20 transition-all group">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-[#003b2f] text-[#3dfbe2] flex items-center justify-center font-black text-xl shadow-lg border border-white/10 group-hover:rotate-6 transition-transform">
                                    {person.avatar}
                                </div>
                                <div>
                                    <h3 className="font-black text-gray-900">{person.name}</h3>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{person.bank}</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-xs font-bold">
                                    <span className="text-gray-400 uppercase tracking-tighter">Account / ID</span>
                                    <span className="text-gray-900 uppercase font-black">{person.account}</span>
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={() => setIsTransferModalOpen(true)}
                                    className="w-full h-11 border-gray-100 font-black uppercase tracking-widest text-[#003b2f] hover:bg-gray-50 rounded-xl transition-all"
                                >
                                    Send Money
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                <AddBeneficiaryModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
                <TransferModal isOpen={isTransferModalOpen} onClose={() => setIsTransferModalOpen(false)} type="send" />
            </div>
        </DashboardLayout>
    )
}
