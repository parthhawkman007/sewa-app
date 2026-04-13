"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle2, AlertCircle, Timer } from "lucide-react"

const activities = [
  {
    id: 1,
    volunteer: "Sarah Chen",
    initials: "SC",
    action: "Completed medical supply delivery",
    time: "2 min ago",
    status: "completed",
    location: "Nairobi Hub",
  },
  {
    id: 2,
    volunteer: "James Mwangi",
    initials: "JM",
    action: "Started food distribution route",
    time: "15 min ago",
    status: "in-progress",
    location: "Mombasa Center",
  },
  {
    id: 3,
    volunteer: "Elena Rodriguez",
    initials: "ER",
    action: "Flagged supply shortage",
    time: "32 min ago",
    status: "alert",
    location: "Lima Warehouse",
  },
  {
    id: 4,
    volunteer: "Ahmed Hassan",
    initials: "AH",
    action: "Registered new beneficiary families",
    time: "1 hr ago",
    status: "completed",
    location: "Cairo Office",
  },
  {
    id: 5,
    volunteer: "Priya Sharma",
    initials: "PS",
    action: "Scheduled shelter inspection",
    time: "2 hr ago",
    status: "pending",
    location: "Mumbai Hub",
  },
]

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  "in-progress": {
    icon: Timer,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  alert: {
    icon: AlertCircle,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
  pending: {
    icon: Clock,
    color: "text-muted-foreground",
    bg: "bg-muted/30",
  },
}

const getStatusConfig = (status: string) => statusConfig[status as keyof typeof statusConfig] || { icon: Clock, color: "text-muted-foreground", bg: "bg-secondary/50" }

export function VolunteerActivity() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Live Activity
          </h3>
          <p className="text-sm text-muted-foreground">
            Real-time volunteer updates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
          </span>
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>
      <div className="space-y-3">
        {activities.map((activity) => {
          const config = getStatusConfig(activity.status)
          const StatusIcon = config.icon
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/30 transition-colors group"
            >
              <Avatar className="h-9 w-9 border border-border">
                <AvatarFallback className="bg-secondary text-xs font-medium">
                  {activity.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-medium text-sm text-foreground">
                    {activity.volunteer}
                  </span>
                  <Badge
                    variant="outline"
                    className="text-[10px] px-1.5 py-0 h-4 border-border"
                  >
                    {activity.location}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {activity.action}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className={`p-1.5 rounded-full ${config.bg}`}>
                  <StatusIcon className={`h-3.5 w-3.5 ${config.color}`} />
                </div>
                <span className="text-[10px] text-muted-foreground">
                  {activity.time}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
