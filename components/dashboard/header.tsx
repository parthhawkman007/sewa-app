"use client"

import { useState } from "react"
import { Bell, Search, Settings, Command } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { NotificationPanel } from "./notification-panel"

interface DashboardHeaderProps {
  title?: string
  subtitle?: string
}

export function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  return (
    <>
      <header className="glass sticky top-0 z-30 border-b border-border/50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Title section */}
            <div className="flex items-center gap-4">
              {title && (
                <div>
                  <h1 className="text-xl font-bold text-foreground tracking-tight">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Search */}
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 hover:border-border transition-colors">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search resources, NGOs..."
                  className="bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-muted-foreground w-64"
                />
                <kbd className="hidden lg:inline-flex h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                  <Command className="h-2.5 w-2.5" />K
                </kbd>
              </div>

              {/* Notifications */}
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-secondary/50"
                onClick={() => setNotificationsOpen(true)}
              >
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
              </Button>

              {/* Settings */}
              <Button variant="ghost" size="icon" className="hover:bg-secondary/50">
                <Settings className="h-5 w-5 text-muted-foreground" />
              </Button>

              {/* User */}
              <div className="flex items-center gap-3 ml-2 pl-4 border-l border-border/50">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-foreground">
                    Admin User
                  </p>
                  <p className="text-xs text-muted-foreground">Platform Manager</p>
                </div>
                <Avatar className="h-9 w-9 border-2 border-primary/30 transition-all hover:border-primary/50 hover:scale-105">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    AU
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </header>

      <NotificationPanel
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />
    </>
  )
}
