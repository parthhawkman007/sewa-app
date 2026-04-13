"use client"

import { useState } from "react"
import { 
  Bell, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  X,
  ChevronRight,
  Trash2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: "success" | "warning" | "info" | "alert"
  title: string
  message: string
  time: string
  read: boolean
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "alert",
    title: "Urgent: Supply Shortage",
    message: "Medical supplies running low in Nairobi hub",
    time: "2 min ago",
    read: false,
  },
  {
    id: "2",
    type: "success",
    title: "Donation Received",
    message: "Global Health Foundation donated $25,000",
    time: "15 min ago",
    read: false,
  },
  {
    id: "3",
    type: "info",
    title: "New Volunteer Registered",
    message: "Sarah Chen joined the Mumbai team",
    time: "1 hr ago",
    read: false,
  },
  {
    id: "4",
    type: "warning",
    title: "Delivery Delayed",
    message: "Shipment #4521 delayed by 2 days",
    time: "2 hr ago",
    read: true,
  },
  {
    id: "5",
    type: "success",
    title: "Project Completed",
    message: "Water well construction in Kenya finished",
    time: "3 hr ago",
    read: true,
  },
]

const typeConfig = {
  success: {
    icon: CheckCircle2,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  warning: {
    icon: AlertCircle,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  info: {
    icon: Info,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  alert: {
    icon: AlertCircle,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
}

interface NotificationPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function NotificationPanel({ isOpen, onClose }: NotificationPanelProps) {
  const [notifications, setNotifications] = useState(initialNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40 bg-background/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed top-16 right-4 w-96 max-h-[calc(100vh-6rem)] z-50 glass-card rounded-xl border border-border/50 shadow-2xl animate-slide-in-right overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/30">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <Badge className="h-5 min-w-5 px-1.5 bg-primary text-primary-foreground text-[10px]">
                {unreadCount}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-muted-foreground hover:text-foreground"
                onClick={markAllAsRead}
              >
                Mark all read
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Notifications list */}
        <div className="max-h-[400px] overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="h-8 w-8 text-muted-foreground mx-auto mb-2 opacity-50" />
              <p className="text-sm text-muted-foreground">No notifications</p>
            </div>
          ) : (
            <div className="divide-y divide-border/30">
              {notifications.map((notification, index) => {
                const config = typeConfig[notification.type]
                const TypeIcon = config.icon

                return (
                  <div
                    key={notification.id}
                    className={cn(
                      "p-4 transition-all duration-200 hover:bg-secondary/30 group animate-slide-up cursor-pointer",
                      !notification.read && "bg-secondary/20"
                    )}
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex gap-3">
                      <div className={cn("p-2 rounded-lg shrink-0", config.bg)}>
                        <TypeIcon className={cn("h-4 w-4", config.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className={cn(
                              "text-sm text-foreground",
                              !notification.read && "font-medium"
                            )}>
                              {notification.title}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteNotification(notification.id)
                            }}
                            className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/10 transition-all"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] text-muted-foreground">
                            {notification.time}
                          </span>
                          {!notification.read && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-border/30">
          <Button
            variant="ghost"
            className="w-full justify-center text-sm text-primary hover:text-primary hover:bg-primary/5"
          >
            View all notifications
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </>
  )
}
