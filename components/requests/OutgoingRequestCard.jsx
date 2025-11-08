'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User, ArrowRight } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'

export default function OutgoingRequestCard({ request }) {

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
                    <Badge
                        variant={getStatusVariant()}
                        className={getStatusColor()}
                    >
                        {request.status.toUpperCase()}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>To: <span className="font-medium text-foreground">{request.responder?.userName}</span></span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* You offered */}
                    <div className="space-y-2 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">You Offered</p>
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

                    {/* You requested */}
                    <div className="space-y-2 p-3 bg-muted rounded-lg">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">You Requested</p>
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
                </div>

                {request.status === 'PENDING' && (
                    <p className="text-sm text-muted-foreground italic">
                        Waiting for {request.responder?.userName} to respond...
                    </p>
                )}
                {request.status === 'ACCEPTED' && (
                    <p className="text-sm text-green-600 font-medium">
                        ✓ Swap accepted! Check your dashboard for updated events.
                    </p>
                )}
                {request.status === 'REJECTED' && (
                    <p className="text-sm text-red-600 font-medium">
                        ✗ Swap was declined.
                    </p>
                )}
            </CardContent>
        </Card>
    )
}