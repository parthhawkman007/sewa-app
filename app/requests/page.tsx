"use client"

import { useState } from "react"
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Plus,
  Search,
  Filter,
  ChevronRight,
  MapPin,
  Package,
  Calendar,
  Send,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatCard } from "@/components/dashboard/stat-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "Total Requests",
    value: "1,247",
    change: "+89",
    changeType: "positive" as const,
    description: "this month",
    icon: FileText,
  },
  {
    title: "Pending Review",
    value: "156",
    change: "awaiting",
    changeType: "neutral" as const,
    description: "approval",
    icon: Clock,
  },
  {
    title: "Approved",
    value: "1,024",
    change: "82%",
    changeType: "positive" as const,
    description: "approval rate",
    icon: CheckCircle2,
  },
  {
    title: "Urgent",
    value: "23",
    change: "critical",
    changeType: "negative" as const,
    description: "needs attention",
    icon: AlertCircle,
  },
]

const requests = [
  {
    id: "REQ-2024-001",
    title: "Medical Supplies for Nairobi Hub",
    organization: "Global Health Initiative",
    category: "Medical",
    priority: "urgent",
    status: "pending",
    amount: "$45,000",
    date: "2 hours ago",
    location: "Nairobi, Kenya",
  },
  {
    id: "REQ-2024-002",
    title: "Water Purification Equipment",
    organization: "Water for All Foundation",
    category: "Water",
    priority: "high",
    status: "approved",
    amount: "$28,000",
    date: "5 hours ago",
    location: "Mumbai, India",
  },
  {
    id: "REQ-2024-003",
    title: "School Supplies - Q2 Distribution",
    organization: "Education First Network",
    category: "Education",
    priority: "medium",
    status: "in-review",
    amount: "$15,500",
    date: "1 day ago",
    location: "Lima, Peru",
  },
  {
    id: "REQ-2024-004",
    title: "Emergency Shelter Materials",
    organization: "Shelter & Relief Corps",
    category: "Shelter",
    priority: "urgent",
    status: "approved",
    amount: "$82,000",
    date: "1 day ago",
    location: "Dhaka, Bangladesh",
  },
  {
    id: "REQ-2024-005",
    title: "Food Aid Package - Monthly",
    organization: "Food Security Alliance",
    category: "Food",
    priority: "high",
    status: "pending",
    amount: "$35,000",
    date: "2 days ago",
    location: "Lagos, Nigeria",
  },
  {
    id: "REQ-2024-006",
    title: "Transportation Vehicles",
    organization: "Global Health Initiative",
    category: "Logistics",
    priority: "medium",
    status: "rejected",
    amount: "$120,000",
    date: "3 days ago",
    location: "Cairo, Egypt",
  },
]

const statusConfig = {
  pending: { icon: Clock, color: "text-primary", bg: "bg-primary/10", label: "Pending" },
  approved: { icon: CheckCircle2, color: "text-accent", bg: "bg-accent/10", label: "Approved" },
  "in-review": { icon: AlertCircle, color: "text-blue-400", bg: "bg-blue-400/10", label: "In Review" },
  rejected: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", label: "Rejected" },
}

const priorityConfig = {
  urgent: { color: "bg-destructive/20 text-destructive border-destructive/30" },
  high: { color: "bg-primary/20 text-primary border-primary/30" },
  medium: { color: "bg-blue-400/20 text-blue-400 border-blue-400/30" },
  low: { color: "bg-muted text-muted-foreground border-border" },
}

const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { icon: Clock, color: "text-muted-foreground", bg: "bg-secondary/50", label: "Unknown" }
const getPriorityConfig = (priority: string) => priorityConfig[priority as keyof typeof priorityConfig] || { color: "bg-secondary/20 text-muted-foreground border-border" }

export default function ResourceRequests() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showForm, setShowForm] = useState(false)

  const filteredRequests = requests.filter((req) => {
    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.organization.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || req.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout title="Resource Requests" subtitle="Manage and track resource allocation requests">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request List */}
        <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-slide-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground">All Requests</h3>
              <p className="text-sm text-muted-foreground">
                {filteredRequests.length} requests found
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search requests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground w-40"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground outline-none"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="in-review">In Review</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {filteredRequests.map((req, index) => {
              const status = getStatusConfig(req.status)
              const priority = getPriorityConfig(req.priority)
              const StatusIcon = status.icon

              return (
                <div
                  key={req.id}
                  className="p-4 rounded-xl bg-secondary/20 border border-border/30 hover:border-primary/30 hover:bg-secondary/30 transition-all duration-300 cursor-pointer group animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground font-mono">{req.id}</span>
                        <Badge variant="outline" className={cn("text-[10px]", priority.color)}>
                          {req.priority}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-foreground group-hover:text-primary transition-colors truncate">
                        {req.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{req.organization}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Package className="h-3 w-3" />
                          {req.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {req.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {req.date}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">{req.amount}</p>
                      <div className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs mt-1", status.bg)}>
                        <StatusIcon className={cn("h-3 w-3", status.color)} />
                        <span className={status.color}>{status.label}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* New Request Form */}
        <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">New Request</h3>
            <Badge variant="outline" className="border-primary/30 text-primary">
              Quick Form
            </Badge>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Request Title
              </label>
              <input
                type="text"
                placeholder="e.g., Medical Supplies for Nairobi"
                className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Category
              </label>
              <select className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground outline-none focus:border-primary/50 transition-colors">
                <option value="">Select category...</option>
                <option value="medical">Medical Supplies</option>
                <option value="food">Food & Nutrition</option>
                <option value="water">Water & Sanitation</option>
                <option value="shelter">Shelter Materials</option>
                <option value="education">Education</option>
                <option value="logistics">Logistics</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Priority Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {["low", "medium", "high", "urgent"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={cn(
                      "px-3 py-2 rounded-lg border text-xs font-medium capitalize transition-all",
                      "bg-secondary/30 border-border/50 hover:border-primary/30"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Estimated Amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <input
                  type="number"
                  placeholder="0.00"
                  className="w-full pl-7 pr-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="e.g., Nairobi, Kenya"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                placeholder="Provide details about the resource request..."
                className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors resize-none"
              />
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90 glow-primary">
              <Send className="h-4 w-4 mr-2" />
              Submit Request
            </Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
