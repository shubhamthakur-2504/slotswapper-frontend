'use client'

import { useEvents } from '@/hooks/useEvents'
import EventCard from '@/components/dashboard/EventCard'
import CreateEventDialog from '@/components/dashboard/CreateEventDialog'
import { Calendar, Loader2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function DashboardPage() {
  const { events, isLoading } = useEvents()
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }
  let busyEvents = []
  let swappableEvents = []
  let completedEvents = []
  
  if(events.length > 0){
    busyEvents = events.filter((event) => event.status === 'BUSY')
    swappableEvents = events.filter((event) => event.status === 'SWAPPABLE' || event.status === 'SWAP_PENDING')
    completedEvents = events.filter((event) => event.status === 'COMPLETED')
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Calendar</h1>
          <p className="text-muted-foreground mt-1">
            Manage your events and make them swappable
          </p>
        </div>
        <CreateEventDialog />
      </div>

      {events.length === 0 ? (
        <Alert>
          <Calendar className="h-4 w-4" />
          <AlertDescription>
            You don&apos;t have any events yet. Create your first event to get started!
          </AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-6">
          {swappableEvents.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-green-500" />
                <h2 className="text-xl font-semibold">Swappable Events</h2>
                <span className="text-sm text-muted-foreground">
                  ({swappableEvents.length})
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {swappableEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </div>
          )}

          {busyEvents.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-yellow-500" />
                <h2 className="text-xl font-semibold">Busy Events</h2>
                <span className="text-sm text-muted-foreground">
                  ({busyEvents.length})
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {busyEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </div>
          )}

          {completedEvents.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-red-500" />
                <h2 className="text-xl font-semibold">Completed Events</h2>
                <span className="text-sm text-muted-foreground">
                  ({completedEvents.length})
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {completedEvents.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>
            </div>
          )

          }
        </div>
      )}
    </div>
  )
}