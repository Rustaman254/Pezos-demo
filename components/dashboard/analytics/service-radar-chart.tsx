"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts"

interface ServiceRadarChartProps {
    data: any[]
}

export function ServiceRadarChart({ data }: ServiceRadarChartProps) {
    return (
        <Card className="border-gray-100 shadow-sm rounded-3xl overflow-hidden h-full">
            <CardHeader className="pb-0 pt-6 px-6">
                <CardTitle className="text-xl font-black text-gray-900 uppercase tracking-tight">Service Usage</CardTitle>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Transaction Volume by Channel</p>
            </CardHeader>
            <CardContent className="p-0 flex items-center justify-center h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                        <PolarGrid stroke="#e5e7eb" strokeDasharray="4 4" />
                        <PolarAngleAxis
                            dataKey="service"
                            tick={{ fill: '#6b7280', fontSize: 10, fontWeight: 700 }}
                            tickFormatter={(value) => value.toUpperCase()}
                        />
                        <Tooltip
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
                        <Radar
                            name="Usage"
                            dataKey="usage"
                            stroke="#003b2f"
                            strokeWidth={3}
                            fill="#003b2f"
                            fillOpacity={0.2}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
