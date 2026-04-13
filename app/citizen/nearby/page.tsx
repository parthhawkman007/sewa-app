"use client"

import { useState } from "react"
import {
  MapPin,
  Star,
  Users,
  Phone,
  Clock,
  Heart,
  Search,
  Filter,
  Navigation,
  Building2,
  Stethoscope,
  UtensilsCrossed,
  Home,
  Package,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { CitizenHeader } from "@/components/citizen/citizen-header"

const mockNGOs = [
  {
    id: "1",
    name: "Helping Hands Foundation",
    distance: "1.2 km",
    rating: 4.8,
    activeVolunteers: 24,
    totalVolunteers: 45,
    services: ["Food", "Clothing", "Shelter"],
    description: "Comprehensive community support providing food, clothing, and emergency shelter services.",
    phone: "+1 555-0123",
    address: "123 Main St, Downtown",
    hours: "Mon-Fri 9AM-6PM",
    emergency: true,
    image: "/placeholder.svg",
    categories: ["food", "shelter", "supplies"],
  },
  {
    id: "2",
    name: "HealthFirst NGO",
    distance: "2.5 km",
    rating: 4.9,
    activeVolunteers: 18,
    totalVolunteers: 32,
    services: ["Medical", "Emergency", "Counseling"],
    description: "Medical aid and emergency response services with 24/7 availability for critical cases.",
    phone: "+1 555-0456",
    address: "456 Oak Ave, Suburb",
    hours: "24/7 Emergency Services",
    emergency: true,
    image: "/placeholder.svg",
    categories: ["medical"],
  },
  {
    id: "3",
    name: "ShelterNow",
    distance: "3.8 km",
    rating: 4.7,
    activeVolunteers: 12,
    totalVolunteers: 28,
    services: ["Shelter", "Support", "Counseling"],
    description: "Emergency shelter and support services for families and individuals in crisis.",
    phone: "+1 555-0789",
    address: "789 Pine Rd, East Side",
    hours: "Mon-Sun 8AM-8PM",
    emergency: true,
    image: "/placeholder.svg",
    categories: ["shelter"],
  },
  {
    id: "4",
    name: "Community Aid Center",
    distance: "4.2 km",
    rating: 4.6,
    activeVolunteers: 15,
    totalVolunteers: 35,
    services: ["Food", "Clothing", "Education"],
    description: "Community center providing food assistance, clothing drives, and educational programs.",
    phone: "+1 555-0321",
    address: "321 Elm St, West End",
    hours: "Tue-Sat 10AM-5PM",
    emergency: false,
    image: "/placeholder.svg",
    categories: ["food", "supplies"],
  },
  {
    id: "5",
    name: "Youth Support Network",
    distance: "5.1 km",
    rating: 4.5,
    activeVolunteers: 8,
    totalVolunteers: 22,
    services: ["Counseling", "Education", "Mentoring"],
    description: "Youth-focused support services including counseling, educational assistance, and mentoring programs.",
    phone: "+1 555-0654",
    address: "654 Birch Ln, North District",
    hours: "Mon-Fri 3PM-7PM",
    emergency: false,
    image: "/placeholder.svg",
    categories: ["counseling"],
  },
]

const serviceIcons = {
  food: UtensilsCrossed,
  medical: Stethoscope,
  shelter: Home,
  supplies: Package,
  counseling: Heart,
}

export default function CitizenNearby() {
  const { user, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [serviceFilter, setServiceFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("distance")

  const filteredNGOs = mockNGOs
    .filter((ngo) => {
      const matchesSearch = ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ngo.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase())) ||
                           ngo.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesService = serviceFilter === "all" || ngo.categories.includes(serviceFilter)
      return matchesSearch && matchesService
    })
    .sort((a, b) => {
      if (sortBy === "distance") {
        return parseFloat(a.distance) - parseFloat(b.distance)
      } else if (sortBy === "rating") {
        return b.rating - a.rating
      } else if (sortBy === "volunteers") {
        return b.activeVolunteers - a.activeVolunteers
      }
      return 0
    })

  const stats = [
    { label: "Nearby NGOs", value: mockNGOs.length.toString(), icon: Building2, color: "text-foreground" },
    { label: "Emergency Services", value: mockNGOs.filter(n => n.emergency).length.toString(), icon: Heart, color: "text-destructive" },
    { label: "Active Volunteers", value: mockNGOs.reduce((sum, ngo) => sum + ngo.activeVolunteers, 0).toString(), icon: Users, color: "text-accent" },
    { label: "Avg Rating", value: (mockNGOs.reduce((sum, ngo) => sum + ngo.rating, 0) / mockNGOs.length).toFixed(1), icon: Star, color: "text-primary" },
  ]

  return (
    <RouteGuard allowedRoles={["citizen", "admin"]}>
      <div className="min-h-screen bg-background">
        <CitizenHeader user={user} onLogout={logout} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Page header */}
          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Nearby Help
            </h1>
            <p className="text-muted-foreground">
              Find NGOs and support services in your area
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
                    placeholder="Search NGOs or services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={serviceFilter} onValueChange={setServiceFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="food">Food</SelectItem>
                  <SelectItem value="medical">Medical</SelectItem>
                  <SelectItem value="shelter">Shelter</SelectItem>
                  <SelectItem value="supplies">Supplies</SelectItem>
                  <SelectItem value="counseling">Counseling</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="distance">Distance</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="volunteers">Active Volunteers</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* NGOs grid */}
          {filteredNGOs.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No NGOs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNGOs.map((ngo, index) => (
                <Card
                  key={ngo.id}
                  className="glass-card hover:border-primary/30 transition-all cursor-pointer group animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {ngo.name}
                          </CardTitle>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{ngo.distance}</span>
                          </div>
                        </div>
                      </div>
                      {ngo.emergency && (
                        <Badge className="bg-destructive/10 text-destructive text-xs">
                          24/7
                        </Badge>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {ngo.description}
                    </p>

                    {/* Services */}
                    <div className="flex flex-wrap gap-1">
                      {ngo.services.slice(0, 3).map((service) => {
                        const category = service.toLowerCase() as keyof typeof serviceIcons
                        const Icon = serviceIcons[category] || Package
                        return (
                          <Badge key={service} variant="secondary" className="text-xs">
                            <Icon className="h-3 w-3 mr-1" />
                            {service}
                          </Badge>
                        )
                      })}
                      {ngo.services.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{ngo.services.length - 3} more
                        </Badge>
                      )}
                    </div>

                    {/* Rating and volunteers */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-medium">{ngo.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({ngo.totalVolunteers} volunteers)
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{ngo.activeVolunteers} active</span>
                      </div>
                    </div>

                    {/* Contact info */}
                    <div className="space-y-2 pt-2 border-t border-border/50">
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{ngo.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{ngo.hours}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                      <Button size="sm" className="flex-1">
                        <Navigation className="h-4 w-4 mr-2" />
                        Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </main>
      </div>
    </RouteGuard>
  )
}