"use client"

import { Search, Filter, MoreVertical } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import dummyData from "@/lib/dummy-data.json"

interface RecentActivitiesProps {
  title?: string;
  activities?: any[];
}

export function RecentActivities({ title = "Recent Activities", activities = dummyData.activities }: RecentActivitiesProps) {
  return (
    <Card className="border-gray-100 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-gray-900">{title}</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="pl-9 pr-4 py-2 bg-gray-50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#003b2f]/10 transition-all font-medium border-transparent focus:border-[#003b2f]/20"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-100 hover:bg-gray-50 font-bold transition-all">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-xs uppercase tracking-tight text-gray-600">Filter</span>
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-4 px-4">
                  <Checkbox className="border-gray-300" />
                </th>
                <th className="text-left py-4 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Activity</th>
                <th className="text-left py-4 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Order ID</th>
                <th className="text-left py-4 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date / Time</th>
                <th className="text-left py-4 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                <th className="text-left py-4 px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                <th className="py-4 px-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {activities.map((item: any, index: number) => (
                <tr key={index} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-4">
                    <Checkbox className="border-gray-300" />
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-bold text-sm text-gray-900">{item.activity}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{item.service}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-xs font-medium text-gray-500 group-hover:text-gray-900 transition-colors uppercase tracking-wider">{item.orderId}</td>
                  <td className="py-4 px-4">
                    <p className="text-xs font-bold text-gray-700">{item.date}</p>
                    <p className="text-[10px] font-medium text-gray-400">{item.time}</p>
                  </td>
                  <td className="py-4 px-4 text-sm font-black text-gray-900">{item.price}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Completed' ? 'bg-emerald-500' : 'bg-orange-400'}`} />
                      <span className={`text-[10px] font-black uppercase tracking-widest ${item.statusColor}`}>
                        {item.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-gray-300 hover:text-[#003b2f] opacity-0 group-hover:opacity-100 transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
