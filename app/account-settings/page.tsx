"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Lock, Bell, Shield, Globe } from "lucide-react"

export default function AccountSettingsPage() {
    return (
        <DashboardLayout>
            <div className="p-6 font-sans space-y-8 max-w-4xl">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Account Settings</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Personal Preferences & Security</p>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Profile Section */}
                    <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                                <User className="w-6 h-6 text-[#003b2f]" />
                            </div>
                            <h2 className="text-xl font-black text-gray-900">Personal Information</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</Label>
                                <Input placeholder="John Doe" className="h-14 bg-gray-50 border-gray-100 rounded-2xl focus:ring-4 focus:ring-[#003b2f]/5 font-bold" />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email Address</Label>
                                <Input placeholder="john@example.com" className="h-14 bg-gray-50 border-gray-100 rounded-2xl focus:ring-4 focus:ring-[#003b2f]/5 font-bold" />
                            </div>
                        </div>

                        <div className="mt-10">
                            <Button className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] px-10 h-14 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 rounded-2xl transition-all active:scale-95">
                                Save Changes
                            </Button>
                        </div>
                    </section>

                    {/* Security Section */}
                    <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                                <Lock className="w-6 h-6 text-[#003b2f]" />
                            </div>
                            <h2 className="text-xl font-black text-gray-900">Security</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                <div>
                                    <p className="text-sm font-black text-gray-900">Password</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last changed 3 months ago</p>
                                </div>
                                <Button variant="outline" className="h-10 px-6 font-black uppercase tracking-widest border-gray-100 text-[#003b2f] hover:bg-gray-50 rounded-xl transition-all">
                                    Change
                                </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                <div>
                                    <p className="text-sm font-black text-gray-900">Two-Factor Authentication</p>
                                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Enabled via Authenticator App</p>
                                </div>
                                <Button variant="outline" className="h-10 px-6 font-black uppercase tracking-widest border-gray-100 text-[#003b2f] hover:bg-gray-50 rounded-xl transition-all">
                                    Manage
                                </Button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </DashboardLayout>
    )
}
