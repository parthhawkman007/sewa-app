"use client"

import { cn } from "@/lib/utils"
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon: LucideIcon
  description?: string
  className?: string
  index?: number
}

export function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  description,
  className,
  index = 0,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-xl p-5 transition-all duration-300 card-elevated glow-border group animate-slide-up",
        className
      )}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <p className="text-sm text-muted-foreground font-medium tracking-wide uppercase">
            {title}
          </p>
          <p className="text-3xl font-bold tracking-tight text-foreground animate-count-up">
            {value}
          </p>
          {change && (
            <div
              className={cn(
                "flex items-center gap-1.5 text-sm font-medium",
                changeType === "positive" && "text-accent",
                changeType === "negative" && "text-destructive",
                changeType === "neutral" && "text-muted-foreground"
              )}
            >
              {changeType === "positive" && (
                <TrendingUp className="h-3.5 w-3.5" />
              )}
              {changeType === "negative" && (
                <TrendingDown className="h-3.5 w-3.5" />
              )}
              <span>{change}</span>
              {description && (
                <span className="text-muted-foreground font-normal">
                  {description}
                </span>
              )}
            </div>
          )}
        </div>
        <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
      
      {/* Subtle bottom accent line */}
      <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  )
}
