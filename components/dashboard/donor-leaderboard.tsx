"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Crown, Medal, Trophy, TrendingUp } from "lucide-react"

const donors = [
  {
    rank: 1,
    name: "Horizon Foundation",
    initials: "HF",
    totalDonated: "$2.4M",
    thisMonth: "$185K",
    impact: "12K lives",
    trend: "+23%",
    tier: "platinum",
  },
  {
    rank: 2,
    name: "Atlas Giving Trust",
    initials: "AG",
    totalDonated: "$1.8M",
    thisMonth: "$142K",
    impact: "8.5K lives",
    trend: "+18%",
    tier: "platinum",
  },
  {
    rank: 3,
    name: "Nexus Philanthropy",
    initials: "NP",
    totalDonated: "$1.2M",
    thisMonth: "$98K",
    impact: "6.2K lives",
    trend: "+12%",
    tier: "gold",
  },
  {
    rank: 4,
    name: "Catalyst Partners",
    initials: "CP",
    totalDonated: "$890K",
    thisMonth: "$76K",
    impact: "4.8K lives",
    trend: "+8%",
    tier: "gold",
  },
  {
    rank: 5,
    name: "Unity Collective",
    initials: "UC",
    totalDonated: "$720K",
    thisMonth: "$58K",
    impact: "3.9K lives",
    trend: "+15%",
    tier: "silver",
  },
]

const tierConfig = {
  platinum: { color: "text-primary", bg: "bg-primary/10", icon: Crown },
  gold: { color: "text-primary/80", bg: "bg-primary/10", icon: Trophy },
  silver: { color: "text-muted-foreground", bg: "bg-muted/30", icon: Medal },
}

export function DonorLeaderboard() {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Top Contributors
          </h3>
          <p className="text-sm text-muted-foreground">
            Impact leaderboard this quarter
          </p>
        </div>
        <Badge className="bg-primary/10 text-primary border-0">Q2 2026</Badge>
      </div>
      <div className="space-y-3">
        {donors.map((donor) => {
          const config = tierConfig[donor.tier as keyof typeof tierConfig]
          const TierIcon = config.icon
          return (
            <div
              key={donor.rank}
              className="flex items-center gap-4 p-4 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-colors group"
            >
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full ${config.bg} ${config.color} font-bold text-sm`}
              >
                {donor.rank}
              </div>
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                  {donor.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-foreground truncate">
                    {donor.name}
                  </h4>
                  <TierIcon className={`h-4 w-4 ${config.color}`} />
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                  <span>Total: {donor.totalDonated}</span>
                  <span className="text-accent">{donor.impact} impacted</span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">
                  {donor.thisMonth}
                </p>
                <div className="flex items-center gap-1 justify-end">
                  <TrendingUp className="h-3 w-3 text-accent" />
                  <span className="text-xs text-accent">{donor.trend}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
