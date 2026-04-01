"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Webhook, Code, Copy, RefreshCw, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import { AddWebhookModal } from "@/components/dashboard/modals/add-webhook-modal"

export default function ApiWebhooksPage() {
    const [isWebhookModalOpen, setIsWebhookModalOpen] = useState(false)

    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">API & Webhooks</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Developer Tools & Integrations</p>
                    </div>
                    <Button
                        onClick={() => setIsWebhookModalOpen(true)}
                        className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                    >
                        <Webhook className="w-4 h-4" />
                        <span>Add Webhook</span>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                                    <Code className="w-6 h-6 text-[#003b2f]" />
                                </div>
                                <h2 className="text-xl font-black text-gray-900">API Keys</h2>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Secret Key</label>
                                    <div className="flex gap-2">
                                        <div className="flex-1 bg-gray-50 px-4 py-4 rounded-2xl border border-gray-100 font-mono text-sm text-gray-900 flex items-center justify-between shadow-inner">
                                            <span>sk_live_••••••••••••••••••••••••••••</span>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => toast.success("Copied to clipboard")}
                                                className="h-8 w-8 text-gray-300 hover:text-[#003b2f]"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        <Button
                                            variant="outline"
                                            onClick={() => toast("Rolling API Keys...")}
                                            className="h-14 px-6 font-black uppercase tracking-widest border-gray-100 text-[#003b2f] hover:bg-gray-50 rounded-2xl transition-all"
                                        >
                                            <RefreshCw className="w-4 h-4 mr-2" />
                                            Roll
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                                        <Webhook className="w-6 h-6 text-[#003b2f]" />
                                    </div>
                                    <h2 className="text-xl font-black text-gray-900">Endpoints</h2>
                                </div>
                            </div>
                            <div className="bg-gray-50/50 rounded-2xl p-8 border border-dashed border-gray-200 text-center">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">No endpoints configured</p>
                                <p className="text-[10px] text-gray-400 mt-1">Add a URL to receive real-time event notifications</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#003b2f] rounded-3xl p-8 text-white shadow-xl shadow-emerald-900/20">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-md">
                                <ShieldCheck className="w-6 h-6 text-[#3dfbe2]" />
                            </div>
                            <h2 className="text-xl font-black">Quick Start</h2>
                        </div>
                        <div className="bg-black/20 rounded-2xl p-6 font-mono text-xs text-emerald-100/80 leading-relaxed border border-white/5 shadow-inner">
                            <p className="mb-2"><span className="text-white/40"># Initialize the client</span></p>
                            <p className="mb-1"><span className="text-[#3dfbe2]">const</span> Glaxier Money = <span className="text-[#dfff4f]">new</span> Glaxier Money(<span className="text-[#3dfbe2]">'your_api_key'</span>);</p>
                            <p className="mb-4"></p>
                            <p className="mb-2"><span className="text-white/40"># Create a payout</span></p>
                            <p><span className="text-[#3dfbe2]">await</span> Glaxier Money.payouts.create(&#123;</p>
                            <p className="pl-4">amount: <span className="text-white">1000</span>,</p>
                            <p className="pl-4">currency: <span className="text-[#3dfbe2]">'KES'</span>,</p>
                            <p className="pl-4">destination: <span className="text-[#3dfbe2]">'254XXXXXXX'</span></p>
                            <p>&#125;);</p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <p className="text-xs font-bold text-[#3dfbe2] uppercase tracking-widest mb-2">Documentation</p>
                            <p className="text-xs text-white/60 leading-relaxed">Read our full API documentation to learn more about integrations and advanced features.</p>
                            <button
                                onClick={() => toast("Opening Documentation...")}
                                className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white hover:text-[#3dfbe2] transition-colors"
                            >
                                View Full Docs <RefreshCw className="w-3 h-3 rotate-45" />
                            </button>
                        </div>
                    </div>
                </div>

                <AddWebhookModal isOpen={isWebhookModalOpen} onClose={() => setIsWebhookModalOpen(false)} />
            </div>
        </DashboardLayout>
    )
}
