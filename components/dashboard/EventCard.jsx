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

    const isSwappable = event.status === 'SWAPPABLE' || event.status === 'SWAP_PENDING'
    const isBusy = event.status === 'BUSY'
    const isComplete = event.status === 'COMPLETED'
    let className = ''
    let varient = 'default'
    if (isSwappable){
        className = 'bg-green-500 hover:bg-green-600 hover:cursor-pointer'
        varient = 'primary'
    }else if (isBusy){
        className = 'bg-yellow-500 hover:bg-yellow-600 hover:cursor-pointer'
        varient = 'secondary'
    }else {
        className = 'bg-red-500 hover:bg-red-600 hover:cursor-pointer'
        varient = 'destructive'
    }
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
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 hover:cursor-pointer">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className={'backdrop-blur-md'}>
                                {!isComplete && (
                                    <DropdownMenuItem onClick={() => setIsEditOpen(true)} className="hover:cursor-pointer hover:bg-zinc-900">
                                        <Pencil className="mr-2 h-4 w-4" />
                                        Edit
                                    </DropdownMenuItem>
                                )}
                                {!isComplete && (
                                    <DropdownMenuItem
                                        onClick={handleToggleSwap}
                                        className={isSwappable ? 'text-orange-600 hover:cursor-pointer hover:bg-zinc-900' : 'text-green-600 hover:cursor-pointer hover:bg-zinc-900'}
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
                                )}
                                <DropdownMenuItem onClick={handleDelete} className="text-red-600 hover:cursor-pointer hover:bg-zinc-900">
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
                            <span>{formatDate(event.viewStartTime)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>
                                {formatTime(event.viewStartTime)} - {formatTime(event.viewEndTime)}
                            </span>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="pt-0">
                    <Badge
                        variant={varient}
                        className={className}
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