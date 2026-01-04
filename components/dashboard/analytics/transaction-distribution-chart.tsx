"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

const data = [
    { name: "M-Pesa", value: 450, color: "#00c435" },
    { name: "Bank Transfer", value: 300, color: "#003b2f" },
    { name: "Card Payment", value: 200, color: "#3dfbe2" },
    { name: "Airtel Money", value: 150, color: "#ef4444" },
]

export function TransactionDistributionChart() {
    return (
        <Card className="border-gray-100 shadow-sm rounded-3xl h-full flex flex-col">
            <CardHeader className="pb-0 pt-6 px-6">
                <CardTitle className="text-xl font-black text-gray-900 uppercase tracking-tight">Channel Mix</CardTitle>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Transaction Volume by Source</p>
            </CardHeader>
            <CardContent className="flex-1 min-h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1C1C1C',
                                borderRadius: '8px',
                                border: 'none',
                                color: 'white',
                                fontSize: '12px',
                                fontWeight: 'bold',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}
                            itemStyle={{ color: '#3dfbe2' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
                {/* Custom Legend */}
                <div className="absolute bottom-4 left-0 w-full flex justify-center gap-4 flex-wrap px-4">
                    {data.map((item, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.name}</span>
                        </div>
                    ))}
                </div>
                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
                    <div className="text-center">
                        <p className="text-2xl font-black text-gray-900">1.1k</p>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Total</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
