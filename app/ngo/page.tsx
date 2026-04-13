"use client"

import { useState } from "react"
import {
  Building2,
  Users,
  Package,
  TrendingUp,
  MapPin,
  Calendar,
  ChevronRight,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  ExternalLink,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const stats = [
  {
    title: "Partner NGOs",
    value: "342",
    change: "+12",
    changeType: "positive" as const,
    description: "this month",
    icon: Building2,
  },
  {
    title: "Active Projects",
    value: "1,247",
    change: "+89",
    changeType: "positive" as const,
    description: "ongoing",
    icon: Package,
  },
  {
    title: "Field Workers",
    value: "8,432",
    change: "+523",
    changeType: "positive" as const,
    description: "deployed",
    icon: Users,
  },
  {
    title: "Efficiency Rate",
    value: "94.2%",
    change: "+2.1%",
    changeType: "positive" as const,
    description: "avg allocation",
    icon: TrendingUp,
  },
]

const ngos = [
  {
    id: "1",
    name: "Global Health Initiative",
    logo: "GHI",
    category: "Healthcare",
    location: "Nairobi, Kenya",
    projects: 24,
    beneficiaries: "45,000",
    budget: "$2.4M",
    utilization: 92,
    status: "active",
  },
  {
    id: "2",
    name: "Water for All Foundation",
    logo: "WAF",
    category: "Water & Sanitation",
    location: "Mumbai, India",
    projects: 18,
    beneficiaries: "32,000",
    budget: "$1.8M",
    utilization: 87,
    status: "active",
  },
  {
    id: "3",
    name: "Education First Network",
    logo: "EFN",
    category: "Education",
    location: "Lima, Peru",
    projects: 15,
    beneficiaries: "28,000",
    budget: "$1.2M",
    utilization: 95,
    status: "active",
  },
  {
    id: "4",
    name: "Shelter & Relief Corps",
    logo: "SRC",
    category: "Emergency Relief",
    location: "Dhaka, Bangladesh",
    projects: 12,
    beneficiaries: "65,000",
    budget: "$3.1M",
    utilization: 78,
    status: "active",
  },
  {
    id: "5",
    name: "Food Security Alliance",
    logo: "FSA",
    category: "Food & Nutrition",
    location: "Lagos, Nigeria",
    projects: 21,
    beneficiaries: "55,000",
    budget: "$2.8M",
    utilization: 89,
    status: "pending",
  },
]

const projectData = [
  { month: "Jan", completed: 45, ongoing: 120 },
  { month: "Feb", completed: 52, ongoing: 135 },
  { month: "Mar", completed: 48, ongoing: 142 },
  { month: "Apr", completed: 61, ongoing: 158 },
  { month: "May", completed: 55, ongoing: 165 },
  { month: "Jun", completed: 67, ongoing: 178 },
]

const categoryData = [
  { name: "Healthcare", value: 28, color: "#dab03e" },
  { name: "Education", value: 22, color: "#3eb2a5" },
  { name: "Water", value: 18, color: "#6b8cce" },
  { name: "Food", value: 17, color: "#e07c4e" },
  { name: "Shelter", value: 15, color: "#a67bc5" },
]

export default function NGODashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredNgos = ngos.filter((ngo) => {
    const matchesSearch = ngo.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || ngo.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <DashboardLayout title="NGO Dashboard" subtitle="Manage partner organizations">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Project Status Chart */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Project Status</h3>
              <p className="text-sm text-muted-foreground">Completed vs ongoing projects</p>
            </div>
            <Button variant="outline" size="sm" className="border-border/50">
              <Calendar className="h-4 w-4 mr-2" />
              Last 6 months
            </Button>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(25, 28, 38, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="completed" fill="#3eb2a5" radius={[4, 4, 0, 0]} name="Completed" />
                <Bar dataKey="ongoing" fill="#dab03e" radius={[4, 4, 0, 0]} name="Ongoing" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">By Category</h3>
            <p className="text-sm text-muted-foreground">NGO distribution</p>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(25, 28, 38, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`${value}%`, ""]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-muted-foreground">{cat.name}</span>
                </div>
                <span className="font-medium text-foreground">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NGO List */}
      <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Partner Organizations</h3>
            <p className="text-sm text-muted-foreground">
              {filteredNgos.length} organizations found
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search NGOs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground w-48"
              />
            </div>
            <Button variant="outline" size="icon" className="border-border/50">
              <Filter className="h-4 w-4" />
            </Button>
            <Button className="bg-primary hover:bg-primary/90 glow-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add NGO
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/30">
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Organization
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Category
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Projects
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Beneficiaries
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Budget
                </th>
                <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Utilization
                </th>
                <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/20">
              {filteredNgos.map((ngo, index) => (
                <tr
                  key={ngo.id}
                  className="hover:bg-secondary/30 transition-colors animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border border-border">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                          {ngo.logo}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-foreground">{ngo.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {ngo.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant="outline" className="border-border/50">
                      {ngo.category}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-foreground">{ngo.projects}</td>
                  <td className="py-4 px-4 text-foreground">{ngo.beneficiaries}</td>
                  <td className="py-4 px-4 text-foreground font-medium">{ngo.budget}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Progress
                        value={ngo.utilization}
                        className="h-2 w-20 bg-secondary/50"
                      />
                      <span
                        className={cn(
                          "text-sm font-medium",
                          ngo.utilization >= 90 ? "text-accent" : ngo.utilization >= 70 ? "text-primary" : "text-destructive"
                        )}
                      >
                        {ngo.utilization}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary/50">
                        <ExternalLink className="h-4 w-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-secondary/50">
                        <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
