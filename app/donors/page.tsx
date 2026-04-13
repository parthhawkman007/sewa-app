"use client"

import { useState } from "react"
import {
  Heart,
  DollarSign,
  TrendingUp,
  Gift,
  Calendar,
  ChevronRight,
  Plus,
  Search,
  Crown,
  Medal,
  Award,
  ArrowUpRight,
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
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts"

const stats = [
  {
    title: "Total Donations",
    value: "$4.2M",
    change: "+23.1%",
    changeType: "positive" as const,
    description: "this year",
    icon: DollarSign,
  },
  {
    title: "Active Donors",
    value: "2,847",
    change: "+156",
    changeType: "positive" as const,
    description: "this month",
    icon: Heart,
  },
  {
    title: "Avg. Donation",
    value: "$1,475",
    change: "+8.5%",
    changeType: "positive" as const,
    description: "per donor",
    icon: TrendingUp,
  },
  {
    title: "Recurring",
    value: "892",
    change: "+42",
    changeType: "positive" as const,
    description: "monthly givers",
    icon: Gift,
  },
]

const donors = [
  {
    id: "1",
    name: "Global Health Foundation",
    type: "Corporate",
    logo: "GHF",
    totalDonated: "$850,000",
    lastDonation: "2 days ago",
    tier: "platinum",
    recurring: true,
    impact: "42,500 lives",
  },
  {
    id: "2",
    name: "Tech for Good Initiative",
    type: "Corporate",
    logo: "TFG",
    totalDonated: "$520,000",
    lastDonation: "1 week ago",
    tier: "platinum",
    recurring: true,
    impact: "26,000 lives",
  },
  {
    id: "3",
    name: "Sarah Mitchell",
    type: "Individual",
    logo: "SM",
    totalDonated: "$125,000",
    lastDonation: "3 days ago",
    tier: "gold",
    recurring: true,
    impact: "6,250 lives",
  },
  {
    id: "4",
    name: "Community First Bank",
    type: "Corporate",
    logo: "CFB",
    totalDonated: "$380,000",
    lastDonation: "5 days ago",
    tier: "gold",
    recurring: false,
    impact: "19,000 lives",
  },
  {
    id: "5",
    name: "James Thompson",
    type: "Individual",
    logo: "JT",
    totalDonated: "$45,000",
    lastDonation: "1 day ago",
    tier: "silver",
    recurring: true,
    impact: "2,250 lives",
  },
]

const donationData = [
  { month: "Jan", amount: 320000, donors: 245 },
  { month: "Feb", amount: 380000, donors: 289 },
  { month: "Mar", amount: 420000, donors: 312 },
  { month: "Apr", amount: 510000, donors: 356 },
  { month: "May", amount: 580000, donors: 398 },
  { month: "Jun", amount: 650000, donors: 445 },
]

const categoryData = [
  { category: "Healthcare", amount: 1250000 },
  { category: "Education", amount: 980000 },
  { category: "Food Aid", amount: 850000 },
  { category: "Shelter", amount: 720000 },
  { category: "Emergency", amount: 400000 },
]

const tierConfig = {
  platinum: { icon: Crown, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/30" },
  gold: { icon: Medal, color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
  silver: { icon: Award, color: "text-slate-400", bg: "bg-slate-400/10", border: "border-slate-400/30" },
}

const campaigns = [
  { name: "Clean Water Initiative", goal: 500000, raised: 425000, daysLeft: 12 },
  { name: "School Supplies Drive", goal: 150000, raised: 142500, daysLeft: 5 },
  { name: "Emergency Medical Fund", goal: 250000, raised: 187500, daysLeft: 18 },
]

export default function DonorDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredDonors = donors.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <DashboardLayout title="Donor Panel" subtitle="Track donations and donor engagement">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Donation Trends */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Donation Trends</h3>
              <p className="text-sm text-muted-foreground">Monthly donation volume</p>
            </div>
            <Button variant="outline" size="sm" className="border-border/50">
              <Calendar className="h-4 w-4 mr-2" />
              6 Months
            </Button>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={donationData}>
                <defs>
                  <linearGradient id="donationGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dab03e" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#dab03e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(25, 28, 38, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Donations"]}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#dab03e"
                  strokeWidth={2}
                  fill="url(#donationGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Campaigns */}
        <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Active Campaigns</h3>
            <Button variant="link" size="sm" className="text-primary p-0 h-auto">
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="space-y-4">
            {campaigns.map((campaign, index) => {
              const progress = (campaign.raised / campaign.goal) * 100
              return (
                <div
                  key={campaign.name}
                  className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-foreground">{campaign.name}</p>
                    <Badge variant="outline" className="text-[10px] border-border/50">
                      {campaign.daysLeft}d left
                    </Badge>
                  </div>
                  <Progress value={progress} className="h-2 bg-secondary/50 mb-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>${(campaign.raised / 1000).toFixed(0)}k raised</span>
                    <span className="text-primary">{progress.toFixed(0)}%</span>
                  </div>
                </div>
              )
            })}
          </div>
          <Button className="w-full mt-4 bg-primary hover:bg-primary/90 glow-primary">
            <Plus className="h-4 w-4 mr-2" />
            Create Campaign
          </Button>
        </div>
      </div>

      {/* Donation by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.15s" }}>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">By Category</h3>
            <p className="text-sm text-muted-foreground">Donation distribution</p>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 10 }} tickFormatter={(v) => `$${v / 1000}k`} />
                <YAxis type="category" dataKey="category" axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 10 }} width={70} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(25, 28, 38, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                />
                <Bar dataKey="amount" fill="#3eb2a5" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Donors */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Top Donors</h3>
              <p className="text-sm text-muted-foreground">Highest contributors</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search donors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground w-40"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {filteredDonors.map((donor, index) => {
              const tier = tierConfig[donor.tier as keyof typeof tierConfig]
              const TierIcon = tier.icon
              return (
                <div
                  key={donor.id}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 hover:scale-[1.01] cursor-pointer animate-slide-up",
                    tier.bg,
                    tier.border
                  )}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12 border-2" style={{ borderColor: `rgb(var(--${donor.tier === "platinum" ? "purple" : donor.tier === "gold" ? "primary" : "slate"}-400) / 0.5)` }}>
                      <AvatarFallback className={cn("font-bold", tier.bg, tier.color)}>
                        {donor.logo}
                      </AvatarFallback>
                    </Avatar>
                    <div className={cn("absolute -top-1 -right-1 p-1 rounded-full", tier.bg)}>
                      <TierIcon className={cn("h-3 w-3", tier.color)} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground truncate">{donor.name}</p>
                      {donor.recurring && (
                        <Badge variant="outline" className="text-[10px] border-accent/30 text-accent">
                          Monthly
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {donor.type} · Last donation {donor.lastDonation}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">{donor.totalDonated}</p>
                    <p className="text-xs text-accent flex items-center justify-end gap-1">
                      <Heart className="h-3 w-3" />
                      {donor.impact}
                    </p>
                  </div>

                  <Button variant="ghost" size="icon" className="shrink-0">
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
