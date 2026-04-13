"use client"

import { useState } from "react"
import { 
  Brain, 
  Sparkles, 
  AlertTriangle, 
  TrendingUp, 
  MapPin, 
  ChevronRight,
  RefreshCw,
  Zap,
  Target
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Recommendation {
  id: string
  type: "urgent" | "opportunity" | "optimization"
  title: string
  description: string
  impact: string
  region?: string
  confidence: number
}

const recommendations: Recommendation[] = [
  {
    id: "1",
    type: "urgent",
    title: "Critical: East Africa Water Supply",
    description: "Water purification supplies running low in Kenya hub. Predicted stockout in 5 days based on current consumption.",
    impact: "Affects 12,000 beneficiaries",
    region: "East Africa",
    confidence: 94,
  },
  {
    id: "2",
    type: "opportunity",
    title: "Donor Matching Opportunity",
    description: "Corporate donor pool available. Matching funds up to $50K for medical supplies until end of month.",
    impact: "Potential $100K total value",
    confidence: 88,
  },
  {
    id: "3",
    type: "optimization",
    title: "Volunteer Redistribution",
    description: "AI suggests moving 15 volunteers from Mumbai to Chennai hub for 23% efficiency gain.",
    impact: "Serve 2,000 more beneficiaries",
    region: "South Asia",
    confidence: 82,
  },
]

const typeConfig = {
  urgent: {
    icon: AlertTriangle,
    color: "text-destructive",
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    badge: "bg-destructive/20 text-destructive",
  },
  opportunity: {
    icon: TrendingUp,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
    badge: "bg-primary/20 text-primary",
  },
  optimization: {
    icon: Zap,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    badge: "bg-accent/20 text-accent",
  },
}

export function AIRecommendationPanel() {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>("1")

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  return (
    <div className="glass-card rounded-xl p-6 glow-primary animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 animate-pulse-glow">
            <Brain className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-foreground">
                AI Insights
              </h3>
              <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4 border-primary/30 text-primary">
                <Sparkles className="h-2.5 w-2.5 mr-1" />
                Live
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Smart recommendations powered by ML
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 hover:bg-secondary/50"
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={cn("h-4 w-4 text-muted-foreground", isRefreshing && "animate-spin")} />
        </Button>
      </div>

      {/* Recommendations list */}
      <div className="space-y-3">
        {recommendations.map((rec, index) => {
          const config = typeConfig[rec.type]
          const TypeIcon = config.icon
          const isExpanded = expandedId === rec.id

          return (
            <div
              key={rec.id}
              className={cn(
                "rounded-lg border transition-all duration-300 cursor-pointer overflow-hidden animate-slide-up",
                config.border,
                config.bg,
                isExpanded ? "shadow-lg" : "hover:shadow-md"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setExpandedId(isExpanded ? null : rec.id)}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg", config.bg)}>
                    <TypeIcon className={cn("h-4 w-4", config.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm text-foreground truncate">
                        {rec.title}
                      </h4>
                      <Badge className={cn("text-[10px] px-1.5 py-0 h-4", config.badge)}>
                        {rec.confidence}% confidence
                      </Badge>
                    </div>
                    <p className={cn(
                      "text-sm text-muted-foreground transition-all duration-300",
                      isExpanded ? "" : "line-clamp-1"
                    )}>
                      {rec.description}
                    </p>
                    
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-border/30 space-y-2 animate-fade-in">
                        <div className="flex items-center gap-4 text-xs">
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Target className="h-3 w-3" />
                            {rec.impact}
                          </span>
                          {rec.region && (
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {rec.region}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" className="h-7 text-xs bg-primary hover:bg-primary/90">
                            Take Action
                          </Button>
                          <Button size="sm" variant="outline" className="h-7 text-xs border-border/50">
                            View Details
                            <ChevronRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Predictive Insights Footer */}
      <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs text-muted-foreground">
              Next prediction update in 12 minutes
            </span>
          </div>
          <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary">
            View all insights
            <ChevronRight className="h-3 w-3 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}
