"use client"

import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia } from "@/components/ui/empty"
import { Button } from "@/components/ui/button"
import {
  FileText,
  Users,
  MapPin,
  BarChart3,
  Plus,
  Search,
  RefreshCw,
  MessageSquare,
  AlertCircle,
  CheckCircle2
} from "lucide-react"

export function EmptyRequests({ onCreateRequest }: { onCreateRequest?: () => void }) {
  return (
    <Empty className="py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <FileText className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No requests yet</EmptyTitle>
        <EmptyDescription>
          Start by creating your first resource request. We'll help connect you with available NGOs and volunteers.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onCreateRequest} className="gap-2">
          <Plus className="h-4 w-4" />
          Create Request
        </Button>
      </EmptyContent>
    </Empty>
  )
}

export function EmptyVolunteers({ onInviteVolunteer }: { onInviteVolunteer?: () => void }) {
  return (
    <Empty className="py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-accent/10 text-accent">
          <Users className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No volunteers available</EmptyTitle>
        <EmptyDescription>
          Expand your network by inviting volunteers to join your organization and help with resource distribution.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onInviteVolunteer} variant="outline" className="gap-2">
          <Plus className="h-4 w-4" />
          Invite Volunteers
        </Button>
      </EmptyContent>
    </Empty>
  )
}

export function EmptyAnalytics() {
  return (
    <Empty className="py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <BarChart3 className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No data available</EmptyTitle>
        <EmptyDescription>
          Analytics will appear here once you start processing requests and managing resources.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <p className="text-xs text-muted-foreground">
          Data will be available after your first activities
        </p>
      </EmptyContent>
    </Empty>
  )
}

export function EmptyMap() {
  return (
    <Empty className="py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-accent/10 text-accent">
          <MapPin className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No locations to display</EmptyTitle>
        <EmptyDescription>
          Map data will appear once requests and resources are geographically distributed.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export function EmptySearch({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <Empty className="py-8">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-muted">
          <Search className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          We couldn't find any results for "{query}". Try adjusting your search terms.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onClear} variant="outline" size="sm">
          Clear Search
        </Button>
      </EmptyContent>
    </Empty>
  )
}

export function EmptyNotifications({ onRefresh }: { onRefresh?: () => void }) {
  return (
    <Empty className="py-8">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-primary/10 text-primary">
          <CheckCircle2 className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>All caught up!</EmptyTitle>
        <EmptyDescription>
          You have no new notifications. We'll notify you when there's something important.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onRefresh} variant="outline" size="sm" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </EmptyContent>
    </Empty>
  )
}

export function EmptyMessages() {
  return (
    <Empty className="py-8">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-accent/10 text-accent">
          <MessageSquare className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>No messages yet</EmptyTitle>
        <EmptyDescription>
          Start a conversation with NGOs, volunteers, or other organizations.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export function EmptyError({ onRetry }: { onRetry?: () => void }) {
  return (
    <Empty className="py-8">
      <EmptyHeader>
        <EmptyMedia variant="icon" className="bg-destructive/10 text-destructive">
          <AlertCircle className="h-6 w-6" />
        </EmptyMedia>
        <EmptyTitle>Something went wrong</EmptyTitle>
        <EmptyDescription>
          We encountered an error while loading this content. Please try again.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onRetry} variant="outline" size="sm" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      </EmptyContent>
    </Empty>
  )
}