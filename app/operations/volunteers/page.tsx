"use client"

import { useState } from "react"
import {
  Users,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Star,
  Filter,
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Award,
  Activity,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { OperationsHeader } from "@/components/operations/operations-header"

const mockVolunteers = [
  {
    id: "1",
    name: "Alex Wilson",
    email: "alex.wilson@email.com",
    phone: "+1 555-0123",
    location: "Downtown District",
    role: "Field Coordinator",
    status: "active",
    rating: 4.8,
    tasksCompleted: 47,
    tasksActive: 3,
    joinedDate: new Date("2023-06-15"),
    skills: ["Logistics", "Emergency Response", "Medical Aid"],
    availability: "full_time",
    lastActive: new Date("2024-03-14T10:30:00"),
    avatar: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Emma Davis",
    email: "emma.davis@email.com",
    phone: "+1 555-0456",
    location: "West End",
    role: "Medical Volunteer",
    status: "active",
    rating: 4.9,
    tasksCompleted: 38,
    tasksActive: 2,
    joinedDate: new Date("2023-08-22"),
    skills: ["First Aid", "Medical Supplies", "Patient Care"],
    availability: "part_time",
    lastActive: new Date("2024-03-14T09:15:00"),
    avatar: "/placeholder.svg",
  },
  {
    id: "3",
    name: "Chris Lee",
    email: "chris.lee@email.com",
    phone: "+1 555-0789",
    location: "North District",
    role: "Supply Chain",
    status: "available",
    rating: 4.6,
    tasksCompleted: 25,
    tasksActive: 0,
    joinedDate: new Date("2023-11-10"),
    skills: ["Inventory", "Transportation", "Organization"],
    availability: "weekends",
    lastActive: new Date("2024-03-13T16:45:00"),
    avatar: "/placeholder.svg",
  },
  {
    id: "4",
    name: "Maria Garcia",
    email: "maria.garcia@email.com",
    phone: "+1 555-0321",
    location: "East Side",
    role: "Community Outreach",
    status: "active",
    rating: 4.7,
    tasksCompleted: 52,
    tasksActive: 1,
    joinedDate: new Date("2023-04-18"),
    skills: ["Community Engagement", "Translation", "Counseling"],
    availability: "full_time",
    lastActive: new Date("2024-03-14T08:00:00"),
    avatar: "/placeholder.svg",
  },
  {
    id: "5",
    name: "James Brown",
    email: "james.brown@email.com",
    phone: "+1 555-0654",
    location: "South District",
    role: "Emergency Response",
    status: "inactive",
    rating: 4.5,
    tasksCompleted: 31,
    tasksActive: 0,
    joinedDate: new Date("2023-09-05"),
    skills: ["Emergency Response", "Crisis Management", "Safety"],
    availability: "on_call",
    lastActive: new Date("2024-03-10T14:20:00"),
    avatar: "/placeholder.svg",
  },
  {
    id: "6",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 555-0987",
    location: "Central Area",
    role: "Food Services",
    status: "active",
    rating: 4.8,
    tasksCompleted: 43,
    tasksActive: 2,
    joinedDate: new Date("2023-07-12"),
    skills: ["Food Preparation", "Nutrition", "Distribution"],
    availability: "part_time",
    lastActive: new Date("2024-03-14T11:00:00"),
    avatar: "/placeholder.svg",
  },
]

const statusConfig = {
  active: { label: "Active", color: "text-accent", bg: "bg-accent/10", dot: "bg-accent" },
  available: { label: "Available", color: "text-blue-400", bg: "bg-blue-400/10", dot: "bg-blue-400" },
  inactive: { label: "Inactive", color: "text-muted-foreground", bg: "bg-secondary/50", dot: "bg-muted-foreground" },
  busy: { label: "Busy", color: "text-primary", bg: "bg-primary/10", dot: "bg-primary" },
}

const availabilityConfig = {
  full_time: { label: "Full Time", color: "text-accent" },
  part_time: { label: "Part Time", color: "text-blue-400" },
  weekends: { label: "Weekends", color: "text-primary" },
  on_call: { label: "On Call", color: "text-muted-foreground" },
}

// Safe config getters with fallbacks
const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50", dot: "bg-muted-foreground" }
const getAvailabilityConfig = (availability: string) => availabilityConfig[availability as keyof typeof availabilityConfig] || { label: "Unknown", color: "text-muted-foreground" }

export default function OperationsVolunteers() {
  const { user, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [roleFilter, setRoleFilter] = useState<string>("all")
  const [selectedVolunteer, setSelectedVolunteer] = useState<typeof mockVolunteers[0] | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)

  const filteredVolunteers = mockVolunteers.filter((volunteer) => {
    const matchesSearch = volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         volunteer.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesStatus = statusFilter === "all" || volunteer.status === statusFilter
    const matchesRole = roleFilter === "all" || volunteer.role === roleFilter
    return matchesSearch && matchesStatus && matchesRole
  })

  const openVolunteerDetail = (volunteer: typeof mockVolunteers[0]) => {
    setSelectedVolunteer(volunteer)
    setIsDetailModalOpen(true)
  }

  const stats = [
    { label: "Total Volunteers", value: mockVolunteers.length.toString(), icon: Users, color: "text-foreground" },
    { label: "Active Now", value: mockVolunteers.filter(v => v.status === "active").length.toString(), icon: Activity, color: "text-accent" },
    { label: "Available", value: mockVolunteers.filter(v => v.status === "available").length.toString(), icon: CheckCircle2, color: "text-blue-400" },
    { label: "Avg Rating", value: (mockVolunteers.reduce((sum, v) => sum + v.rating, 0) / mockVolunteers.length).toFixed(1), icon: Star, color: "text-primary" },
  ]

  const roles = [...new Set(mockVolunteers.map(v => v.role))]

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
                  Volunteer Management
                </h1>
                <p className="text-muted-foreground">
                  Manage and coordinate your volunteer team
                </p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Volunteer
              </Button>
            </div>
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
                    placeholder="Search volunteers..."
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
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Volunteers grid */}
          {filteredVolunteers.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No volunteers found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVolunteers.map((volunteer, index) => {
                const status = getStatusConfig(volunteer.status)
                const availability = getAvailabilityConfig(volunteer.availability)

                return (
                  <Card
                    key={volunteer.id}
                    className="glass-card hover:border-primary/30 transition-all cursor-pointer group animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => openVolunteerDetail(volunteer)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <User className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg group-hover:text-primary transition-colors">
                              {volunteer.name}
                            </CardTitle>
                            <p className="text-sm text-muted-foreground">{volunteer.role}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={cn("w-2 h-2 rounded-full", status.dot)} />
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); openVolunteerDetail(volunteer); }}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Profile
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Status and rating */}
                      <div className="flex items-center justify-between">
                        <Badge className={cn("text-xs", status.bg, status.color)}>
                          {status.label}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-accent text-accent" />
                          <span className="text-sm font-medium">{volunteer.rating}</span>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <p className="text-lg font-bold text-foreground">{volunteer.tasksCompleted}</p>
                          <p className="text-xs text-muted-foreground">Completed</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-primary">{volunteer.tasksActive}</p>
                          <p className="text-xs text-muted-foreground">Active</p>
                        </div>
                      </div>

                      {/* Skills */}
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Skills</p>
                        <div className="flex flex-wrap gap-1">
                          {volunteer.skills.slice(0, 2).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {volunteer.skills.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{volunteer.skills.length - 2}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Availability and location */}
                      <div className="space-y-2 pt-2 border-t border-border/50">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className={availability.color}>{availability.label}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{volunteer.location}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </main>

        {/* Volunteer detail modal */}
        <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <User className="h-5 w-5" />
                {selectedVolunteer?.name}
              </DialogTitle>
              <DialogDescription>
                Volunteer profile and performance details
              </DialogDescription>
            </DialogHeader>

            {selectedVolunteer && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Badge className={cn(getStatusConfig(selectedVolunteer.status).bg,
                                   getStatusConfig(selectedVolunteer.status).color)}>
                    {getStatusConfig(selectedVolunteer.status).label}
                  </Badge>
                  <Badge className={cn(getAvailabilityConfig(selectedVolunteer.availability).color)}>
                    {getAvailabilityConfig(selectedVolunteer.availability).label}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Contact Information</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedVolunteer.email}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedVolunteer.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{selectedVolunteer.location}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Volunteer Details</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Role: {selectedVolunteer.role}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          Joined: {selectedVolunteer.joinedDate.toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          Last active: {selectedVolunteer.lastActive.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance stats */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Performance</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-secondary/50 rounded-lg">
                      <p className="text-2xl font-bold text-foreground">{selectedVolunteer.tasksCompleted}</p>
                      <p className="text-xs text-muted-foreground">Tasks Completed</p>
                    </div>
                    <div className="text-center p-3 bg-secondary/50 rounded-lg">
                      <p className="text-2xl font-bold text-primary">{selectedVolunteer.tasksActive}</p>
                      <p className="text-xs text-muted-foreground">Active Tasks</p>
                    </div>
                    <div className="text-center p-3 bg-secondary/50 rounded-lg">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-xl font-bold text-foreground">{selectedVolunteer.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Rating</p>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Skills & Expertise</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedVolunteer.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button className="flex-1">
                    <Mail className="h-4 w-4 mr-2" />
                    Contact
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