"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth, canAccessRoute, getRedirectPath, type UserRole } from "@/lib/auth-context"
import { Spinner } from "@/components/ui/spinner"

interface RouteGuardProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
}

export function RouteGuard({ children, allowedRoles }: RouteGuardProps) {
  const { user, isLoading, isAuthenticated } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (isLoading) return

    // Public routes that don't require authentication
    const publicRoutes = ["/login", "/signup", "/"]
    const isPublicRoute = publicRoutes.includes(pathname)

    if (!isAuthenticated && !isPublicRoute) {
      router.push("/login")
      return
    }

    if (isAuthenticated && (pathname === "/login" || pathname === "/signup")) {
      router.push(getRedirectPath(user!.role))
      return
    }

    // Check role-based access
    if (isAuthenticated && allowedRoles && !allowedRoles.includes(user!.role)) {
      router.push(getRedirectPath(user!.role))
      return
    }

    // Check general route access
    if (isAuthenticated && !canAccessRoute(user?.role, pathname)) {
      router.push(getRedirectPath(user!.role))
    }
  }, [isLoading, isAuthenticated, user, pathname, router, allowedRoles])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full bg-primary/10 animate-pulse">
            <Spinner className="h-8 w-8 text-primary" />
          </div>
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
