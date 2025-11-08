'use client'

import { useSwappableSlots } from '@/hooks/useEvents'
import SwappableSlotCard from '@/components/marketplace/SwappableSlotCard'
import { ArrowLeftRight, Loader2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function MarketplacePage() {
  const { slots, isLoading } = useSwappableSlots()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Marketplace</h1>
        <p className="text-muted-foreground mt-1">
          Browse and request swaps for available time slots
        </p>
      </div>

      {slots.length === 0 ? (
        <Alert>
          <ArrowLeftRight className="h-4 w-4" />
          <AlertDescription>
            No swappable slots available at the moment. Check back later!
          </AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold">Available Slots</h2>
            <span className="text-sm text-muted-foreground">
              ({slots.length} {slots.length === 1 ? 'slot' : 'slots'})
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {slots.map((slot) => (
              <SwappableSlotCard key={slot._id} slot={slot} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}