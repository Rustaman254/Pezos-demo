"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"

interface CountryData {
   name: string
   currency: string
   currencyCode: string
   rate: number
   flagEmoji: string
   code: string
}

export function SendMoneyCalculator({ country }: { country: CountryData }) {
   const { isAuthenticated } = useAuth()
   const router = useRouter()
   const [amount, setAmount] = useState("100")

   const sendAmount = Number.parseFloat(amount) || 0
   const receiveAmount = (sendAmount * country.rate).toFixed(2)

   return (
      <section className="py-24 bg-[#0c231e] text-white">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
               <h2 className="text-4xl md:text-5xl font-black mb-12">
                  How much does it cost to <br /> transfer money to {country.name}?
               </h2>

               <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-8 md:p-12 text-[#003b2f] shadow-2xl overflow-hidden relative">
                  <div className="flex justify-center mb-10">
                     <span className="text-3xl font-black tracking-tighter">Glaxier Money</span>
                  </div>

                  <div className="space-y-6 mb-10">
                     <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-4">
                           <div className="w-8 h-8 rounded-full border-2 border-[#003b2f] flex items-center justify-center">
                              <div className="w-4 h-4 rounded-full bg-[#003b2f]"></div>
                           </div>
                           <span className="font-black text-lg">Tú envías (USD)</span>
                        </div>
                        <Input
                           type="number"
                           value={amount}
                           onChange={(e) => setAmount(e.target.value)}
                           className="w-32 text-right bg-transparent border-none text-2xl font-black focus-visible:ring-0 p-0"
                        />
                     </div>

                     <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-4">
                           <div className="w-8 h-8 rounded-full border-2 border-slate-200"></div>
                           <span className="font-black text-lg">Ellos reciben ({country.currencyCode})</span>
                        </div>
                        <span className="text-2xl font-black">{(parseFloat(receiveAmount)).toLocaleString()}</span>
                     </div>
                  </div>

                  <button
                     onClick={(e) => {
                        if (!isAuthenticated) {
                           e.preventDefault();
                           router.push(`/login?redirect=/send/${country.code || country.name.toLowerCase()}`);
                        }
                     }}
                     className="w-full bg-[#00b09b] text-white py-6 rounded-full text-xl font-black hover:scale-[1.02] transition-transform shadow-xl shadow-[#00b09b]/20"
                  >
                     Start your transfer
                  </button>
               </div>
            </div>

            <div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-12 max-w-5xl mx-auto border-t border-white/10 pt-20">
               <div className="flex-1">
                  <h3 className="text-2xl font-black mb-4 leading-tight">
                     How long does a transfer <br /> to {country.name} take?
                  </h3>
                  <p className="text-slate-400 font-medium">
                     With Glaxier Money your money is delivered in seconds. Your loved ones always have it when they need it.
                  </p>
               </div>

               <div className="flex-1 bg-white/5 rounded-[2.5rem] p-8 border border-white/10 flex flex-col items-center">
                  <div className="flex items-center gap-4 mb-6">
                     <span className="h-8 w-12 bg-slate-400/20 rounded"></span>
                     <span className="font-black text-xl">⚡ Glaxier Money</span>
                  </div>
                  <div className="text-3xl font-black text-[#00b09b] mb-4 text-center">
                     Your money in <br /> seconds
                  </div>
                  <button className="bg-[#00b09b] text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest mt-2 hover:bg-white hover:text-[#003b2f] transition-all">
                     Send Money Now
                  </button>
               </div>
            </div>
         </div>
      </section>
   )
}

