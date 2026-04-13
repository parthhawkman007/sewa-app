"use client"

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

const data = [
  { month: "Jan", donations: 42000, distributed: 38000 },
  { month: "Feb", donations: 55000, distributed: 48000 },
  { month: "Mar", donations: 48000, distributed: 52000 },
  { month: "Apr", donations: 62000, distributed: 58000 },
  { month: "May", donations: 78000, distributed: 72000 },
  { month: "Jun", donations: 85000, distributed: 80000 },
  { month: "Jul", donations: 92000, distributed: 88000 },
]

export function AllocationChart() {
  const primaryColor = "#dab03e"
  const accentColor = "#3eb2a5"

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Resource Flow</h3>
        <p className="text-sm text-muted-foreground">
          Donation vs distribution trends
        </p>
      </div>
      <div className="flex gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: primaryColor }}
          />
          <span className="text-sm text-muted-foreground">Donations</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-sm text-muted-foreground">Distributed</span>
        </div>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="donationsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={primaryColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={primaryColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="distributedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentColor} stopOpacity={0.3} />
                <stop offset="100%" stopColor={accentColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808080", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808080", fontSize: 12 }}
              tickFormatter={(value) => `$${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(25, 28, 38, 0.95)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
            />
            <Area
              type="monotone"
              dataKey="donations"
              stroke={primaryColor}
              strokeWidth={2}
              fill="url(#donationsGradient)"
              name="Donations"
            />
            <Area
              type="monotone"
              dataKey="distributed"
              stroke={accentColor}
              strokeWidth={2}
              fill="url(#distributedGradient)"
              name="Distributed"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
