'use client'

import { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Calendar, Clock, MoreVertical, Pencil, Trash2, ArrowLeftRight, X } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'
import { useEvents } from '@/hooks/useEvents'
import EditEventDialog from '@/components/dashboard/EditEventDialog'

export default function EventCard({ event }) {
    const { enableSwap, disableSwap, deleteEvent } = useEvents()
    const [isEditOpen, setIsEditOpen] = useState(false)

    const isSwappable = event.status === 'SWAPPABLE'
    const isBusy = event.status === 'BUSY'

    const handleToggleSwap = () => {
        if (isSwappable) {
            disableSwap.mutate(event._id)
        } else {
            enableSwap.mutate(event._id)
        }
    }

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this event?')) {
            deleteEvent.mutate(event._id)
        }
    }

    return (
        <>
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                            <CardTitle className="text-lg">{event.title}</CardTitle>
                            {event.description && (
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {event.description}
                                </p>
                            )}
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={handleToggleSwap}
                                    className={isSwappable ? 'text-orange-600' : 'text-green-600'}
                                >
                                    {isSwappable ? (
                                        <>
                                            <X className="mr-2 h-4 w-4" />
                                            Disable Swap
                                        </>
                                    ) : (
                                        <>
                                            <ArrowLeftRight className="mr-2 h-4 w-4" />
                                            Make Swappable
                                        </>
                                    )}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleDelete} className="text-red-600">
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardHeader>
                <CardContent className="pb-3">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(event.startTime)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>
                                {formatTime(event.startTime)} - {formatTime(event.endTime)}
                            </span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="pt-0">
                    <Badge
                        variant={isSwappable ? 'default' : 'secondary'}
                        className={isSwappable ? 'bg-green-500 hover:bg-green-600' : ''}
                    >
                        {event.status}
                    </Badge>
                </CardFooter>
            </Card>

            <EditEventDialog
                event={event}
                open={isEditOpen}
                onOpenChange={setIsEditOpen}
            />
        </>
    )
}