"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { UsersRound, UserPlus, Shield, MoreVertical } from "lucide-react"
import { toast } from "sonner"
import { InviteMemberModal } from "@/components/dashboard/modals/invite-member-modal"

import dummyData from "@/lib/dummy-data.json"

export default function TeamRolesPage() {
    const { team } = dummyData
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)

    return (
        <DashboardLayout>
            <div className="p-8 font-sans space-y-8 bg-gray-50/50 min-h-full relative overflow-hidden">
                {/* Decorative Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

                <div className="flex items-center justify-between relative z-10">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Team & Roles</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <UsersRound className="w-4 h-4 text-[#003b2f]" />
                            Internal Access Management
                        </p>
                    </div>
                    <Button
                        onClick={() => setIsInviteModalOpen(true)}
                        className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                    >
                        <UserPlus className="w-4 h-4" />
                        <span>Invite Member</span>
                    </Button>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left py-4 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Member</th>
                                    <th className="text-left py-4 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
                                    <th className="text-left py-4 px-8 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="py-4 px-8"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {team.map((member, i) => (
                                    <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 px-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-[#003b2f] text-[#3dfbe2] rounded-xl flex items-center justify-center font-black text-sm shadow-md border border-white/5 group-hover:scale-105 transition-transform">
                                                    {member.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">{member.name}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{member.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-8">
                                            <div className="flex items-center gap-2">
                                                <Shield className="w-3.5 h-3.5 text-gray-400" />
                                                <span className="text-xs font-bold text-gray-700 uppercase tracking-tight">{member.role}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-8">
                                            <div className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                                                    {member.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-8 text-right">
                                            <button
                                                onClick={() => toast.info(`Managing access for ${member.name}`)}
                                                className="text-gray-300 hover:text-[#003b2f] opacity-0 group-hover:opacity-100 transition-all"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <InviteMemberModal isOpen={isInviteModalOpen} onClose={() => setIsInviteModalOpen(false)} />
            </div>
        </DashboardLayout>
    )
}
