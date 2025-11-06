'use client'

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User, ArrowRight, Check, X } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'
import { useSwapRequests } from '@/hooks/useEvents'

export default function IncomingRequestCard({ request }) {
    const { responseSwap } = useSwapRequests()

    const handleAccept = async () => {
        await responseSwap.mutateAsync({
            swapId: request._id,
            response: 'accepted',
        })
    }

    const handleReject = async () => {
        await responseSwap.mutateAsync({
            swapId: request._id,
            response: 'rejected',
        })
    }

    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">Swap Request</CardTitle>
                    <Badge variant="outline">{request.status}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>From: <span className="font-medium text-foreground">{request.requester?.username}</span></span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* They want your slot */}
                    <div className="space-y-2 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">They Want</p>
                        <div className="space-y-1">
                            <p className="font-medium text-sm">{request.requestedSlot?.title}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {formatDate(request.requestedSlot?.startTime)}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formatTime(request.requestedSlot?.startTime)} - {formatTime(request.requestedSlot?.endTime)}
                            </div>
                        </div>
                    </div>

                    {/* They offer their slot */}
                    <div className="space-y-2 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">They Offer</p>
                        <div className="space-y-1">
                            <p className="font-medium text-sm">{request.offeredSlot?.title}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {formatDate(request.offeredSlot?.startTime)}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formatTime(request.offeredSlot?.startTime)} - {formatTime(request.offeredSlot?.endTime)}
                            </div>
                        </div>
                    </div>
                </div>

                {request.offeredSlot?.description && (
                    <div className="text-sm text-muted-foreground">
                        <p className="font-medium mb-1">Description:</p>
                        <p>{request.offeredSlot.description}</p>
                    </div>
                )}
            </CardContent>
            <CardFooter className="gap-2">
                <Button
                    onClick={handleReject}
                    variant="outline"
                    className="flex-1 gap-2 text-red-600 hover:text-red-700"
                    disabled={responseSwap.isPending}
                >
                    <X className="h-4 w-4" />
                    Reject
                </Button>
                <Button
                    onClick={handleAccept}
                    className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
                    disabled={responseSwap.isPending}
                >
                    <Check className="h-4 w-4" />
                    Accept
                </Button>
            </CardFooter>
        </Card>
    )
}
