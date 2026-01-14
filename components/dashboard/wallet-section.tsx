import { Plus, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import dummyData from "@/lib/dummy-data.json"

import { useState } from "react"
import { AddCurrencyModal } from "@/components/dashboard/modals/add-currency-modal"

export function WalletSection() {
  const { wallets } = dummyData
  const [isAddCurrencyOpen, setIsAddCurrencyOpen] = useState(false)

  return (
    <>
      <Card className="border-gray-100 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold text-gray-900">My Wallets</CardTitle>
              <p className="text-xs font-medium text-gray-400">Integrated Financial Hub</p>
            </div>
            <button
              onClick={() => setIsAddCurrencyOpen(true)}
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#003b2f] hover:text-[#002a21] border border-gray-100 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Currency</span>
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 scroll-smooth">
            {wallets.map((wallet) => (
              <div key={wallet.currency} className="flex-none w-[180px] border border-gray-100 rounded-3xl p-4 hover:border-[#003b2f]/20 hover:shadow-md transition-all group bg-gray-50/50 hover:bg-white relative overflow-hidden">
                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center text-base shadow-sm">
                      {wallet.flag}
                    </div>
                    <span className="font-black text-xs text-gray-900">{wallet.currency}</span>
                  </div>
                  <button className="text-gray-300 hover:text-gray-900 transition-colors">
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-lg font-black text-gray-900 mb-1 tracking-tight relative z-10">{wallet.balance}</p>

                {/* Active Indicator */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#003b2f]/5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150" />
              </div>
            ))}

            {/* Add New Pill */}
            <button
              onClick={() => setIsAddCurrencyOpen(true)}
              className="flex-none w-[60px] h-[110px] border-2 border-dashed border-gray-100 rounded-3xl flex flex-col items-center justify-center gap-2 hover:border-[#003b2f]/30 hover:bg-gray-50/50 transition-all group"
            >
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#003b2f] group-hover:text-[#3dfbe2] transition-colors">
                <Plus className="w-4 h-4 text-gray-400 group-hover:text-[#3dfbe2]" />
              </div>
            </button>
          </div>
        </CardContent>
      </Card>

      <AddCurrencyModal isOpen={isAddCurrencyOpen} onClose={() => setIsAddCurrencyOpen(false)} />
    </>
  )
}
