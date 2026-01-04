"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useState } from "react"
import { ArrowUpRight, ArrowDownRight, TrendingUp } from "lucide-react"


interface RevenueExpenseChartProps {
    data?: any[]
}


export function RevenueExpenseChart({ data = [] }: RevenueExpenseChartProps) {
    const [timeRange, setTimeRange] = useState("6m")

    // Calculate totals based on data
    const totalRevenue = data.reduce((acc, curr) => acc + (curr.revenue || 0), 0)
    const totalExpenses = data.reduce((acc, curr) => acc + (curr.expenses || 0), 0)

    return (
        <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden h-full cursor-default">
            <CardHeader className="pb-0 pt-6 px-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <CardTitle className="text-xl font-black text-gray-900 uppercase tracking-tight">Revenue vs Expenses</CardTitle>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Financial Overview</p>
                    </div>
                </div>
                <div className="flex items-center gap-6 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                            <ArrowUpRight className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Income</p>
                            <p className="text-lg font-black text-emerald-700">${totalRevenue.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                            <ArrowDownRight className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expenses</p>
                            <p className="text-lg font-black text-red-700">${totalExpenses.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="h-[300px] w-full bg-gradient-to-b from-transparent to-gray-50/50">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#003b2f" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#003b2f" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} stroke="#E5E7EB" strokeDasharray="4 4" />
                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                                tickFormatter={(value) => value.toUpperCase()}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 700 }}
                                tickFormatter={(value) => `$${value / 1000}k`}
                            />
                            <Tooltip
                                cursor={{ stroke: '#003b2f', strokeWidth: 1, strokeDasharray: '3 3' }}
                                contentStyle={{
                                    backgroundColor: '#003b2f',
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 10px 25px -5px rgba(0, 59, 47, 0.3)',
                                    color: 'white'
                                }}
                                itemStyle={{ color: '#3dfbe2', fontSize: '11px', fontWeight: 'bold', textTransform: 'uppercase' }}
                                labelStyle={{ color: 'white', fontWeight: '900', marginBottom: '8px', fontSize: '12px' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="revenue"
                                stroke="#003b2f"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorRevenue)"
                                name="Revenue"
                            />
                            <Area
                                type="monotone"
                                dataKey="expenses"
                                stroke="#ef4444"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorExpenses)"
                                name="Expenses"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
