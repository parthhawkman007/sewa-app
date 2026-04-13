"use client"

import { useState } from "react"
import {
  Plus,
  AlertTriangle,
  Clock,
  CheckCircle2,
  MapPin,
  Phone,
  Building2,
  Package,
  Heart,
  Home,
  Stethoscope,
  UtensilsCrossed,
  X,
  Send,
  ChevronRight,
  Zap,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ImageUpload } from "@/components/ui/image-upload"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { CitizenHeader } from "@/components/citizen/citizen-header"

const resourceTypes = [
  { id: "food", label: "Food & Water", icon: UtensilsCrossed },
  { id: "medical", label: "Medical Aid", icon: Stethoscope },
  { id: "shelter", label: "Shelter", icon: Home },
  { id: "supplies", label: "Supplies", icon: Package },
]

const mockRequests = [
  {
    id: "1",
    type: "food",
    title: "Food supplies needed",
    description: "Family of 5 needs food supplies for a week",
    status: "approved",
    createdAt: new Date("2024-03-10"),
    ngo: "Helping Hands Foundation",
    progress: 75,
  },
  {
    id: "2",
    type: "medical",
    title: "Medicine for elderly",
    description: "Need blood pressure medication urgently",
    status: "in_progress",
    createdAt: new Date("2024-03-12"),
    ngo: "HealthFirst NGO",
    progress: 40,
  },
  {
    id: "3",
    type: "shelter",
    title: "Temporary shelter request",
    description: "Looking for temporary accommodation",
    status: "pending",
    createdAt: new Date("2024-03-14"),
    progress: 0,
  },
]

const nearbyNGOs = [
  {
    id: "1",
    name: "Helping Hands Foundation",
    distance: "1.2 km",
    services: ["Food", "Clothing"],
    rating: 4.8,
    activeVolunteers: 24,
  },
  {
    id: "2",
    name: "HealthFirst NGO",
    distance: "2.5 km",
    services: ["Medical", "Emergency"],
    rating: 4.9,
    activeVolunteers: 18,
  },
  {
    id: "3",
    name: "ShelterNow",
    distance: "3.8 km",
    services: ["Shelter", "Support"],
    rating: 4.7,
    activeVolunteers: 12,
  },
]

const statusConfig = {
  pending: { label: "Pending", color: "text-primary", bg: "bg-primary/10", icon: Clock },
  approved: { label: "Approved", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  in_progress: { label: "In Progress", color: "text-blue-400", bg: "bg-blue-400/10", icon: Package },
  completed: { label: "Completed", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "text-destructive", bg: "bg-destructive/10", icon: X },
}

const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50", icon: Clock }

export default function CitizenDashboard() {
  const { user, logout } = useAuth()
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false)
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false)
  const [selectedType, setSelectedType] = useState<string>("")
  const [requestImages, setRequestImages] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsRequestModalOpen(false)
    setSelectedType("")
    setRequestImages([])
  }

  const handleEmergencyRequest = async () => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsEmergencyModalOpen(false)
  }

  return (
    <RouteGuard allowedRoles={["citizen", "admin"]}>
      <div className="min-h-screen bg-background">
        <CitizenHeader user={user} onLogout={logout} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Welcome section */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Welcome back, {user?.name?.split(" ")[0]}
            </h1>
            <p className="text-muted-foreground">
              Track your requests and find help nearby
            </p>
          </div>

          {/* Quick actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setIsRequestModalOpen(true)}
              className="glass-card rounded-xl p-6 text-left hover:border-primary/30 transition-all group card-elevated"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">New Request</h3>
                  <p className="text-sm text-muted-foreground">
                    Submit a resource request with photos
                  </p>
                </div>
              </div>
            </button>

            <button
              onClick={() => setIsEmergencyModalOpen(true)}
              className="glass-card rounded-xl p-6 text-left border-destructive/30 hover:border-destructive/50 transition-all group card-elevated"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-destructive/10 group-hover:bg-destructive/20 transition-colors animate-pulse">
                  <Zap className="h-6 w-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold text-destructive mb-1">Emergency Request</h3>
                  <p className="text-sm text-muted-foreground">
                    Urgent help needed? One-click emergency
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Stats summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <div className="glass-card rounded-xl p-4 animate-slide-up">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-xs text-muted-foreground">Total Requests</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 animate-slide-up" style={{ animationDelay: "0.05s" }}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">1</p>
                  <p className="text-xs text-muted-foreground">Approved</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-400/10">
                  <Clock className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">1</p>
                  <p className="text-xs text-muted-foreground">In Progress</p>
                </div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 animate-slide-up" style={{ animationDelay: "0.15s" }}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-xs text-muted-foreground">NGOs Helped</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* My Requests */}
            <div className="lg:col-span-2 glass-card rounded-xl p-6 animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">My Requests</h2>
                <Button variant="ghost" size="sm" className="text-primary">
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {mockRequests.map((request, index) => {
                  const status = getStatusConfig(request.status)
                  const StatusIcon = status.icon
                  const TypeIcon = resourceTypes.find(t => t.id === request.type)?.icon || Package

                  return (
                    <div
                      key={request.id}
                      className="p-4 rounded-xl bg-secondary/20 border border-border/30 hover:border-border/50 transition-all animate-slide-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                          <TypeIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <h3 className="font-medium text-foreground">{request.title}</h3>
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {request.description}
                              </p>
                            </div>
                            <Badge className={cn("shrink-0", status.bg, status.color)}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {status.label}
                            </Badge>
                          </div>

                          {request.ngo && (
                            <p className="text-xs text-muted-foreground mb-3">
                              <Building2 className="h-3 w-3 inline mr-1" />
                              Assigned to: {request.ngo}
                            </p>
                          )}

                          {request.progress > 0 && (
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-muted-foreground">Progress</span>
                                <span className="text-foreground font-medium">{request.progress}%</span>
                              </div>
                              <Progress value={request.progress} className="h-2" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Nearby NGOs */}
            <div className="glass-card rounded-xl p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <h2 className="text-lg font-semibold text-foreground mb-4">Nearby NGOs</h2>
              <div className="space-y-4">
                {nearbyNGOs.map((ngo, index) => (
                  <div
                    key={ngo.id}
                    className="p-4 rounded-xl bg-secondary/20 border border-border/30 hover:border-primary/30 transition-all cursor-pointer animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-foreground text-sm">{ngo.name}</h3>
                      <span className="text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 inline mr-1" />
                        {ngo.distance}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {ngo.services.map((service) => (
                        <Badge key={service} variant="outline" className="text-[10px] px-1.5 py-0">
                          {service}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{ngo.activeVolunteers} active volunteers</span>
                      <span className="text-primary">{ngo.rating} rating</span>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full mt-4 border-border/50">
                <MapPin className="h-4 w-4 mr-2" />
                View on Map
              </Button>
            </div>
          </div>
        </main>

        {/* New Request Modal */}
        <Dialog open={isRequestModalOpen} onOpenChange={setIsRequestModalOpen}>
          <DialogContent className="glass-card max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Request</DialogTitle>
              <DialogDescription>
                Describe what you need and our network will help
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmitRequest} className="space-y-5 mt-4">
              <div className="space-y-2">
                <Label>Resource Type</Label>
                <div className="grid grid-cols-2 gap-2">
                  {resourceTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedType(type.id)}
                        className={cn(
                          "flex items-center gap-2 p-3 rounded-lg border-2 transition-all text-left",
                          selectedType === type.id
                            ? "border-primary bg-primary/10"
                            : "border-border/50 bg-secondary/20 hover:border-border"
                        )}
                      >
                        <Icon className={cn(
                          "h-4 w-4",
                          selectedType === type.id ? "text-primary" : "text-muted-foreground"
                        )} />
                        <span className={cn(
                          "text-sm",
                          selectedType === type.id ? "text-primary" : "text-foreground"
                        )}>
                          {type.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="Brief description of your need"
                  className="bg-secondary/30 border-border/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Details</Label>
                <Textarea
                  id="description"
                  placeholder="Provide more details about your situation..."
                  className="bg-secondary/30 border-border/50 min-h-[100px]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="Your address or nearby landmark"
                  className="bg-secondary/30 border-border/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Contact Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 555-0123"
                  defaultValue={user?.phone}
                  className="bg-secondary/30 border-border/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Upload Images (optional)</Label>
                <ImageUpload
                  value={requestImages}
                  onChange={setRequestImages}
                  maxImages={5}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsRequestModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground"
                  disabled={isSubmitting || !selectedType}
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Request
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Emergency Modal */}
        <Dialog open={isEmergencyModalOpen} onOpenChange={setIsEmergencyModalOpen}>
          <DialogContent className="glass-card max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Emergency Request
              </DialogTitle>
              <DialogDescription>
                This will immediately alert all nearby NGOs and volunteers
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                <p className="text-sm text-foreground mb-2">
                  Your current location will be shared with emergency responders.
                </p>
                <p className="text-xs text-muted-foreground">
                  <Phone className="h-3 w-3 inline mr-1" />
                  Contact: {user?.phone || "Not provided"}
                </p>
              </div>

              <Select>
                <SelectTrigger className="bg-secondary/30 border-border/50">
                  <SelectValue placeholder="Emergency type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="medical">Medical Emergency</SelectItem>
                  <SelectItem value="disaster">Natural Disaster</SelectItem>
                  <SelectItem value="food">Food/Water Crisis</SelectItem>
                  <SelectItem value="shelter">Need Immediate Shelter</SelectItem>
                  <SelectItem value="other">Other Emergency</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsEmergencyModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={handleEmergencyRequest}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Emergency Alert"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </RouteGuard>
  )
}
