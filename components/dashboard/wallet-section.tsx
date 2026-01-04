import { Plus, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import dummyData from "@/lib/dummy-data.json"

export function WalletSection() {
  const { wallets } = dummyData

  return (
    <Card className="border-gray-100 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold text-gray-900">My Wallets</CardTitle>
            <p className="text-xs font-medium text-gray-400">Integrated Financial Hub</p>
          </div>
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#003b2f] hover:text-[#002a21] border border-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-all">
            <Plus className="w-4 h-4" />
            <span>Add Currency</span>
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wallets.map((wallet) => (
            <div key={wallet.currency} className="border border-gray-100 rounded-2xl p-4 hover:border-[#003b2f]/20 hover:shadow-md transition-all group bg-gray-50/30">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-lg shadow-sm">
                    {wallet.flag}
                  </div>
                  <span className="font-black text-sm text-gray-900">{wallet.currency}</span>
                </div>
                <button className="text-gray-300 hover:text-gray-900 transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xl font-black text-gray-900 mb-1">{wallet.balance}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{wallet.limit}</p>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Active</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
