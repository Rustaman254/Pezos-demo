"use client"

import { useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { RevenueExpenseChart } from "@/components/dashboard/analytics/revenue-expense-chart"
import { TransactionDistributionChart } from "@/components/dashboard/analytics/transaction-distribution-chart"
import { UserGrowthChart } from "@/components/dashboard/analytics/user-growth-chart"
import { CashFlowBarChart } from "@/components/dashboard/analytics/cash-flow-bar-chart"
import { WalletDistributionChart } from "@/components/dashboard/analytics/wallet-distribution-chart"
import { ServiceRadarChart } from "@/components/dashboard/analytics/service-radar-chart"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Button } from "@/components/ui/button"
import { StatCards } from "@/components/dashboard/stat-cards"
import { Calendar as CalendarIcon, TrendingUp } from "lucide-react"
import { toast } from "sonner"
import dummyData from "@/lib/dummy-data.json"
import { addMonths, subMonths, format, isWithinInterval, startOfMonth, endOfMonth } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export default function AnalyticsPage() {
    const { analytics, wallets } = dummyData
    const [dateRange, setDateRange] = useState<{ from: Date; to: Date } | undefined>({
        from: subMonths(new Date(), 6),
        to: new Date(),
    })
    const [filterLabel, setFilterLabel] = useState("Last 6 Months")

    // Filter Logic
    const filteredData = useMemo(() => {
        if (!analytics?.monthlyData || !dateRange?.from || !dateRange?.to) return []

        return analytics.monthlyData.filter((item: any) => {
            const itemDate = new Date(item.year, ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(item.month))
            return isWithinInterval(itemDate, { start: startOfMonth(dateRange.from!), end: endOfMonth(dateRange.to!) })
        })
    }, [analytics?.monthlyData, dateRange])

    const handleQuickFilter = (months: number, label: string) => {
        const to = new Date()
        const from = subMonths(to, months)
        setDateRange({ from, to })
        setFilterLabel(label)
        toast.success(`Filtered: ${label}`)
    }

    const handleExport = () => {
        if (!filteredData.length) {
            toast.error("No data to export")
            return
        }

        const headers = ["Month", "Year", "Revenue", "Expenses", "Inflow", "Outflow", "User Growth"]
        const csvContent = [
            headers.join(","),
            ...filteredData.map((row: any) => [
                row.month,
                row.year,
                row.revenue,
                row.expenses,
                row.inflow,
                row.outflow,
                row.userGrowth
            ].join(","))
        ].join("\n")

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.setAttribute("download", `analytics_export_${format(new Date(), "yyyy-MM-dd")}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        toast.success("Analytics report downloaded successfully")
    }

    return (
        <DashboardLayout>
            <div className="p-8 font-sans space-y-8 bg-gray-50/50 min-h-full animate-in fade-in duration-500">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black mb-1 tracking-tight text-gray-900 uppercase">Analytics</h1>
                        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Financial Performance & Trends</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Quick Filters */}
                        <div className="flex items-center bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                            {[
                                { label: "1M", months: 1 },
                                { label: "6M", months: 6 },
                                { label: "1Y", months: 12 },
                            ].map((f) => (
                                <button
                                    key={f.label}
                                    onClick={() => handleQuickFilter(f.months, `Last ${f.months} Months`)}
                                    className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${filterLabel === `Last ${f.months} Months`
                                        ? "bg-[#003b2f] text-[#3dfbe2] shadow-sm"
                                        : "text-gray-400 hover:text-gray-900 hover:bg-gray-50"
                                        }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        {/* Date Picker */}
                        <Popover>
                            <PopoverTrigger asChild>
                                <button
                                    className={cn(
                                        "flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-all font-bold text-xs uppercase tracking-widest text-gray-700 h-11 shadow-sm group",
                                        !dateRange && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="w-4 h-4 text-gray-400 group-hover:text-[#003b2f] transition-colors" />
                                    <span>
                                        {dateRange?.from ? (
                                            dateRange.to ? (
                                                <>
                                                    {format(dateRange.from, "LLO y")} -{" "}
                                                    {format(dateRange.to, "LLO y")}
                                                </>
                                            ) : (
                                                format(dateRange.from, "LLO y")
                                            )
                                        ) : (
                                            <span>Pick a date</span>
                                        )}
                                    </span>
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 rounded-3xl border-gray-100 shadow-xl" align="end">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={dateRange?.from}
                                    selected={dateRange}
                                    onSelect={(range) => {
                                        if (range?.from) {
                                            setDateRange({ from: range.from, to: range.to || range.from })
                                            if (range.to) setFilterLabel("Custom Range")
                                        }
                                    }}
                                    numberOfMonths={2}
                                    className="p-4"
                                />
                            </PopoverContent>
                        </Popover>

                        <Button
                            onClick={handleExport}
                            className="bg-[#003b2f] hover:bg-[#002a21] text-[#3dfbe2] gap-2 h-11 px-6 font-black uppercase tracking-widest shadow-xl shadow-emerald-900/10 transition-all active:scale-95"
                        >
                            <TrendingUp className="w-4 h-4" />
                            <span>Export Data</span>
                        </Button>
                    </div>
                </div>

                <StatCards />

                {/* Main Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 h-[400px]">
                        <RevenueExpenseChart data={filteredData} />
                    </div>
                    <div className="lg:col-span-1 h-[400px]">
                        <WalletDistributionChart data={wallets} />
                    </div>
                </div>

                {/* Secondary Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 h-[380px]">
                        <ServiceRadarChart data={analytics.serviceUsage} />
                    </div>
                    <div className="lg:col-span-2 h-[380px]">
                        <CashFlowBarChart data={filteredData} />
                    </div>
                </div>

                {/* Tertiary Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 h-full">
                        <UserGrowthChart />
                    </div>
                    <div className="lg:col-span-2">
                        <RecentActivities title="Recent Transactions" />
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

