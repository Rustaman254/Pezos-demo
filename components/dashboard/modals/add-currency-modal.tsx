"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AddCurrencyModalProps {
    isOpen: boolean
    onClose: () => void
}

const allCurrencies = [
    { code: "USD", name: "United States Dollar", flag: "🇺🇸" },
    { code: "EUR", name: "Euro", flag: "🇪🇺" },
    { code: "GBP", name: "British Pound", flag: "🇬🇧" },
    { code: "KES", name: "Kenyan Shilling", flag: "🇰🇪" },
    { code: "UGX", name: "Ugandan Shilling", flag: "🇺🇬" },
    { code: "TZS", name: "Tanzanian Shilling", flag: "🇹🇿" },
    { code: "NGN", name: "Nigerian Naira", flag: "🇳🇬" },
    { code: "ZAR", name: "South African Rand", flag: "🇿🇦" },
    { code: "CAD", name: "Canadian Dollar", flag: "🇨🇦" },
    { code: "AUD", name: "Australian Dollar", flag: "🇦🇺" },
    { code: "JPY", name: "Japanese Yen", flag: "🇯🇵" },
    { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
]

export function AddCurrencyModal({ isOpen, onClose }: AddCurrencyModalProps) {
    const [searchQuery, setSearchQuery] = useState("")
    const filteredCurrencies = allCurrencies.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px] p-0 gap-0 overflow-hidden bg-white border-gray-100 shadow-2xl rounded-3xl">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle className="text-xl font-black text-gray-900 text-center uppercase tracking-tight">Add Currency</DialogTitle>
                </DialogHeader>

                <div className="px-6 pb-4">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-[#003b2f] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search currencies..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-transparent focus:border-gray-100 focus:bg-white rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-[#003b2f]/5 transition-all font-bold text-gray-900 shadow-sm"
                        />
                    </div>
                </div>

                <div className="max-h-[300px] overflow-y-auto px-2 pb-2">
                    {filteredCurrencies.map((currency) => (
                        <button
                            key={currency.code}
                            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all group"
                            onClick={() => {
                                // In a real app, this would add the currency
                                onClose()
                            }}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
                                    {currency.flag}
                                </div>
                                <div className="text-left">
                                    <p className="text-sm font-bold text-gray-900">{currency.code}</p>
                                    <p className="text-xs font-medium text-gray-400">{currency.name}</p>
                                </div>
                            </div>
                            <Button size="sm" variant="ghost" className="text-[#003b2f] font-bold bg-emerald-50 hover:bg-[#003b2f] hover:text-[#3dfbe2]">
                                Add
                            </Button>
                        </button>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    )
}
