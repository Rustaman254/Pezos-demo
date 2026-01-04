"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { month: "Jan", value: 0 },
  { month: "Feb", value: 15000 },
  { month: "Mar", value: 48000 },
  { month: "Apr", value: 32000 },
  { month: "May", value: 38000 },
  { month: "Jun", value: 45000 },
  { month: "Jul", value: 42000 },
]

export function CashFlowChart() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Cash Flow</CardTitle>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm rounded-lg hover:bg-gray-100">Monthly</button>
            <button className="relative px-3 py-1.5 text-sm rounded-lg bg-[#003b2f] text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-radial from-white/20 via-transparent to-transparent opacity-60" />
              <span className="relative">Yearly</span>
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <p className="text-3xl font-semibold mb-1">$342,323.44</p>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <defs>
              {/* Vertical gradient from green (top) to white (bottom) */}
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#003b2f" stopOpacity={1} />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="month" stroke="#888" fontSize={12} axisLine={false} tickLine={false} />
            <YAxis
              stroke="#888"
              fontSize={12}
              tickFormatter={(value) => `${value / 1000}k`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(5, 96, 58, 0.05)" }}
              contentStyle={{
                backgroundColor: "#1C1C1C",
                border: "none",
                borderRadius: "8px",
                color: "white",
                padding: "12px",
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, "Cashflow"]}
              labelFormatter={(label) => `${label} 23, 2026`}
              itemStyle={{ color: "white" }}
            />
            <Bar dataKey="value" fill="url(#barGradient)" radius={[8, 8, 0, 0]} maxBarSize={50} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
