"use client"

import { useState } from "react"
import {
  Shield,
  Users,
  Database,
  Settings,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Server,
  Globe,
  Lock,
  RefreshCw,
  Zap,
  BarChart3,
  Building2,
  UserX,
  UserCheck,
  Eye,
  Trash2,
  Edit,
  Plus,
  Search,
  Filter,
  Download,
  TrendingUp,
  DollarSign,
  Package,
  LogOut,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const stats = [
  {
    title: "System Health",
    value: "99.9%",
    change: "operational",
    changeType: "positive",
    icon: Activity,
    color: "text-accent",
  },
  {
    title: "Active Users",
    value: "3,847",
    change: "+245",
    changeType: "positive",
    icon: Users,
    color: "text-blue-400",
  },
  {
    title: "Total NGOs",
    value: "342",
    change: "+12",
    changeType: "positive",
    icon: Building2,
    color: "text-primary",
  },
  {
    title: "Resources Allocated",
    value: "$4.2M",
    change: "+18%",
    changeType: "positive",
    icon: DollarSign,
    color: "text-accent",
  },
]

const systemServices = [
  { name: "API Gateway", status: "operational", latency: "23ms", uptime: 99.99 },
  { name: "Database Cluster", status: "operational", latency: "12ms", uptime: 99.98 },
  { name: "Authentication", status: "operational", latency: "45ms", uptime: 99.99 },
  { name: "File Storage", status: "degraded", latency: "156ms", uptime: 99.85 },
  { name: "Email Service", status: "operational", latency: "89ms", uptime: 99.95 },
]

const mockNGOs = [
  { id: "1", name: "Helping Hands Foundation", status: "active", volunteers: 124, requests: 847, joined: "Jan 2024" },
  { id: "2", name: "HealthFirst NGO", status: "active", volunteers: 89, requests: 563, joined: "Feb 2024" },
  { id: "3", name: "ShelterNow", status: "pending", volunteers: 0, requests: 0, joined: "Mar 2024" },
  { id: "4", name: "FoodBank Alliance", status: "active", volunteers: 234, requests: 1247, joined: "Dec 2023" },
  { id: "5", name: "MedRelief International", status: "suspended", volunteers: 45, requests: 189, joined: "Jan 2024" },
]

const mockUsers = [
  { id: "1", name: "John Smith", email: "john@example.com", role: "citizen", status: "active", requests: 12 },
  { id: "2", name: "Sarah Johnson", email: "sarah@ngo.org", role: "ngo", status: "active", requests: 0 },
  { id: "3", name: "Mike Brown", email: "mike@example.com", role: "citizen", status: "suspended", requests: 5 },
  { id: "4", name: "Emma Davis", email: "emma@volunteer.org", role: "ngo", status: "active", requests: 0 },
]

const recentActivity = [
  { action: "NGO approved", target: "Helping Hands Foundation", user: "admin", time: "2 min ago", type: "success" },
  { action: "User suspended", target: "mike@example.com", user: "admin", time: "15 min ago", type: "warning" },
  { action: "Resource override", target: "Emergency supplies", user: "admin", time: "1 hr ago", type: "info" },
  { action: "System backup", target: "Database", user: "system", time: "2 hr ago", type: "success" },
]

const statusConfig = {
  operational: { color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  degraded: { color: "text-primary", bg: "bg-primary/10", icon: AlertTriangle },
  down: { color: "text-destructive", bg: "bg-destructive/10", icon: AlertTriangle },
  active: { color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  pending: { color: "text-primary", bg: "bg-primary/10", icon: Clock },
  suspended: { color: "text-destructive", bg: "bg-destructive/10", icon: AlertTriangle },
}

const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { color: "text-muted-foreground", bg: "bg-secondary/50", icon: AlertTriangle }

export default function AdminPanel() {
  const { user, logout } = useAuth()
  const [refreshing, setRefreshing] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 2000)
  }

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "A"

  return (
    <RouteGuard allowedRoles={["admin"]}>
      <div className="min-h-screen bg-background">
        {/* Admin Header */}
        <header className="sticky top-0 z-50 glass border-b border-border/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-destructive/10">
                  <Shield className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <span className="text-lg font-bold text-foreground">Admin Control Panel</span>
                  <Badge className="ml-2 bg-destructive/10 text-destructive text-[10px]">
                    RESTRICTED
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="border-border/50 hidden sm:flex">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                      <Avatar className="h-9 w-9 border border-destructive/30">
                        <AvatarFallback className="bg-destructive/10 text-destructive text-sm">
                          {initials}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="glass-card w-56" align="end">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium text-foreground">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                      <Badge className="mt-1 bg-destructive/10 text-destructive text-[10px]">
                        <Shield className="h-3 w-3 mr-1" />
                        Super Admin
                      </Badge>
                    </div>
                    <DropdownMenuSeparator className="bg-border/30" />
                    <DropdownMenuItem onClick={logout} className="text-destructive">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Security Notice */}
          <div className="mb-6 p-4 rounded-xl bg-destructive/5 border border-destructive/20 animate-slide-up">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-destructive shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Secure Admin Session</p>
                <p className="text-xs text-muted-foreground">
                  All actions are logged. Last login: {new Date().toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.title}
                  className="glass-card rounded-xl p-4 animate-slide-up card-elevated"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2.5 rounded-lg", stat.color.replace("text-", "bg-") + "/10")}>
                      <Icon className={cn("h-5 w-5", stat.color)} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.title}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs">
                    <TrendingUp className="h-3 w-3 text-accent" />
                    <span className="text-accent">{stat.change}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Main tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="glass-card p-1 flex-wrap h-auto gap-1">
              <TabsTrigger value="overview" className="data-[state=active]:bg-primary/20">
                Overview
              </TabsTrigger>
              <TabsTrigger value="ngos" className="data-[state=active]:bg-primary/20">
                Manage NGOs
              </TabsTrigger>
              <TabsTrigger value="users" className="data-[state=active]:bg-primary/20">
                Manage Users
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-primary/20">
                Resource Flow
              </TabsTrigger>
              <TabsTrigger value="system" className="data-[state=active]:bg-primary/20">
                System
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* System Services */}
                <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-slide-up">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-foreground">System Services</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-border/50"
                      onClick={handleRefresh}
                      disabled={refreshing}
                    >
                      <RefreshCw className={cn("h-4 w-4 mr-2", refreshing && "animate-spin")} />
                      Refresh
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {systemServices.map((service, index) => {
                      const status = getStatusConfig(service.status)
                      const StatusIcon = status.icon || CheckCircle2

                      return (
                        <div
                          key={service.name}
                          className="flex items-center gap-4 p-4 rounded-xl bg-secondary/20 border border-border/30 animate-slide-up"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <div className={cn("p-2 rounded-lg", status.bg)}>
                            <Server className={cn("h-5 w-5", status.color)} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-foreground">{service.name}</p>
                              <Badge variant="outline" className={cn("text-[10px]", status.bg, status.color)}>
                                <StatusIcon className="h-2.5 w-2.5 mr-1" />
                                {service.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              Latency: {service.latency}
                            </p>
                          </div>

                          <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-foreground">{service.uptime}%</p>
                            <p className="text-[10px] text-muted-foreground">uptime</p>
                          </div>

                          <div className="w-20 hidden md:block">
                            <Progress value={service.uptime} className="h-2 bg-secondary/50" />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                  <h3 className="text-lg font-semibold text-foreground mb-4">Admin Activity</h3>
                  <div className="space-y-3">
                    {recentActivity.map((activity, index) => (
                      <div
                        key={index}
                        className="p-3 rounded-lg bg-secondary/20 animate-slide-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div className="flex items-start gap-2">
                          <div className={cn(
                            "p-1 rounded-full mt-0.5",
                            activity.type === "success" ? "bg-accent/20" :
                            activity.type === "warning" ? "bg-primary/20" : "bg-blue-400/20"
                          )}>
                            <div className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              activity.type === "success" ? "bg-accent" :
                              activity.type === "warning" ? "bg-primary" : "bg-blue-400"
                            )} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-foreground">{activity.action}</p>
                            <p className="text-xs text-muted-foreground truncate">{activity.target}</p>
                          </div>
                          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                            {activity.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Manage NGOs Tab */}
            <TabsContent value="ngos" className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-foreground">Manage NGOs</h2>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-none">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search NGOs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 bg-secondary/30 border-border/50 w-full sm:w-64"
                    />
                  </div>
                  <Button className="bg-primary text-primary-foreground shrink-0">
                    <Plus className="h-4 w-4 mr-2" />
                    Add NGO
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border/30">
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase">Organization</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase">Status</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">Volunteers</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">Requests</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase hidden sm:table-cell">Joined</th>
                        <th className="text-right py-4 px-4 text-xs font-medium text-muted-foreground uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/20">
                      {mockNGOs.map((ngo) => {
                        const status = getStatusConfig(ngo.status)
                        return (
                          <tr key={ngo.id} className="hover:bg-secondary/30 transition-colors">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                  <Building2 className="h-4 w-4 text-primary" />
                                </div>
                                <span className="font-medium text-foreground">{ngo.name}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge className={cn(status.bg, status.color, "capitalize")}>
                                {ngo.status}
                              </Badge>
                            </td>
                            <td className="py-4 px-4 text-muted-foreground hidden md:table-cell">
                              {ngo.volunteers}
                            </td>
                            <td className="py-4 px-4 text-muted-foreground hidden md:table-cell">
                              {ngo.requests.toLocaleString()}
                            </td>
                            <td className="py-4 px-4 text-muted-foreground text-sm hidden sm:table-cell">
                              {ngo.joined}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                {ngo.status === "pending" && (
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-accent">
                                    <UserCheck className="h-4 w-4" />
                                  </Button>
                                )}
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            {/* Manage Users Tab */}
            <TabsContent value="users" className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-foreground">Manage Users</h2>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-none">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      className="pl-9 bg-secondary/30 border-border/50 w-full sm:w-64"
                    />
                  </div>
                  <Button variant="outline" className="border-border/50 shrink-0">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border/30">
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase">User</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase">Role</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase">Status</th>
                        <th className="text-left py-4 px-4 text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">Requests</th>
                        <th className="text-right py-4 px-4 text-xs font-medium text-muted-foreground uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/20">
                      {mockUsers.map((u) => {
                        const status = getStatusConfig(u.status)
                        return (
                          <tr key={u.id} className="hover:bg-secondary/30 transition-colors">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                    {u.name.split(" ").map(n => n[0]).join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium text-foreground">{u.name}</p>
                                  <p className="text-xs text-muted-foreground">{u.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge variant="outline" className="capitalize border-border/50">
                                {u.role}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <Badge className={cn(status.bg, status.color, "capitalize")}>
                                {u.status}
                              </Badge>
                            </td>
                            <td className="py-4 px-4 text-muted-foreground hidden md:table-cell">
                              {u.requests}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {u.status === "active" ? (
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                                    <UserX className="h-4 w-4" />
                                  </Button>
                                ) : (
                                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-accent">
                                    <UserCheck className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            {/* Resource Flow Tab */}
            <TabsContent value="resources" className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Resource Flow Management</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Donations", value: "$4.2M", change: "+23%", icon: DollarSign },
                  { label: "Resources Distributed", value: "847K", change: "+18%", icon: Package },
                  { label: "Active Campaigns", value: "24", change: "+3", icon: TrendingUp },
                  { label: "Pending Allocations", value: "156", change: "-12", icon: Clock },
                ].map((item, index) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="glass-card rounded-xl p-5 animate-slide-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                      </div>
                      <p className="text-2xl font-bold text-foreground">{item.value}</p>
                      <p className="text-xs text-accent mt-1">{item.change} this month</p>
                    </div>
                  )
                })}
              </div>

              <div className="glass-card rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Override Allocations</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Use this panel to manually override resource allocations when automatic distribution is not optimal.
                </p>
                <Button variant="outline" className="border-primary/50 text-primary">
                  <Zap className="h-4 w-4 mr-2" />
                  Open Override Panel
                </Button>
              </div>
            </TabsContent>

            {/* System Tab */}
            <TabsContent value="system" className="space-y-6">
              <h2 className="text-lg font-semibold text-foreground">System Administration</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: "Backup Database", icon: Database, color: "text-primary" },
                  { label: "Clear Cache", icon: RefreshCw, color: "text-accent" },
                  { label: "Sync CDN", icon: Globe, color: "text-blue-400" },
                  { label: "Run Diagnostics", icon: Zap, color: "text-primary" },
                  { label: "Generate Report", icon: BarChart3, color: "text-accent" },
                  { label: "Security Audit", icon: Lock, color: "text-destructive" },
                ].map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Button
                      key={action.label}
                      variant="outline"
                      className="h-auto py-4 justify-start border-border/50 hover:border-primary/30 animate-slide-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <Icon className={cn("h-5 w-5 mr-3", action.color)} />
                      {action.label}
                    </Button>
                  )
                })}
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </RouteGuard>
  )
}
