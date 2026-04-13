"use client"

import { useState, useEffect } from "react"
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
  TrendingUp,
  FileText,
  Camera,
  X,
  Check,
  Eye,
  MessageSquare,
  Filter,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageUpload } from "@/components/ui/image-upload"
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
import { StatCardSkeleton, RequestCardSkeleton } from "@/components/ui/skeleton-loader"
import { toastActions } from "@/lib/toast-actions"
import { motion } from "framer-motion"
import { StaggerContainer, StaggerItem } from "@/components/ui/motion"
import { StatCardSkeleton, RequestCardSkeleton } from "@/components/ui/skeleton-loader"
import { toastActions } from "@/lib/toast-actions"
import { motion } from "framer-motion"
import { StaggerContainer, StaggerItem } from "@/components/ui/motion"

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
  },
]

const mockActiveAssignments = [
  {
    id: "a1",
    title: "Deliver food supplies",
    requester: "Jane Doe",
    location: "321 Elm St",
    status: "in_progress",
    progress: 60,
    volunteer: "Alex Wilson",
    dueBy: new Date("2024-03-14T16:00:00"),
  },
  {
    id: "a2",
    title: "Medical checkup assistance",
    requester: "Tom Clark",
    location: "654 Birch Ln",
    status: "in_progress",
    progress: 30,
    volunteer: "Emma Davis",
    dueBy: new Date("2024-03-14T18:00:00"),
  },
]

const mockVolunteers = [
  { id: "v1", name: "Alex Wilson", status: "active", tasks: 3, completed: 47 },
  { id: "v2", name: "Emma Davis", status: "active", tasks: 2, completed: 38 },
  { id: "v3", name: "Chris Lee", status: "available", tasks: 0, completed: 25 },
  { id: "v4", name: "Maria Garcia", status: "active", tasks: 1, completed: 52 },
]

const priorityConfig = {
  critical: { label: "Critical", color: "text-destructive", bg: "bg-destructive/10" },
  high: { label: "High", color: "text-primary", bg: "bg-primary/10" },
  medium: { label: "Medium", color: "text-blue-400", bg: "bg-blue-400/10" },
  low: { label: "Low", color: "text-muted-foreground", bg: "bg-secondary/50" },
}

// Safe config getters with fallbacks
const getPriorityConfig = (priority: string) => priorityConfig[priority as keyof typeof priorityConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50" }

export default function OperationsDashboard() {
  const { user, logout } = useAuth()
  const [selectedRequest, setSelectedRequest] = useState<typeof mockIncomingRequests[0] | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false)
  const [completionImages, setCompletionImages] = useState<string[]>([])
  const [completionNotes, setCompletionNotes] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isAccepting, setIsAccepting] = useState(false)
  const [isRejecting, setIsRejecting] = useState(false)

  // Simulate loading data
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const openRequestDetail = (request: typeof mockIncomingRequests[0]) => {
    setSelectedRequest(request)
    setIsDetailModalOpen(true)
  }

  const handleAcceptRequest = async () => {
    setIsAccepting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsAccepting(false)
    setIsDetailModalOpen(false)
    toastActions.requestAccepted()
  }

  const handleRejectRequest = async () => {
    setIsRejecting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRejecting(false)
    setIsDetailModalOpen(false)
    toastActions.requestRejected()
  }

  const handleCompleteTask = async () => {
    // Handle completion logic
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsCompletionModalOpen(false)
    setCompletionImages([])
    setCompletionNotes("")
    toastActions.taskCompleted()
  }

  const stats = [
    { label: "Pending Requests", value: "12", icon: Clock, color: "text-primary" },
    { label: "Active Tasks", value: "5", icon: Package, color: "text-blue-400" },
    { label: "Completed Today", value: "18", icon: CheckCircle2, color: "text-accent" },
    { label: "Volunteers Online", value: "8", icon: Users, color: "text-foreground" },
  ]

  return (
    <RouteGuard allowedRoles={["ngo", "admin"]}>
      <div className="min-h-screen bg-background">
        <OperationsHeader user={user} onLogout={logout} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Welcome section */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
              Operations Dashboard
            </h1>
            <p className="text-muted-foreground">
              {user?.organization || "NGO"} - Manage requests and coordinate volunteers
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <StatCardSkeleton key={index} />
              ))
            ) : (
              <StaggerContainer>
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <StaggerItem key={stat.label}>
                      <motion.div
                        className="glass-card rounded-xl p-4 cursor-pointer"
                        whileHover={{
                          y: -2,
                          scale: 1.02,
                          transition: { duration: 0.2 }
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-3">
                          <motion.div
                            className="p-2 rounded-lg bg-secondary/50"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                          >
                            <Icon className={cn("h-5 w-5", stat.color)} />
                          </motion.div>
                          <div>
                            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                            <p className="text-xs text-muted-foreground">{stat.label}</p>
                          </div>
                        </div>
                      </motion.div>
                    </StaggerItem>
                  )
                })}
              </StaggerContainer>
            )}
          </div>

          {/* Main content */}
          <Tabs defaultValue="requests" className="space-y-6">
            <TabsList className="glass-card p-1">
              <TabsTrigger value="requests" className="data-[state=active]:bg-primary/20">
                Incoming Requests
                <Badge className="ml-2 bg-destructive/20 text-destructive">{mockIncomingRequests.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="active" className="data-[state=active]:bg-primary/20">
                Active Tasks
              </TabsTrigger>
              <TabsTrigger value="volunteers" className="data-[state=active]:bg-primary/20">
                Volunteers
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-primary/20">
                Resources
              </TabsTrigger>
            </TabsList>

            {/* Incoming Requests */}
            <TabsContent value="requests" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Incoming Requests</h2>
                <Button variant="outline" size="sm" className="border-border/50">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>

              <div className="grid gap-4">
                {isLoading ? (
                  Array.from({ length: 3 }).map((_, index) => (
                    <RequestCardSkeleton key={index} />
                  ))
                ) : (
                  <StaggerContainer>
                    {mockIncomingRequests.map((request, index) => {
                      const priority = getPriorityConfig(request.priority)

                      return (
                        <StaggerItem key={request.id}>
                          <motion.div
                            className={cn(
                              "glass-card rounded-xl p-5 cursor-pointer transition-all hover:border-primary/30",
                              request.priority === "critical" && "border-destructive/30"
                            )}
                            whileHover={{
                              y: -2,
                              scale: 1.01,
                              transition: { duration: 0.2 }
                            }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => openRequestDetail(request)}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2 mb-2">
                                  <h3 className="font-semibold text-foreground">{request.title}</h3>
                                  <Badge className={cn(priority.bg, priority.color)}>
                                    {priority.label}
                                  </Badge>
                                  {request.images.length > 0 && (
                                    <Badge variant="outline" className="border-border/50">
                                      <Camera className="h-3 w-3 mr-1" />
                                      {request.images.length} photos
                                    </Badge>
                                  )}
                                </div>

                                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                                  {request.description}
                                </p>

                          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="h-3.5 w-3.5" />
                              {request.requester}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {request.distance}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {new Date(request.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </span>
                          </div>
                        </div>

                        <div className="flex sm:flex-col gap-2">
                          <Button
                            size="sm"
                            className="flex-1 sm:flex-none bg-accent text-accent-foreground hover:bg-accent/90"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAcceptRequest()
                            }}
                            disabled={isAccepting}
                          >
                            {isAccepting ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="h-4 w-4 mr-1"
                              >
                                <div className="h-4 w-4 border-2 border-accent-foreground/20 border-t-accent-foreground rounded-full" />
                              </motion.div>
                            ) : (
                              <Check className="h-4 w-4 mr-1" />
                            )}
                            {isAccepting ? "Accepting..." : "Accept"}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 sm:flex-none border-border/50"
                            onClick={(e) => {
                              e.stopPropagation()
                              openRequestDetail(request)
                            }}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                </StaggerItem>
                )}
              </div>
            </TabsContent>

            {/* Active Tasks */}
            <TabsContent value="active" className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Active Assignments</h2>
              
              <div className="grid gap-4">
                {mockActiveAssignments.map((task, index) => (
                  <div
                    key={task.id}
                    className="glass-card rounded-xl p-5 animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{task.title}</h3>
                        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <User className="h-3.5 w-3.5" />
                            {task.requester}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {task.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" />
                            Assigned: {task.volunteer}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Progress</span>
                            <span className="text-foreground font-medium">{task.progress}%</span>
                          </div>
                          <Progress value={task.progress} className="h-2" />
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-border/50"
                        >
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Message
                        </Button>
                        <Button
                          size="sm"
                          className="bg-accent text-accent-foreground hover:bg-accent/90"
                          onClick={() => setIsCompletionModalOpen(true)}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Complete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Volunteers */}
            <TabsContent value="volunteers" className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Team Members</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mockVolunteers.map((volunteer, index) => (
                  <div
                    key={volunteer.id}
                    className="glass-card rounded-xl p-4 animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-medium">
                          {volunteer.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{volunteer.name}</p>
                        <Badge
                          className={cn(
                            "text-[10px]",
                            volunteer.status === "active"
                              ? "bg-accent/10 text-accent"
                              : "bg-blue-400/10 text-blue-400"
                          )}
                        >
                          {volunteer.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{volunteer.tasks} active tasks</span>
                      <span>{volunteer.completed} completed</span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Resources */}
            <TabsContent value="resources" className="space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Resource Inventory</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: "Food Packages", available: 245, total: 500, icon: "🍞" },
                  { name: "Medical Kits", available: 89, total: 150, icon: "🏥" },
                  { name: "Shelter Units", available: 12, total: 30, icon: "🏠" },
                  { name: "Emergency Supplies", available: 178, total: 200, icon: "📦" },
                ].map((resource, index) => (
                  <div
                    key={resource.name}
                    className="glass-card rounded-xl p-4 animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{resource.icon}</span>
                      <div>
                        <p className="font-medium text-foreground">{resource.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {resource.available} / {resource.total} available
                        </p>
                      </div>
                    </div>
                    <Progress
                      value={(resource.available / resource.total) * 100}
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </main>

        {/* Request Detail Modal */}
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <DialogContent className="glass-card max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedRequest?.title}
                {selectedRequest && (
                  <Badge className={cn(
                    getPriorityConfig(selectedRequest.priority).bg,
                    getPriorityConfig(selectedRequest.priority).color
                  )}>
                    {getPriorityConfig(selectedRequest.priority).label}
                  </Badge>
                )}
              </DialogTitle>
              <DialogDescription>Request details and images</DialogDescription>
            </DialogHeader>

            {selectedRequest && (
              <div className="space-y-6 mt-4">
                <p className="text-foreground">{selectedRequest.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Requester</p>
                    <p className="text-sm font-medium text-foreground flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {selectedRequest.requester}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {selectedRequest.phone}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {selectedRequest.location}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Distance</p>
                    <p className="text-sm font-medium text-foreground flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      {selectedRequest.distance}
                    </p>
                  </div>
                </div>

                {selectedRequest.images.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">Attached Images</p>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedRequest.images.map((_, i) => (
                        <div
                          key={i}
                          className="aspect-square rounded-lg bg-secondary/30 flex items-center justify-center"
                        >
                          <Camera className="h-8 w-8 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-border/30">
                  <Button
                    variant="outline"
                    className="flex-1 border-destructive/50 text-destructive hover:bg-destructive/10"
                    onClick={handleRejectRequest}
                    disabled={isRejecting || isAccepting}
                  >
                    {isRejecting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-4 w-4 mr-2"
                      >
                        <div className="h-4 w-4 border-2 border-destructive/20 border-t-destructive rounded-full" />
                      </motion.div>
                    ) : (
                      <X className="h-4 w-4 mr-2" />
                    )}
                    {isRejecting ? "Rejecting..." : "Reject"}
                  </Button>
                  <Button
                    className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={handleAcceptRequest}
                    disabled={isAccepting || isRejecting}
                  >
                    {isAccepting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-4 w-4 mr-2"
                      >
                        <div className="h-4 w-4 border-2 border-accent-foreground/20 border-t-accent-foreground rounded-full" />
                      </motion.div>
                    ) : (
                      <Check className="h-4 w-4 mr-2" />
                    )}
                    {isAccepting ? "Accepting..." : "Accept"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
          </motion.div>
        </Dialog>

        {/* Task Completion Modal */}
        <Dialog open={isCompletionModalOpen} onOpenChange={setIsCompletionModalOpen}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <DialogContent className="glass-card max-w-lg">
            <DialogHeader>
              <DialogTitle>Complete Task</DialogTitle>
              <DialogDescription>
                Upload proof images and add completion notes
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 mt-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Upload Proof Images</p>
                <ImageUpload
                  value={completionImages}
                  onChange={setCompletionImages}
                  maxImages={5}
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Completion Notes</p>
                <Textarea
                  placeholder="Describe the task completion..."
                  value={completionNotes}
                  onChange={(e) => setCompletionNotes(e.target.value)}
                  className="bg-secondary/30 border-border/50 min-h-[100px]"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsCompletionModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={handleCompleteTask}
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Mark Complete
                </Button>
              </div>
            </div>
          </DialogContent>
          </motion.div>
        </Dialog>
      </div>
    </RouteGuard>
  )
}
