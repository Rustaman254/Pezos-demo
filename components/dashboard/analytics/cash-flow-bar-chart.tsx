"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"




interface CashFlowBarChartProps {
    data?: any[]
}

export function CashFlowBarChart({ data = [] }: CashFlowBarChartProps) {
    return (
        <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden cursor-default">
            <CardHeader className="pb-0 pt-6 px-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <CardTitle className="text-xl font-black text-gray-900 uppercase tracking-tight">Cash Flow</CardTitle>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Inflow vs Outflow</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="h-[300px] w-full bg-gradient-to-b from-transparent to-gray-50/50 pt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} barGap={0}>
                            <defs>
                                <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#003b2f" stopOpacity={1} />
                                    <stop offset="100%" stopColor="#003b2f" stopOpacity={0.6} />
                                </linearGradient>
                                <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#3dfbe2" stopOpacity={1} />
                                    <stop offset="100%" stopColor="#3dfbe2" stopOpacity={0.6} />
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
                                cursor={{ fill: 'rgba(0,0,0,0.02)' }}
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
                            <Bar
                                name="Inflow"
                                dataKey="inflow"
                                fill="url(#colorInflow)"
                                radius={[4, 4, 0, 0]}
                                barSize={20}
                            />
                            <Bar
                                name="Outflow"
                                dataKey="outflow"
                                fill="url(#colorOutflow)"
                                radius={[4, 4, 0, 0]}
                                barSize={20}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
