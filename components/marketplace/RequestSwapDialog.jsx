'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Clock, Loader2 } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'
import { useEvents, useSwapRequests } from '@/hooks/useEvents'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function RequestSwapDialog({ targetSlot, open, onOpenChange }) {
    const { events } = useEvents()
    const { requestSwap } = useSwapRequests()
    const [selectedEventId, setSelectedEventId] = useState('')
    
    const swappableEvents = events.filter(event => event.status === 'SWAPPABLE')

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!selectedEventId) return
        
        try {
            await requestSwap.mutateAsync({
                eventId: selectedEventId,
                targetEventId: targetSlot._id,
            })
            onOpenChange(false)
            setSelectedEventId('')
        } catch (error) {
            // Error handled by mutation
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto backdrop-blur-md">
                <DialogHeader>
                    <DialogTitle>Request Swap</DialogTitle>
                    <DialogDescription>
                        Select one of your swappable slots to offer in exchange
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    <div className="bg-muted p-4 rounded-lg">
                        <h4 className="font-medium mb-2">You are requesting:</h4>
                        <p className="text-sm font-semibold">{targetSlot.title}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {formatDate(targetSlot.startTime)}
                            </div>
                            <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatTime(targetSlot.startTime)} - {formatTime(targetSlot.endTime)}
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-3">
                            <Label>Select your slot to offer:</Label>

                            {swappableEvents.length === 0 ? (
                                <Alert>
                                    <AlertDescription>
                                        You don't have any swappable slots. Please make one of your events swappable first.
                                    </AlertDescription>
                                </Alert>
                            ) : (
                                <RadioGroup value={selectedEventId} onValueChange={setSelectedEventId}>
                                    <div className="space-y-2">
                                        {swappableEvents.map((event) => (
                                            <Card key={event._id} className="cursor-pointer hover:bg-accent">
                                                <CardContent className="p-4">
                                                    <div className="flex items-start gap-3">
                                                        <RadioGroupItem value={event._id} id={event._id} className="mt-1" />
                                                        <Label htmlFor={event._id} className="flex-1 cursor-pointer">
                                                            <div className="space-y-1">
                                                                <p className="font-medium">{event.title}</p>
                                                                {event.description && (
                                                                    <p className="text-sm text-muted-foreground line-clamp-1">
                                                                        {event.description}
                                                                    </p>
                                                                )}
                                                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                                    <div className="flex items-center gap-1">
                                                                        <Calendar className="h-3 w-3" />
                                                                        {formatDate(event.startTime)}
                                                                    </div>
                                                                    <div className="flex items-center gap-1">
                                                                        <Clock className="h-3 w-3" />
                                                                        {formatTime(event.startTime)} - {formatTime(event.endTime)}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </Label>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </RadioGroup>
                            )}
                        </div>

                        <DialogFooter>
                            <Button type="button" disabled={requestSwap.isPending} className={'hover:bg-red-500'} variant="outline" onClick={() => onOpenChange(false)}>
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={!selectedEventId || requestSwap.isPending}
                                className={'hover:bg-green-500'}
                            >
                                {requestSwap.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Send Request
                            </Button>
                        </DialogFooter>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    )
}