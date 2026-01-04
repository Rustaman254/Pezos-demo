"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

interface WalletDistributionChartProps {
    data: any[]
}

const COLORS = ['#003b2f', '#3dfbe2', '#059669', '#10b981', '#34d399']

export function WalletDistributionChart({ data }: WalletDistributionChartProps) {
    // Transform wallet data for pie chart if needed, or assume passed data is ready
    // Assuming data passed is array of wallets with balance string we need to parse
    const chartData = data.map(w => ({
        name: w.currency,
        value: parseFloat(w.balance.replace(/,/g, '')),
        fullValue: w.balance
    }))

    return (
        <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden h-full">
            <CardHeader className="pb-0 pt-6 px-6">
                <CardTitle className="text-xl font-black text-gray-900 uppercase tracking-tight">Wallet Distribution</CardTitle>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Balance by Currency</p>
            </CardHeader>
            <CardContent className="p-0 flex items-center justify-center h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#003b2f',
                                borderRadius: '12px',
                                border: 'none',
                                boxShadow: '0 10px 25px -5px rgba(0, 59, 47, 0.3)',
                                color: 'white'
                            }}
                            itemStyle={{ color: '#3dfbe2', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase' }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
