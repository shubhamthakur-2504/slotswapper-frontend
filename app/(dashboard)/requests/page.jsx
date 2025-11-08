'use client'

import { useIncomingSwaps, useOutgoingSwaps } from '@/hooks/useEvents'
import IncomingRequestCard from '@/components/requests/IncomingRequestCard'
import OutgoingRequestCard from '@/components/requests/OutgoingRequestCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Bell, Send, Loader2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

export default function RequestsPage() {
  const { swaps: incomingRequests, isLoading: incomingLoading } = useIncomingSwaps()
  const { swaps: outgoingRequests, isLoading: outgoingLoading } = useOutgoingSwaps()
  const  isLoading = incomingLoading || outgoingLoading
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
        <h1 className="text-3xl font-bold">Swap Requests</h1>
        <p className="text-muted-foreground mt-1">
          Manage incoming and outgoing swap requests
        </p>
      </div>

      <Tabs defaultValue="incoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="incoming" className="gap-2 hover:cursor-pointer hover:border-neutral-700">
            <Bell className="h-4 w-4" />
            Incoming
            {incomingRequests.length > 0 && (
              <span className="ml-1 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                {incomingRequests.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="outgoing" className="gap-2 hover:cursor-pointer hover:border-neutral-700">
            <Send className="h-4 w-4" />
            Outgoing
            {outgoingRequests.length > 0 && (
              <span className="ml-1 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                {outgoingRequests.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="incoming" className="space-y-4">
          {incomingRequests.length === 0 ? (
            <Alert>
              <Bell className="h-4 w-4" />
              <AlertDescription>
                No incoming swap requests at the moment.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {incomingRequests.map((request) => (
                <IncomingRequestCard key={request._id} request={request} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="outgoing" className="space-y-4">
          {outgoingRequests.length === 0 ? (
            <Alert>
              <Send className="h-4 w-4" />
              <AlertDescription>
                You haven&apos;t sent any swap requests yet.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {outgoingRequests.map((request) => (
                <OutgoingRequestCard key={request._id} request={request} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}