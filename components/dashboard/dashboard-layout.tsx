"use client"

import { ReactNode } from "react"
import { Sidebar } from "./sidebar"
import { DashboardHeader } from "./header"

interface DashboardLayoutProps {
  children: ReactNode
  title?: string
  subtitle?: string
}

export function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/3 rounded-full blur-3xl"></div>
      </div>

      <Sidebar />

      <div className="pl-64 relative transition-all duration-300">
        <DashboardHeader title={title} subtitle={subtitle} />
        <main className="px-6 py-6 max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
