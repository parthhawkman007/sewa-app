"use client"

import { useState } from "react"
import {
  Package,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  BarChart3,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  RefreshCw,
  Download,
  Upload,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { RouteGuard } from "@/components/auth/route-guard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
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
import { cn } from "@/lib/utils"
import { OperationsHeader } from "@/components/operations/operations-header"

const mockResources = [
  {
    id: "1",
    name: "Emergency Food Kits",
    category: "Food",
    totalQuantity: 500,
    availableQuantity: 387,
    reservedQuantity: 45,
    damagedQuantity: 68,
    unit: "kits",
    location: "Central Warehouse",
    lastUpdated: new Date("2024-03-14T09:00:00"),
    status: "adequate",
    minThreshold: 100,
    supplier: "Global Food Bank",
    expiryDate: new Date("2024-06-15"),
    costPerUnit: 25.50,
  },
  {
    id: "2",
    name: "Medical Supplies",
    category: "Medical",
    totalQuantity: 1000,
    availableQuantity: 156,
    reservedQuantity: 234,
    damagedQuantity: 12,
    unit: "packs",
    location: "Medical Center",
    lastUpdated: new Date("2024-03-14T08:30:00"),
    status: "low",
    minThreshold: 200,
    supplier: "MedSupply Co.",
    expiryDate: new Date("2024-08-20"),
    costPerUnit: 45.00,
  },
  {
    id: "3",
    name: "Water Bottles (24pk)",
    category: "Supplies",
    totalQuantity: 200,
    availableQuantity: 89,
    reservedQuantity: 67,
    damagedQuantity: 44,
    unit: "cases",
    location: "Distribution Center",
    lastUpdated: new Date("2024-03-13T16:45:00"),
    status: "adequate",
    minThreshold: 50,
    supplier: "AquaPure Inc.",
    expiryDate: null,
    costPerUnit: 18.75,
  },
  {
    id: "4",
    name: "Blankets",
    category: "Shelter",
    totalQuantity: 300,
    availableQuantity: 23,
    reservedQuantity: 15,
    damagedQuantity: 8,
    unit: "pieces",
    location: "Emergency Storage",
    lastUpdated: new Date("2024-03-13T14:20:00"),
    status: "critical",
    minThreshold: 75,
    supplier: "Comfort Textiles",
    expiryDate: null,
    costPerUnit: 12.00,
  },
  {
    id: "5",
    name: "First Aid Kits",
    category: "Medical",
    totalQuantity: 150,
    availableQuantity: 67,
    reservedQuantity: 28,
    damagedQuantity: 5,
    unit: "kits",
    location: "Medical Center",
    lastUpdated: new Date("2024-03-12T11:15:00"),
    status: "adequate",
    minThreshold: 30,
    supplier: "MedSupply Co.",
    expiryDate: new Date("2024-12-31"),
    costPerUnit: 35.00,
  },
  {
    id: "6",
    name: "Hygiene Kits",
    category: "Supplies",
    totalQuantity: 400,
    availableQuantity: 145,
    reservedQuantity: 89,
    damagedQuantity: 23,
    unit: "kits",
    location: "Central Warehouse",
    lastUpdated: new Date("2024-03-12T10:00:00"),
    status: "adequate",
    minThreshold: 80,
    supplier: "Care Essentials",
    expiryDate: new Date("2024-09-15"),
    costPerUnit: 15.25,
  },
]

const statusConfig = {
  adequate: { label: "Adequate", color: "text-accent", bg: "bg-accent/10", icon: CheckCircle2 },
  low: { label: "Low Stock", color: "text-primary", bg: "bg-primary/10", icon: AlertTriangle },
  critical: { label: "Critical", color: "text-destructive", bg: "bg-destructive/10", icon: AlertTriangle },
  out: { label: "Out of Stock", color: "text-destructive", bg: "bg-destructive/10", icon: AlertTriangle },
}

// Safe config getters with fallbacks
const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { label: "Unknown", color: "text-muted-foreground", bg: "bg-secondary/50", icon: AlertTriangle }

const categoryIcons = {
  Food: Package,
  Medical: "🩺",
  Supplies: "🧴",
  Shelter: "🏠",
  Other: Package,
}

export default function OperationsResources() {
  const { user, logout } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredResources = mockResources.filter((resource) => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || resource.category === categoryFilter
    const matchesStatus = statusFilter === "all" || resource.status === statusFilter
    return matchesSearch && matchesCategory && matchesStatus
  })

  const stats = [
    { label: "Total Items", value: mockResources.reduce((sum, r) => sum + r.totalQuantity, 0).toLocaleString(), icon: Package, color: "text-foreground" },
    { label: "Available", value: mockResources.reduce((sum, r) => sum + r.availableQuantity, 0).toLocaleString(), icon: CheckCircle2, color: "text-accent" },
    { label: "Low Stock", value: mockResources.filter(r => r.status === "low" || r.status === "critical").length.toString(), icon: AlertTriangle, color: "text-primary" },
    { label: "Categories", value: new Set(mockResources.map(r => r.category)).size.toString(), icon: BarChart3, color: "text-blue-400" },
  ]

  const categories = [...new Set(mockResources.map(r => r.category))]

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
                  Resource Inventory
                </h1>
                <p className="text-muted-foreground">
                  Manage and track your resource inventory and supplies
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </Button>
              </div>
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
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="adequate">Adequate</SelectItem>
                  <SelectItem value="low">Low Stock</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="out">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Resources grid */}
          {filteredResources.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No resources found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource, index) => {
                const status = getStatusConfig(resource.status)
                const StatusIcon = status.icon
                const availabilityPercentage = (resource.availableQuantity / resource.totalQuantity) * 100
                const isLowStock = resource.availableQuantity <= resource.minThreshold

                return (
                  <Card
                    key={resource.id}
                    className="glass-card hover:border-primary/30 transition-all animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <span className="text-lg">{categoryIcons[resource.category as keyof typeof categoryIcons] || "📦"}</span>
                          </div>
                          <div>
                            <CardTitle className="text-lg">{resource.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{resource.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={cn("text-xs", status.bg, status.color)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {status.label}
                          </Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Stock
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Restock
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
                      {/* Stock levels */}
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Available</span>
                          <span className="text-foreground font-medium">
                            {resource.availableQuantity} / {resource.totalQuantity} {resource.unit}
                          </span>
                        </div>
                        <Progress
                          value={availabilityPercentage}
                          className={cn("h-2", isLowStock && "bg-destructive/20")}
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          {availabilityPercentage.toFixed(1)}% available
                        </p>
                      </div>

                      {/* Quick stats */}
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 bg-secondary/50 rounded">
                          <p className="text-sm font-bold text-primary">{resource.reservedQuantity}</p>
                          <p className="text-xs text-muted-foreground">Reserved</p>
                        </div>
                        <div className="p-2 bg-secondary/50 rounded">
                          <p className="text-sm font-bold text-destructive">{resource.damagedQuantity}</p>
                          <p className="text-xs text-muted-foreground">Damaged</p>
                        </div>
                        <div className="p-2 bg-secondary/50 rounded">
                          <p className="text-sm font-bold text-accent">${resource.costPerUnit.toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground">Per Unit</p>
                        </div>
                      </div>

                      {/* Additional info */}
                      <div className="space-y-2 pt-2 border-t border-border/50">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Location:</span>
                          <span className="text-foreground">{resource.location}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Supplier:</span>
                          <span className="text-foreground">{resource.supplier}</span>
                        </div>
                        {resource.expiryDate && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Expires:</span>
                            <span className={cn(
                              resource.expiryDate < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                                ? "text-destructive"
                                : "text-foreground"
                            )}>
                              {resource.expiryDate.toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                        <Button size="sm" className="flex-1">
                          <Upload className="h-4 w-4 mr-2" />
                          Update
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </main>
      </div>
    </RouteGuard>
  )
}