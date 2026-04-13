"use client"

import { useState } from "react"
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  MapPin,
  User,
  Phone,
  Calendar,
  ChevronRight,
  Package,
  Users,
  Filter,
  Search,
  Eye,
  Check,
  X,
  MessageSquare,
  Camera,
  FileText,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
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
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { OperationsHeader } from "@/components/operations/operations-header"

const mockIncomingRequests = [
  {
    id: "1",
    title: "Food supplies for family",
    type: "food",
    requester: "John Smith",
    phone: "+1 555-0123",
    location: "123 Main St, Downtown",
    description: "Family of 5 needs food supplies for a week. Have elderly member who needs special dietary requirements.",
    images: ["/placeholder.svg", "/placeholder.svg"],
    priority: "high",
    createdAt: new Date("2024-03-14T10:30:00"),
    distance: "1.2 km",
    status: "pending",
  },
  {
    id: "2",
    title: "Medical supplies needed",
    type: "medical",
    requester: "Sarah Johnson",
    phone: "+1 555-0456",
    location: "456 Oak Ave, Suburb",
    description: "Need blood pressure medication and basic first aid supplies.",
    images: [],
    priority: "medium",
    createdAt: new Date("2024-03-14T09:15:00"),
    distance: "2.5 km",
    status: "pending",
  },
  {
    id: "3",
    title: "Emergency shelter needed",
    type: "shelter",
    requester: "Mike Brown",
    phone: "+1 555-0789",
    location: "789 Pine Rd, East Side",
    description: "Lost home due to fire. Need immediate temporary shelter for 3 people.",
    images: ["/placeholder.svg"],
    priority: "critical",
    createdAt: new Date("2024-03-14T08:00:00"),
    distance: "0.8 km",
    status: "in_progress",
    assignedVolunteer: "Alex Wilson",
    progress: 30,
  },
  {
    id: "4",
    title: "Clothing and essentials",
    type: "supplies",
    requester: "Emma Davis",
    phone: "+1 555-0321",
    location: "321 Elm St, West End",
    description: "Family of 3 needs clothing and basic household supplies after evacuation.",
    images: ["/placeholder.svg"],
    priority: "medium",
    createdAt: new Date("2024-03-13T16:45:00"),
    distance: "3.1 km",
    status: "approved",
    assignedVolunteer: "Chris Lee",
  },
  {
    id: "5",
    title: "Educational supplies",
    type: "education",
    requester: "Lisa Wang",
    phone: "+1 555-0654",
    location: "654 Birch Ln, North District",
    description: "School supplies and books needed for children in low-income household.",
    images: [],
    priority: "low",
    createdAt: new Date("2024-03-13T14:20:00"),
    distance: "4.5 km",
    status: "pending",
  },
]

const priorityConfig = {
  critical: { label: "Critical", color: "text-destructive", bg: "bg-destructive/10" },
  high: { label: "High", color: "text-primary", bg: "bg-primary/10" },
  medium: { label: "Medium", color: "text-blue-400", bg: "bg-blue-400/10" },
  low: { label: "Low", color: "text-muted-foreground", bg: "bg-secondary/50" },
}

const statusConfig = {
  pending: { label: "Pending", color: "text-primary", bg: "bg-primary/10", icon: Clock },
  approved: { label: "Approved", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  in_progress: { label: "In Progress", color: "text-blue-400", bg: "bg-blue-400/10", icon: Package },
  completed: { label: "Completed", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "text-destructive", bg: "bg-destructive/10", icon: X },
}

// Safe config getters with fallbacks
const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50", icon: Clock }
const getPriorityConfig = (priority: string) => priorityConfig[priority as keyof typeof priorityConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50" }

export default function OperationsRequests() {
  const { user, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [selectedRequest, setSelectedRequest] = useState<typeof mockIncomingRequests[0] | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false)
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false)
  const [rejectReason, setRejectReason] = useState("")

  const filteredRequests = mockIncomingRequests.filter((request) => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.requester.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    const matchesPriority = priorityFilter === "all" || request.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const openRequestDetail = (request: typeof mockIncomingRequests[0]) => {
    setSelectedRequest(request)
    setIsDetailModalOpen(true)
  }

  const handleAcceptRequest = () => {
    // Handle accept logic here
    setIsAcceptModalOpen(false)
    setIsDetailModalOpen(false)
  }

  const handleRejectRequest = () => {
    // Handle reject logic here
    setIsRejectModalOpen(false)
    setIsDetailModalOpen(false)
    setRejectReason("")
  }

  const stats = [
    { label: "Total Requests", value: mockIncomingRequests.length.toString(), icon: FileText, color: "text-foreground" },
    { label: "Pending", value: mockIncomingRequests.filter(r => r.status === "pending").length.toString(), icon: Clock, color: "text-primary" },
    { label: "In Progress", value: mockIncomingRequests.filter(r => r.status === "in_progress").length.toString(), icon: Package, color: "text-blue-400" },
    { label: "Completed", value: mockIncomingRequests.filter(r => r.status === "completed").length.toString(), icon: CheckCircle2, color: "text-accent" },
  ]

  return (
    <RouteGuard allowedRoles={["ngo", "admin"]}>
      <div className="min-h-screen bg-background">
        <OperationsHeader user={user} onLogout={logout} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Page header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Resource Requests
            </h1>
            <p className="text-muted-foreground">
              Manage and respond to incoming resource requests from the community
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
                <SelectTrigger className="w-full sm:w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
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
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Requests list */}
          {filteredRequests.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No requests found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "all" || priorityFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "No requests available at the moment"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map((request, index) => {
                const priority = getPriorityConfig(request.priority)
                const status = getStatusConfig(request.status)
                const StatusIcon = status.icon

                return (
                  <div
                    key={request.id}
                    className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all cursor-pointer group animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => openRequestDetail(request)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={cn("p-3 rounded-xl", priority.bg)}>
                          <Package className={cn("h-6 w-6", priority.color)} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                            {request.title}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{request.requester}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span>{request.distance}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>{request.createdAt.toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={cn("text-xs", priority.bg, priority.color)}>
                          {priority.label}
                        </Badge>
                        <Badge className={cn("text-xs", status.bg, status.color)}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {status.label}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {request.description}
                    </p>

                    {request.assignedVolunteer && (
                      <div className="flex items-center gap-2 mb-4">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Assigned to: {request.assignedVolunteer}
                        </span>
                      </div>
                    )}

                    {request.status === "in_progress" && request.progress !== undefined && (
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
                          <Phone className="h-4 w-4" />
                          <span>{request.phone}</span>
                        </div>
                        {request.images.length > 0 && (
                          <div className="flex items-center gap-1">
                            <Camera className="h-4 w-4" />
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
                Request details and management options
              </DialogDescription>
            </DialogHeader>

            {selectedRequest && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Badge className={cn(getPriorityConfig(selectedRequest.priority).bg,
                                   getPriorityConfig(selectedRequest.priority).color)}>
                    {getPriorityConfig(selectedRequest.priority).label}
                  </Badge>
                  <Badge className={cn(getStatusConfig(selectedRequest.status).bg,
                                   getStatusConfig(selectedRequest.status).color)}>
                    {getStatusConfig(selectedRequest.status).label}
                  </Badge>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedRequest.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Requester Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedRequest.requester}</span>
                      </div>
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
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Distance: {selectedRequest.distance}</span>
                      </div>
                      {selectedRequest.assignedVolunteer && (
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">Volunteer: {selectedRequest.assignedVolunteer}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {selectedRequest.status === "in_progress" && selectedRequest.progress !== undefined && (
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
                          <Camera className="h-8 w-8 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  {selectedRequest.status === "pending" && (
                    <>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setIsRejectModalOpen(true)}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={() => setIsAcceptModalOpen(true)}
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Accept Request
                      </Button>
                    </>
                  )}
                  {selectedRequest.status === "in_progress" && (
                    <Button className="w-full">
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Mark Complete
                    </Button>
                  )}
                  <Button variant="outline" className="flex-1">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Accept request modal */}
        <Dialog open={isAcceptModalOpen} onOpenChange={setIsAcceptModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Accept Request</DialogTitle>
              <DialogDescription>
                Assign a volunteer and confirm acceptance of this request.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Assign Volunteer</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a volunteer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alex">Alex Wilson</SelectItem>
                    <SelectItem value="emma">Emma Davis</SelectItem>
                    <SelectItem value="chris">Chris Lee</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setIsAcceptModalOpen(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleAcceptRequest}>
                  Accept Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Reject request modal */}
        <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Request</DialogTitle>
              <DialogDescription>
                Provide a reason for rejecting this request.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Reason for rejection</label>
                <Textarea
                  placeholder="Explain why this request cannot be fulfilled..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setIsRejectModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="destructive" className="flex-1" onClick={handleRejectRequest}>
                  Reject Request
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </RouteGuard>
  )
}