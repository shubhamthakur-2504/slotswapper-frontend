'use client'

import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User, ArrowLeftRight } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'
import RequestSwapDialog from '@/components/marketplace/RequestSwapDialog'

export default function SwappableSlotCard({ slot }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    
    return (
        <>
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                            <CardTitle className="text-lg">{slot.title}</CardTitle>
                            {slot.description && (
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {slot.description}
                                </p>
                            )}
                        </div>
                        <Badge className="bg-green-500 hover:bg-green-600">
                            SWAPPABLE
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="h-4 w-4" />
                            <span className="font-medium">{slot.owner?.userName || 'Unknown User'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(slot.startTime)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>
                                {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                            </span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button
                        onClick={() => setIsDialogOpen(true)}
                        className="w-full gap-2 hover:bg-green-500"
                    >
                        <ArrowLeftRight className="h-4 w-4" />
                        Request Swap
                    </Button>
                </CardFooter>
            </Card>

            <RequestSwapDialog
                targetSlot={slot}
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
            />
        </>
    )
}
