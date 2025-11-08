'use client'

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User, ArrowRight, Check, X } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'
import { useSwapRequests } from '@/hooks/useEvents'

export default function IncomingRequestCard({ request }) {
    const { responseSwap } = useSwapRequests()

    const pending = request.status === 'PENDING'
    const handleAccept = async () => {
        await responseSwap.mutateAsync({
            swapId: request._id,
            accept: 'true',
        })
    }

    const handleReject = async () => {
        await responseSwap.mutateAsync({
            swapId: request._id,
            accept: 'false',
        })
    }

    const getStatusVariant = () => {
        switch (request.status) {
            case 'ACCEPTED':
                return 'success'
            case 'REJECTED':
                return 'destructive'
            default:
                return 'secondary'
        }
    }

    const getStatusColor = () => {
        switch (request.status) {
            case 'ACCEPTED':
                return 'bg-green-500 hover:bg-green-600'
            case 'REJECTED':
                return ''
            default:
                return 'bg-yellow-500 hover:bg-yellow-600'
        }
    }

    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">Swap Request</CardTitle>
                    <Badge variant={getStatusVariant()} className={getStatusColor()}>{request.status}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>From: <span className="font-medium text-foreground">{request.requester?.userName}</span></span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* They want your slot */}
                    <div className="space-y-2 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">They Want</p>
                        <div className="space-y-1">
                            <p className="font-medium text-sm">{request.theirSlot?.title}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {formatDate(request.theirSlot?.viewStartTime)}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formatTime(request.theirSlot?.viewStartTime)} - {formatTime(request.theirSlot?.viewEndTime)}
                            </div>
                        </div>
                    </div>

                    {/* They offer their slot */}
                    <div className="space-y-2 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">They Offer</p>
                        <div className="space-y-1">
                            <p className="font-medium text-sm">{request.mySlot?.title}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Calendar className="h-3 w-3" />
                                {formatDate(request.mySlot?.viewStartTime)}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formatTime(request.mySlot?.viewStartTime)} - {formatTime(request.mySlot?.viewEndTime)}
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
            {
                pending && pending ? (
                    <CardFooter className="gap-2">
                        <Button
                            onClick={handleReject}
                            variant="outline"
                            className="flex-1 gap-2 text-red-600 hover:bg-red-700 hover:text-white"
                            disabled={responseSwap.isPending}
                        >
                            <X className="h-4 w-4" />
                            Reject
                        </Button>
                        <Button
                            onClick={handleAccept}
                            variant={'outline'}
                            className="flex-1 gap-2 text-green-600 hover:bg-green-700 hover:text-white"
                            disabled={responseSwap.isPending}
                        >
                            <Check className="h-4 w-4" />
                            Accept
                        </Button>
                    </CardFooter>
                ) : (
                    <CardFooter className="gap-2">
                        <p>You have {request.status === 'ACCEPTED' ? 'accepted' : 'rejected'} this request</p>
                    </CardFooter>
                )
            }
        </Card>
    )
}
