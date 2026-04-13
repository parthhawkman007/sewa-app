"use client"

import { useState } from "react"
import {
  Users,
  UserCheck,
  Clock,
  Award,
  MapPin,
  Calendar,
  ChevronRight,
  Plus,
  Search,
  Filter,
  Star,
  Activity,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts"

const stats = [
  {
    title: "Total Volunteers",
    value: "12,847",
    change: "+523",
    changeType: "positive" as const,
    description: "this month",
    icon: Users,
  },
  {
    title: "Active Now",
    value: "1,248",
    change: "online",
    changeType: "positive" as const,
    description: "currently deployed",
    icon: UserCheck,
  },
  {
    title: "Hours This Week",
    value: "45,230",
    change: "+12%",
    changeType: "positive" as const,
    description: "vs last week",
    icon: Clock,
  },
  {
    title: "Top Performers",
    value: "342",
    change: "Gold tier",
    changeType: "positive" as const,
    description: "achievements",
    icon: Award,
  },
]

const volunteers = [
  {
    id: "1",
    name: "Sarah Chen",
    initials: "SC",
    role: "Medical Coordinator",
    location: "Nairobi, Kenya",
    hours: 248,
    projects: 12,
    rating: 4.9,
    status: "active",
    skills: ["Medical", "Logistics"],
  },
  {
    id: "2",
    name: "James Mwangi",
    initials: "JM",
    role: "Distribution Lead",
    location: "Mombasa, Kenya",
    hours: 192,
    projects: 8,
    rating: 4.8,
    status: "active",
    skills: ["Logistics", "Management"],
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    initials: "ER",
    role: "Community Liaison",
    location: "Lima, Peru",
    hours: 215,
    projects: 15,
    rating: 4.7,
    status: "on-break",
    skills: ["Communication", "Education"],
  },
  {
    id: "4",
    name: "Ahmed Hassan",
    initials: "AH",
    role: "Field Officer",
    location: "Cairo, Egypt",
    hours: 180,
    projects: 10,
    rating: 4.9,
    status: "active",
    skills: ["Field Ops", "Assessment"],
  },
  {
    id: "5",
    name: "Priya Sharma",
    initials: "PS",
    role: "Shelter Specialist",
    location: "Mumbai, India",
    hours: 165,
    projects: 7,
    rating: 4.6,
    status: "active",
    skills: ["Construction", "Planning"],
  },
]

const activityData = [
  { time: "6AM", volunteers: 245, tasks: 180 },
  { time: "9AM", volunteers: 890, tasks: 720 },
  { time: "12PM", volunteers: 1120, tasks: 950 },
  { time: "3PM", volunteers: 1248, tasks: 1080 },
  { time: "6PM", volunteers: 980, tasks: 820 },
  { time: "9PM", volunteers: 450, tasks: 380 },
]

const growthData = [
  { month: "Jan", volunteers: 8500 },
  { month: "Feb", volunteers: 9200 },
  { month: "Mar", volunteers: 9800 },
  { month: "Apr", volunteers: 10500 },
  { month: "May", volunteers: 11400 },
  { month: "Jun", volunteers: 12847 },
]

const statusConfig = {
  active: { label: "Active", color: "bg-accent text-accent-foreground" },
  "on-break": { label: "On Break", color: "bg-primary/20 text-primary" },
  offline: { label: "Offline", color: "bg-muted text-muted-foreground" },
}

const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { label: "Unknown", color: "bg-secondary/50 text-muted-foreground" }

export default function VolunteerDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredVolunteers = volunteers.filter((v) => {
    const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || v.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout title="Volunteer Dashboard" subtitle="Manage volunteer network">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Real-time Activity */}
        <div className="glass-card rounded-xl p-6 animate-slide-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-foreground">Live Activity</h3>
                <span className="flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Volunteers online today</p>
            </div>
            <Badge variant="outline" className="border-accent/30 text-accent">
              <Activity className="h-3 w-3 mr-1" />
              Real-time
            </Badge>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="volunteerGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3eb2a5" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3eb2a5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(25, 28, 38, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="volunteers"
                  stroke="#3eb2a5"
                  strokeWidth={2}
                  fill="url(#volunteerGrad)"
                  name="Volunteers"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Growth Chart */}
        <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Volunteer Growth</h3>
              <p className="text-sm text-muted-foreground">Total registrations over time</p>
            </div>
            <Button variant="outline" size="sm" className="border-border/50">
              <Calendar className="h-4 w-4 mr-2" />
              6 Months
            </Button>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#808080", fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(25, 28, 38, 0.95)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  formatter={(value: number) => [value.toLocaleString(), "Volunteers"]}
                />
                <Line
                  type="monotone"
                  dataKey="volunteers"
                  stroke="#dab03e"
                  strokeWidth={3}
                  dot={{ fill: "#dab03e", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: "#dab03e", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Volunteer Directory */}
      <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Volunteer Directory</h3>
            <p className="text-sm text-muted-foreground">
              {filteredVolunteers.length} volunteers matching criteria
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search volunteers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground w-48"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="on-break">On Break</option>
              <option value="offline">Offline</option>
            </select>
            <Button className="bg-primary hover:bg-primary/90 glow-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Volunteer
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredVolunteers.map((volunteer, index) => {
            const status = getStatusConfig(volunteer.status)
            return (
              <div
                key={volunteer.id}
                className="p-4 rounded-xl bg-secondary/20 border border-border/30 hover:border-primary/30 hover:bg-secondary/30 transition-all duration-300 cursor-pointer group animate-slide-up card-elevated"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 border-2 border-primary/20 group-hover:border-primary/40 transition-colors">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {volunteer.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {volunteer.name}
                      </p>
                      <p className="text-xs text-muted-foreground">{volunteer.role}</p>
                    </div>
                  </div>
                  <Badge className={cn("text-[10px]", status.color)}>
                    {status.label}
                  </Badge>
                </div>

                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <MapPin className="h-3 w-3" />
                  {volunteer.location}
                </div>

                <div className="flex items-center justify-between py-3 border-t border-border/30">
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{volunteer.hours}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Hours</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{volunteer.projects}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">Projects</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-primary flex items-center justify-center gap-1">
                      <Star className="h-3 w-3 fill-primary" />
                      {volunteer.rating}
                    </p>
                    <p className="text-[10px] text-muted-foreground uppercase">Rating</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-3">
                  {volunteer.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="text-[10px] border-border/50">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
