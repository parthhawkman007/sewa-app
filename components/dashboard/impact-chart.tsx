"use client"

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts"

const data = [
  { category: "Food", value: 35, color: "#dab03e" },
  { category: "Medical", value: 28, color: "#3eb2a5" },
  { category: "Shelter", value: 20, color: "#5ca89a" },
  { category: "Education", value: 12, color: "#6b7d9a" },
  { category: "Other", value: 5, color: "#8b5c5c" },
]

export function ImpactChart() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Resource Categories
        </h3>
        <p className="text-sm text-muted-foreground">Distribution by type</p>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" barCategoryGap="20%">
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#808080", fontSize: 12 }}
              tickFormatter={(value) => `${value}%`}
            />
            <YAxis
              type="category"
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#ccc", fontSize: 13 }}
              width={70}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(25, 28, 38, 0.95)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value: number) => [`${value}%`, "Allocation"]}
            />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
