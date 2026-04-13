"use client"

import { MapPin } from "lucide-react"

const regions = [
  { id: 1, name: "East Africa", projects: 24, x: "58%", y: "48%", size: "lg" },
  { id: 2, name: "South Asia", projects: 18, x: "72%", y: "40%", size: "lg" },
  { id: 3, name: "Latin America", projects: 15, x: "25%", y: "55%", size: "md" },
  { id: 4, name: "Southeast Asia", projects: 12, x: "80%", y: "50%", size: "md" },
  { id: 5, name: "West Africa", projects: 9, x: "45%", y: "45%", size: "sm" },
  { id: 6, name: "Middle East", projects: 7, x: "60%", y: "35%", size: "sm" },
]

const sizeClasses = {
  lg: "w-10 h-10 text-base",
  md: "w-8 h-8 text-sm",
  sm: "w-6 h-6 text-xs",
}

export function WorldMap() {
  return (
    <div className="glass-card rounded-xl p-6 glow-accent">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Global Operations
          </h3>
          <p className="text-sm text-muted-foreground">
            Active projects by region
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">85 total projects</span>
          <MapPin className="h-4 w-4 text-primary" />
        </div>
      </div>

      <div className="relative w-full aspect-[2/1] rounded-lg bg-secondary/30 overflow-hidden">
        {/* Simplified world map background using grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 50">
            <defs>
              <pattern
                id="grid"
                width="5"
                height="5"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2.5" cy="2.5" r="0.3" fill="#3eb2a5" />
              </pattern>
            </defs>
            <rect width="100" height="50" fill="url(#grid)" />
          </svg>
        </div>

        {/* Animated connection lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#dab03e" stopOpacity="0" />
              <stop offset="50%" stopColor="#dab03e" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3eb2a5" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Connection lines between major hubs */}
          <line x1="58%" y1="48%" x2="72%" y2="40%" stroke="url(#lineGrad)" strokeWidth="1" />
          <line x1="45%" y1="45%" x2="58%" y2="48%" stroke="url(#lineGrad)" strokeWidth="1" />
          <line x1="58%" y1="48%" x2="60%" y2="35%" stroke="url(#lineGrad)" strokeWidth="1" />
          <line x1="72%" y1="40%" x2="80%" y2="50%" stroke="url(#lineGrad)" strokeWidth="1" />
        </svg>

        {/* Region markers */}
        {regions.map((region) => (
          <div
            key={region.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ left: region.x, top: region.y }}
          >
            <div className="relative">
              {/* Pulse animation */}
              <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></span>
              {/* Marker */}
              <div
                className={`relative ${sizeClasses[region.size as keyof typeof sizeClasses]} rounded-full bg-primary/90 flex items-center justify-center font-bold text-primary-foreground shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform`}
              >
                {region.projects}
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-popover/95 border border-border text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
                <p className="font-semibold text-foreground">{region.name}</p>
                <p className="text-muted-foreground">
                  {region.projects} active projects
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Region legend */}
      <div className="flex flex-wrap gap-3 mt-4">
        {regions.slice(0, 4).map((region) => (
          <div
            key={region.id}
            className="flex items-center gap-2 px-2 py-1 rounded-full bg-secondary/30 text-xs"
          >
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="text-muted-foreground">{region.name}</span>
            <span className="text-foreground font-medium">{region.projects}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
