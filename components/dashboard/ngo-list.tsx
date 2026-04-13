"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, Users } from "lucide-react"

const ngos = [
  {
    id: 1,
    name: "Global Relief Initiative",
    initials: "GR",
    location: "East Africa",
    volunteers: 245,
    resourceUsage: 87,
    status: "active",
    focus: "Food Security",
  },
  {
    id: 2,
    name: "MedCare International",
    initials: "MC",
    location: "South Asia",
    volunteers: 189,
    resourceUsage: 72,
    status: "active",
    focus: "Healthcare",
  },
  {
    id: 3,
    name: "Shelter First Foundation",
    initials: "SF",
    location: "Latin America",
    volunteers: 156,
    resourceUsage: 64,
    status: "pending",
    focus: "Housing",
  },
  {
    id: 4,
    name: "EduReach Network",
    initials: "ER",
    location: "Southeast Asia",
    volunteers: 312,
    resourceUsage: 91,
    status: "active",
    focus: "Education",
  },
]

export function NgoList() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Partner NGOs
          </h3>
          <p className="text-sm text-muted-foreground">Active organizations</p>
        </div>
        <Badge variant="outline" className="text-primary border-primary/30">
          {ngos.length} Active
        </Badge>
      </div>
      <div className="space-y-4">
        {ngos.map((ngo) => (
          <div
            key={ngo.id}
            className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <Avatar className="h-11 w-11 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                  {ngo.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-foreground truncate">
                    {ngo.name}
                  </h4>
                  <Badge
                    variant={ngo.status === "active" ? "default" : "secondary"}
                    className={
                      ngo.status === "active"
                        ? "bg-accent/20 text-accent border-0 text-xs"
                        : "text-xs"
                    }
                  >
                    {ngo.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {ngo.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {ngo.volunteers} volunteers
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Resource utilization
                    </span>
                    <span className="text-foreground font-medium">
                      {ngo.resourceUsage}%
                    </span>
                  </div>
                  <Progress
                    value={ngo.resourceUsage}
                    className="h-1.5 bg-secondary"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
