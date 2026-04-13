"use client"

import Link from "next/link"
import { Bell, Menu, LogOut, User, Settings, Sparkles, X, Building2 } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import type { User as UserType } from "@/lib/auth-context"
import { cn } from "@/lib/utils"

interface OperationsHeaderProps {
  user: UserType | null
  onLogout: () => void
}

export function OperationsHeader({ user, onLogout }: OperationsHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "U"

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/operations" className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold text-foreground">ResourceFlow</span>
              <span className="text-xs text-muted-foreground block -mt-1">Operations</span>
            </div>
          </Link>

          {/* Organization badge */}
          {user?.organization && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
              <Building2 className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">{user.organization}</span>
            </div>
          )}

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/operations"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/operations/requests"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Requests
            </Link>
            <Link
              href="/operations/volunteers"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Volunteers
            </Link>
            <Link
              href="/operations/resources"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Resources
            </Link>
            <Link
              href="/operations/analytics"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Analytics
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-destructive text-[10px]">
                5
              </Badge>
            </Button>

            {/* User menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9 border border-border/50">
                    <AvatarFallback className="bg-accent/10 text-accent text-sm">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="glass-card w-56" align="end">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                  <Badge className="mt-1 bg-accent/10 text-accent text-[10px]">NGO Manager</Badge>
                </div>
                <DropdownMenuSeparator className="bg-border/30" />
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    <Settings className="h-4 w-4 mr-2" />
                    Organization Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/30" />
                <DropdownMenuItem onClick={onLogout} className="text-destructive">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "lg:hidden border-t border-border/30 overflow-hidden transition-all duration-300",
          isMobileMenuOpen ? "max-h-64" : "max-h-0"
        )}
      >
        <nav className="px-4 py-3 space-y-1">
          <Link
            href="/operations"
            className="block px-3 py-2 rounded-lg text-sm font-medium text-foreground bg-secondary/30"
          >
            Dashboard
          </Link>
          <Link
            href="/operations/requests"
            className="block px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary/30"
          >
            Requests
          </Link>
          <Link
            href="/operations/volunteers"
            className="block px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary/30"
          >
            Volunteers
          </Link>
          <Link
            href="/operations/resources"
            className="block px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary/30"
          >
            Resources
          </Link>
          <Link
            href="/operations/analytics"
            className="block px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary/30"
          >
            Analytics
          </Link>
        </nav>
      </div>
    </header>
  )
}
