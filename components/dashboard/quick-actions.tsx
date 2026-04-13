"use client"

import { Button } from "@/components/ui/button"
import {
  Plus,
  Send,
  Download,
  RefreshCw,
  Users,
  Building2,
  DollarSign,
  Package,
} from "lucide-react"

const actions = [
  {
    label: "Add Resource",
    icon: Plus,
    variant: "default" as const,
    primary: true,
  },
  {
    label: "Allocate Funds",
    icon: Send,
    variant: "outline" as const,
  },
  {
    label: "Export Report",
    icon: Download,
    variant: "outline" as const,
  },
  {
    label: "Sync Data",
    icon: RefreshCw,
    variant: "outline" as const,
  },
]

const quickStats = [
  { label: "Volunteers Online", value: "1,248", icon: Users, color: "text-accent" },
  { label: "NGOs Active", value: "89", icon: Building2, color: "text-primary" },
  { label: "Pending Donations", value: "$45K", icon: DollarSign, color: "text-primary" },
  { label: "Resources in Transit", value: "342", icon: Package, color: "text-accent" },
]

export function QuickActions() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <p className="text-sm text-muted-foreground">
          Common operations and stats
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {actions.map((action) => {
          const ActionIcon = action.icon
          return (
            <Button
              key={action.label}
              variant={action.variant}
              size="sm"
              className={
                action.primary
                  ? "bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
                  : "border-border/50 hover:bg-secondary/50"
              }
            >
              <ActionIcon className="h-4 w-4 mr-1.5" />
              {action.label}
            </Button>
          )
        })}
      </div>

      {/* Quick stats grid */}
      <div className="grid grid-cols-2 gap-3">
        {quickStats.map((stat) => {
          const StatIcon = stat.icon
          return (
            <div
              key={stat.label}
              className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-2 mb-1">
                <StatIcon className={`h-4 w-4 ${stat.color}`} />
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {stat.value}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
