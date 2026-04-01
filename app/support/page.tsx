"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { LifeBuoy, MessageSquare, BookOpen, ExternalLink, HelpCircle } from "lucide-react"

export default function SupportPage() {
    const faqs = [
        { q: "How do I increase my transfer limits?", a: "Go to your profile section in the sidebar and click 'Verify Identity'. Our team will review your documents within 24 hours." },
        { q: "What are the transaction fees?", a: "Standard transfers are free. Currency conversion has a small transparent fee based on mid-market rates." },
        { q: "How long do settlements take?", a: "Most settlements are instant, but some banks may take up to 24 hours to reflect the funds in your account." },
    ]

    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Support & Help</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Assistance Center</p>
                    </div>
                    <Button className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95">
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat with Support</span>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    <div className="space-y-6">
                        <h2 className="text-xl font-black text-gray-900 mb-2">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:border-[#003b2f]/20 transition-all group">
                                    <h3 className="font-black text-[#003b2f] mb-3 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 group-hover:bg-[#003b2f] group-hover:text-[#3dfbe2] transition-colors">
                                            <HelpCircle className="w-4 h-4" />
                                        </div>
                                        {faq.q}
                                    </h3>
                                    <p className="text-sm text-gray-500 font-bold leading-relaxed">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h2 className="text-xl font-black text-gray-900 mb-2">Resources</h2>
                        <div className="bg-[#003b2f] rounded-3xl p-10 text-white shadow-xl shadow-emerald-900/20 relative overflow-hidden group">
                            {/* Decorative element */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />

                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-md mb-6">
                                <BookOpen className="w-8 h-8 text-[#3dfbe2]" />
                            </div>
                            <h3 className="text-2xl font-black mb-3">Developer Hub</h3>
                            <p className="text-white/60 text-sm mb-8 leading-relaxed font-bold">
                                Explore our comprehensive guides, API references, and SDKs to build seamless financial experiences with Glaxier Money.
                            </p>
                            <Button className="bg-[#3dfbe2] hover:bg-[#2ddbc4] text-[#003b2f] font-black uppercase tracking-widest gap-2 h-12 px-8 rounded-2xl transition-all shadow-lg active:scale-95">
                                <span>View Portal</span>
                                <ExternalLink className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-[#003b2f]/20 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 group-hover:bg-[#003b2f] group-hover:text-[#3dfbe2] transition-colors">
                                    <LifeBuoy className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900">Email Support</h4>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Response within 2 hours</p>
                                </div>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-[#003b2f] transition-colors" />
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
