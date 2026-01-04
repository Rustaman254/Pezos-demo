"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
    { name: "Mon", active: 240, new: 120 },
    { name: "Tue", active: 390, new: 150 },
    { name: "Wed", active: 580, new: 200 },
    { name: "Thu", active: 470, new: 180 },
    { name: "Fri", active: 750, new: 250 },
    { name: "Sat", active: 890, new: 300 },
    { name: "Sun", active: 920, new: 320 },
]

export function UserGrowthChart() {
    return (
        <Card className="border-gray-100 shadow-sm rounded-3xl h-full">
            <CardHeader className="pt-6 px-6">
                <CardTitle className="text-xl font-black text-gray-900 uppercase tracking-tight">Activity Growth</CardTitle>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Weekly Active Users</p>
            </CardHeader>
            <CardContent className="p-0 pb-6 pr-6">
                <div className="h-[250px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={data}
                            margin={{ top: 5, right: 0, left: -20, bottom: 0 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 10, fill: '#9ca3af', fontWeight: 'bold' }}
                            />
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
                            <Line
                                type="monotone"
                                dataKey="active"
                                stroke="#003b2f"
                                strokeWidth={3}
                                dot={{ r: 4, fill: "#003b2f", strokeWidth: 2, stroke: "#fff" }}
                                activeDot={{ r: 6, fill: "#3dfbe2", stroke: "#003b2f" }}
                            />
                            <Line
                                type="monotone"
                                dataKey="new"
                                stroke="#dfff4f"
                                strokeWidth={3}
                                dot={false}
                                strokeDasharray="4 4"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
