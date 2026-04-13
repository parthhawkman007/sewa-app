"use client"

import { useState } from "react"
import {
  BarChart3,
  TrendingUp,
  Users,
  Package,
  CheckCircle2,
  Clock,
  Calendar,
  Download,
  RefreshCw,
  Filter,
  Eye,
  Activity,
  Target,
  Zap,
  AlertTriangle,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { OperationsHeader } from "@/components/operations/operations-header"

const mockAnalytics = {
  overview: {
    totalRequests: 1247,
    completedRequests: 892,
    activeVolunteers: 45,
    avgResponseTime: "2.3 hours",
    satisfactionRate: 4.7,
    resourceUtilization: 78,
  },
  trends: {
    requestsThisMonth: 387,
    requestsLastMonth: 342,
    growthRate: 13.2,
    volunteerHours: 1247,
    avgCompletionTime: "4.2 days",
  },
  performance: {
    topCategories: [
      { name: "Food", count: 423, percentage: 34 },
      { name: "Medical", count: 298, percentage: 24 },
      { name: "Shelter", count: 187, percentage: 15 },
      { name: "Supplies", count: 156, percentage: 13 },
      { name: "Other", count: 183, percentage: 14 },
    ],
    volunteerPerformance: [
      { name: "Alex Wilson", tasks: 47, rating: 4.9, efficiency: 95 },
      { name: "Emma Davis", tasks: 38, rating: 4.8, efficiency: 92 },
      { name: "Chris Lee", tasks: 25, rating: 4.7, efficiency: 88 },
      { name: "Maria Garcia", tasks: 52, rating: 4.9, efficiency: 96 },
    ],
  },
  alerts: [
    { type: "warning", message: "Food supplies running low", priority: "high" },
    { type: "info", message: "New volunteer training completed", priority: "medium" },
    { type: "success", message: "Monthly goal achieved", priority: "low" },
  ],
}

const chartPlaceholders = [
  {
    title: "Requests Over Time",
    description: "Monthly request volume trends",
    type: "line",
    data: "Chart showing request volume over the last 6 months",
  },
  {
    title: "Resource Distribution",
    description: "Breakdown of resources by category",
    type: "pie",
    data: "Pie chart showing resource allocation",
  },
  {
    title: "Volunteer Activity",
    description: "Daily active volunteers and task completion",
    type: "bar",
    data: "Bar chart showing volunteer engagement",
  },
  {
    title: "Response Time Analysis",
    description: "Average response times by request type",
    type: "area",
    data: "Area chart showing response time metrics",
  },
]

export default function OperationsAnalytics() {
  const { user, logout } = useAuth()
  const [timeRange, setTimeRange] = useState<string>("30d")

  const stats = [
    {
      label: "Total Requests",
      value: mockAnalytics.overview.totalRequests.toLocaleString(),
      change: "+12.5%",
      trend: "up",
      icon: Package,
      color: "text-foreground"
    },
    {
      label: "Completion Rate",
      value: `${((mockAnalytics.overview.completedRequests / mockAnalytics.overview.totalRequests) * 100).toFixed(1)}%`,
      change: "+5.2%",
      trend: "up",
      icon: CheckCircle2,
      color: "text-accent"
    },
    {
      label: "Active Volunteers",
      value: mockAnalytics.overview.activeVolunteers.toString(),
      change: "+8.1%",
      trend: "up",
      icon: Users,
      color: "text-primary"
    },
    {
      label: "Avg Response Time",
      value: mockAnalytics.overview.avgResponseTime,
      change: "-15.3%",
      trend: "down",
      icon: Clock,
      color: "text-blue-400"
    },
  ]

  return (
    <RouteGuard allowedRoles={["ngo", "admin"]}>
      <div className="min-h-screen bg-background">
        <OperationsHeader user={user} onLogout={logout} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Page header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  Analytics Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Insights and performance metrics for your operations
                </p>
              </div>
              <div className="flex gap-3">
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">7 Days</SelectItem>
                    <SelectItem value="30d">30 Days</SelectItem>
                    <SelectItem value="90d">90 Days</SelectItem>
                    <SelectItem value="1y">1 Year</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingUp // Using same icon for simplicity

              return (
                <Card
                  key={stat.label}
                  className="glass-card animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                        <div className="flex items-center gap-1 mt-2">
                          <TrendIcon className={cn("h-3 w-3", stat.trend === "up" ? "text-accent" : "text-destructive")} />
                          <span className={cn("text-xs", stat.trend === "up" ? "text-accent" : "text-destructive")}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-secondary/50">
                        <Icon className={cn("h-5 w-5", stat.color)} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Charts section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {chartPlaceholders.map((chart, index) => (
              <Card
                key={chart.title}
                className="glass-card animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    {chart.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{chart.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-secondary/20 rounded-lg flex items-center justify-center border-2 border-dashed border-secondary/50">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">{chart.data}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Chart visualization will be implemented with backend data
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Performance insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Top categories */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Top Request Categories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAnalytics.performance.topCategories.map((category, index) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{category.name}</p>
                        <p className="text-sm text-muted-foreground">{category.count} requests</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{category.percentage}%</p>
                      <Progress value={category.percentage} className="w-16 h-1 mt-1" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Volunteer performance */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockAnalytics.performance.volunteerPerformance.map((volunteer, index) => (
                  <div key={volunteer.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-accent">{volunteer.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{volunteer.name}</p>
                        <p className="text-sm text-muted-foreground">{volunteer.tasks} tasks completed</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-sm font-medium">{volunteer.rating}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={cn(
                                "w-1 h-3 rounded-sm",
                                i < Math.floor(volunteer.rating) ? "bg-accent" : "bg-secondary/50"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{volunteer.efficiency}% efficiency</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Alerts and notifications */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Alerts & Updates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockAnalytics.alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg",
                      alert.type === "warning" && "bg-primary/10 border border-primary/20",
                      alert.type === "info" && "bg-blue-400/10 border border-blue-400/20",
                      alert.type === "success" && "bg-accent/10 border border-accent/20"
                    )}
                  >
                    <div className={cn(
                      "p-1 rounded",
                      alert.type === "warning" && "bg-primary/20",
                      alert.type === "info" && "bg-blue-400/20",
                      alert.type === "success" && "bg-accent/20"
                    )}>
                      {alert.type === "warning" && <AlertTriangle className="h-4 w-4 text-primary" />}
                      {alert.type === "info" && <Activity className="h-4 w-4 text-blue-400" />}
                      {alert.type === "success" && <CheckCircle2 className="h-4 w-4 text-accent" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{alert.message}</p>
                      <p className="text-xs text-muted-foreground capitalize">{alert.priority} priority</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {alert.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Zap className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                    <p className="text-xl font-bold text-foreground">{mockAnalytics.overview.satisfactionRate}/5.0</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-400/10">
                    <Activity className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Resource Utilization</p>
                    <p className="text-xl font-bold text-foreground">{mockAnalytics.overview.resourceUtilization}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Completion Time</p>
                    <p className="text-xl font-bold text-foreground">{mockAnalytics.trends.avgCompletionTime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </RouteGuard>
  )
}