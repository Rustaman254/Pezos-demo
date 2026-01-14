import { ArrowRight, Wallet, Send, Download, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import dummyData from "@/lib/dummy-data.json"
import Link from "next/link"

export function StatCards() {
  const { stats } = dummyData

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* My Balance Card */}
      <Card className="relative bg-[#003b2f] text-white border-0 overflow-hidden shadow-xl shadow-emerald-900/20">
        {/* Glossy radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-white/10 via-transparent to-transparent opacity-70 pointer-events-none" />
        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/10">
                <Wallet className="w-5 h-5 text-[#3dfbe2]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">My balance</p>
                <p className="text-xs font-bold text-white/40">Available Funds</p>
              </div>
            </div>
            <button className="text-white/40 hover:text-white transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold tracking-tight">${stats.balance}</span>
            <span className="text-[10px] bg-[#3dfbe2] text-[#003b2f] px-2 py-0.5 rounded-full font-bold">{stats.balanceChange}</span>
          </div>
          <Link href="/wallets" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all text-[#3dfbe2]">
            <span>See details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </CardContent>
      </Card>

      <Card className="border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <Send className="w-5 h-5 text-[#003b2f]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Money Sent</p>
                <p className="text-xs font-bold text-gray-300 uppercase">This Month</p>
              </div>
            </div>
            <button className="text-gray-300 hover:text-gray-900 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold tracking-tight text-gray-900">${stats.sent}</span>
            <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-bold">{stats.sentChange}</span>
          </div>
          <Link href="/financials?tab=payments" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all text-[#003b2f]">
            <span>View transfers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </CardContent>
      </Card>

      <Card className="border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <Download className="w-5 h-5 text-[#003b2f]" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Money Received</p>
                <p className="text-xs font-bold text-gray-300 uppercase">This Month</p>
              </div>
            </div>
            <button className="text-gray-300 hover:text-gray-900 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold tracking-tight text-gray-900">${stats.received}</span>
            <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-bold">{stats.receivedChange}</span>
          </div>
          <Link href="/financials?tab=collections" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all text-[#003b2f]">
            <span>View receipts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
