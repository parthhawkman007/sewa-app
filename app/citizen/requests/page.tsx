"use client"

import { useState } from "react"
import {
  Clock,
  CheckCircle2,
  Package,
  X,
  Eye,
  Filter,
  Search,
  Calendar,
  MapPin,
  Building2,
  Phone,
  MessageSquare,
  ChevronRight,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { CitizenHeader } from "@/components/citizen/citizen-header"

const mockRequests = [
  {
    id: "1",
    type: "food",
    title: "Food supplies for family",
    description: "Family of 5 needs food supplies for a week. Have elderly member who needs special dietary requirements.",
    status: "approved",
    createdAt: new Date("2024-03-10"),
    ngo: "Helping Hands Foundation",
    progress: 75,
    location: "123 Main St, Downtown",
    phone: "+1 555-0123",
    priority: "high",
    images: ["/placeholder.svg", "/placeholder.svg"],
  },
  {
    id: "2",
    type: "medical",
    title: "Medicine for elderly",
    description: "Need blood pressure medication and basic first aid supplies urgently.",
    status: "in_progress",
    createdAt: new Date("2024-03-12"),
    ngo: "HealthFirst NGO",
    progress: 40,
    location: "456 Oak Ave, Suburb",
    phone: "+1 555-0456",
    priority: "medium",
    images: [],
  },
  {
    id: "3",
    type: "shelter",
    title: "Temporary shelter request",
    description: "Looking for temporary accommodation after losing home due to fire.",
    status: "pending",
    createdAt: new Date("2024-03-14"),
    ngo: null,
    progress: 0,
    location: "789 Pine Rd, East Side",
    phone: "+1 555-0789",
    priority: "critical",
    images: ["/placeholder.svg"],
  },
  {
    id: "4",
    type: "supplies",
    title: "Clothing and essentials",
    description: "Need clothing and basic household supplies for family of 3.",
    status: "completed",
    createdAt: new Date("2024-03-08"),
    ngo: "Community Aid Center",
    progress: 100,
    location: "321 Elm St, West End",
    phone: "+1 555-0321",
    priority: "medium",
    images: ["/placeholder.svg"],
  },
  {
    id: "5",
    type: "food",
    title: "Weekly grocery assistance",
    description: "Regular food assistance needed for single parent household.",
    status: "rejected",
    createdAt: new Date("2024-03-05"),
    ngo: null,
    progress: 0,
    location: "654 Birch Ln, North District",
    phone: "+1 555-0654",
    priority: "low",
    images: [],
  },
]

const statusConfig = {
  pending: { label: "Pending", color: "text-primary", bg: "bg-primary/10", icon: Clock },
  approved: { label: "Approved", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  in_progress: { label: "In Progress", color: "text-blue-400", bg: "bg-blue-400/10", icon: Package },
  completed: { label: "Completed", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "text-destructive", bg: "bg-destructive/10", icon: X },
}

const priorityConfig = {
  critical: { label: "Critical", color: "text-destructive", bg: "bg-destructive/10" },
  high: { label: "High", color: "text-primary", bg: "bg-primary/10" },
  medium: { label: "Medium", color: "text-blue-400", bg: "bg-blue-400/10" },
  low: { label: "Low", color: "text-muted-foreground", bg: "bg-secondary/50" },
}

// Safe config getters with fallbacks
const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50", icon: Clock }
const getPriorityConfig = (priority: string) => priorityConfig[priority as keyof typeof priorityConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50" }

export default function CitizenRequests() {
  const { user, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedRequest, setSelectedRequest] = useState<typeof mockRequests[0] | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  const filteredRequests = mockRequests.filter((request) => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const openRequestDetail = (request: typeof mockRequests[0]) => {
    setSelectedRequest(request)
    setIsDetailModalOpen(true)
  }

  const stats = [
    { label: "Total Requests", value: mockRequests.length.toString(), icon: Package, color: "text-foreground" },
    { label: "Approved", value: mockRequests.filter(r => r.status === "approved").length.toString(), icon: CheckCircle2, color: "text-accent" },
    { label: "In Progress", value: mockRequests.filter(r => r.status === "in_progress").length.toString(), icon: Package, color: "text-blue-400" },
    { label: "Pending", value: mockRequests.filter(r => r.status === "pending").length.toString(), icon: Clock, color: "text-primary" },
  ]

  return (
    <RouteGuard allowedRoles={["citizen", "admin"]}>
      <div className="min-h-screen bg-background">
        <CitizenHeader user={user} onLogout={logout} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Page header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              My Requests
            </h1>
            <p className="text-muted-foreground">
              Track and manage all your submitted resource requests
            </p>
          </div>

          {/* Stats overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="glass-card rounded-xl p-4 animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary/50">
                      <Icon className={cn("h-5 w-5", stat.color)} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Filters and search */}
          <div className="glass-card rounded-xl p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Requests list */}
          {filteredRequests.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No requests found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "You haven't submitted any requests yet"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredRequests.map((request, index) => {
                const status = getStatusConfig(request.status)
                const priority = getPriorityConfig(request.priority)
                const StatusIcon = status.icon

                return (
                  <div
                    key={request.id}
                    className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all cursor-pointer group animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => openRequestDetail(request)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={cn("p-2 rounded-lg", priority.bg)}>
                          <Package className={cn("h-5 w-5", priority.color)} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {request.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {request.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={cn("text-xs", status.bg, status.color)}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {status.label}
                        </Badge>
                        <Badge className={cn("text-xs", priority.bg, priority.color)}>
                          {priority.label}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {request.description}
                    </p>

                    {request.ngo && (
                      <div className="flex items-center gap-2 mb-4">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Assigned to: {request.ngo}
                        </span>
                      </div>
                    )}

                    {request.status === "in_progress" && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="text-foreground font-medium">{request.progress}%</span>
                        </div>
                        <Progress value={request.progress} className="h-2" />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{request.location}</span>
                        </div>
                        {request.images.length > 0 && (
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{request.images.length} photos</span>
                          </div>
                        )}
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </main>

        {/* Request detail modal */}
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Package className="h-5 w-5" />
                {selectedRequest?.title}
              </DialogTitle>
              <DialogDescription>
                Request details and current status
              </DialogDescription>
            </DialogHeader>

            {selectedRequest && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Badge className={cn(getStatusConfig(selectedRequest.status).bg,
                                   getStatusConfig(selectedRequest.status).color)}>
                    {getStatusConfig(selectedRequest.status).label}
                  </Badge>
                  <Badge className={cn(getPriorityConfig(selectedRequest.priority).bg,
                                   getPriorityConfig(selectedRequest.priority).color)}>
                    {getPriorityConfig(selectedRequest.priority).label}
                  </Badge>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedRequest.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Contact Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedRequest.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedRequest.location}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Request Details</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          Submitted: {selectedRequest.createdAt.toLocaleDateString()}
                        </span>
                      </div>
                      {selectedRequest.ngo && (
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">NGO: {selectedRequest.ngo}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {selectedRequest.status === "in_progress" && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Progress</h4>
                    <div className="space-y-2">
                      <Progress value={selectedRequest.progress} className="h-3" />
                      <p className="text-sm text-muted-foreground">
                        {selectedRequest.progress}% complete
                      </p>
                    </div>
                  </div>
                )}

                {selectedRequest.images.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Photos</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {selectedRequest.images.map((image, index) => (
                        <div key={index} className="aspect-square rounded-lg bg-secondary/50 flex items-center justify-center">
                          <Eye className="h-8 w-8 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact NGO
                  </Button>
                  <Button className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    View Updates
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </RouteGuard>
  )
}