"use client"

import { useState } from "react"
import { 
  Calendar, 
  MapPin, 
  Package, 
  Filter,
  X,
  ChevronDown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface FilterOption {
  label: string
  value: string
}

const dateRanges: FilterOption[] = [
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
  { label: "Last 90 days", value: "90d" },
  { label: "This year", value: "1y" },
  { label: "All time", value: "all" },
]

const regions: FilterOption[] = [
  { label: "All Regions", value: "all" },
  { label: "East Africa", value: "east-africa" },
  { label: "West Africa", value: "west-africa" },
  { label: "South Asia", value: "south-asia" },
  { label: "Southeast Asia", value: "se-asia" },
  { label: "Latin America", value: "latam" },
  { label: "Middle East", value: "middle-east" },
]

const resourceTypes: FilterOption[] = [
  { label: "All Resources", value: "all" },
  { label: "Food & Water", value: "food" },
  { label: "Medical Supplies", value: "medical" },
  { label: "Shelter Materials", value: "shelter" },
  { label: "Education", value: "education" },
  { label: "Emergency Relief", value: "emergency" },
]

interface FilterDropdownProps {
  label: string
  icon: React.ElementType
  options: FilterOption[]
  value: string
  onChange: (value: string) => void
}

function FilterDropdown({ label, icon: Icon, options, value, onChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const selectedOption = options.find(o => o.value === value)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200",
          "bg-secondary/30 border-border/50 hover:bg-secondary/50 hover:border-border",
          isOpen && "bg-secondary/50 border-primary/30"
        )}
      >
        <Icon className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-foreground">{selectedOption?.label}</span>
        <ChevronDown className={cn(
          "h-3.5 w-3.5 text-muted-foreground transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute top-full left-0 mt-2 w-48 py-2 rounded-lg glass-card border border-border/50 shadow-xl z-50 animate-slide-up">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value)
                  setIsOpen(false)
                }}
                className={cn(
                  "w-full px-3 py-2 text-left text-sm transition-colors",
                  option.value === value 
                    ? "bg-primary/10 text-primary" 
                    : "text-foreground hover:bg-secondary/50"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

interface FilterBarProps {
  onFiltersChange?: (filters: { dateRange: string; region: string; resourceType: string }) => void
}

export function FilterBar({ onFiltersChange }: FilterBarProps) {
  const [dateRange, setDateRange] = useState("30d")
  const [region, setRegion] = useState("all")
  const [resourceType, setResourceType] = useState("all")

  const activeFilters = [
    dateRange !== "30d" && { key: "date", label: dateRanges.find(d => d.value === dateRange)?.label },
    region !== "all" && { key: "region", label: regions.find(r => r.value === region)?.label },
    resourceType !== "all" && { key: "resource", label: resourceTypes.find(r => r.value === resourceType)?.label },
  ].filter(Boolean) as { key: string; label: string }[]

  const clearFilter = (key: string) => {
    if (key === "date") setDateRange("30d")
    if (key === "region") setRegion("all")
    if (key === "resource") setResourceType("all")
  }

  const clearAll = () => {
    setDateRange("30d")
    setRegion("all")
    setResourceType("all")
  }

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl glass-card animate-slide-up">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Filters</span>
        </div>
        {activeFilters.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs text-muted-foreground hover:text-foreground"
            onClick={clearAll}
          >
            Clear all
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <FilterDropdown
          label="Date Range"
          icon={Calendar}
          options={dateRanges}
          value={dateRange}
          onChange={setDateRange}
        />
        <FilterDropdown
          label="Region"
          icon={MapPin}
          options={regions}
          value={region}
          onChange={setRegion}
        />
        <FilterDropdown
          label="Resource Type"
          icon={Package}
          options={resourceTypes}
          value={resourceType}
          onChange={setResourceType}
        />
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/30">
          {activeFilters.map((filter) => (
            <Badge
              key={filter.key}
              variant="outline"
              className="pl-2 pr-1 py-1 gap-1 border-primary/30 text-primary bg-primary/5"
            >
              {filter.label}
              <button
                onClick={() => clearFilter(filter.key)}
                className="ml-1 p-0.5 rounded hover:bg-primary/20 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  )
}
