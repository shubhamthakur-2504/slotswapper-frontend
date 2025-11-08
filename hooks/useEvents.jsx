'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { eventApi, swapApi } from '@/lib/auth'
import { toast } from 'sonner'

export function useEvents() {
    const queryClient = useQueryClient()

    const { data: events = [], isLoading } = useQuery({
        queryKey: ['events'],
        queryFn: eventApi.getEvents,
        select: (data) => {
            if (!data) return []
            return data.map(event => ({
                ...event,
                viewStartTime: new Date(event.startTime),
                viewEndTime: new Date(event.endTime)
            }))
        },
        refetchOnWindowFocus: false,
    })

    const createEvent = useMutation({
        mutationFn: eventApi.createEvent,
        onSuccess: () => {
            queryClient.invalidateQueries(['events'])
            toast.success('Success', {
                description: 'Event created successfully',
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to create event',
            })
        },
    })

    const updateEvent = useMutation({
        mutationFn: ({ eventId, data }) => eventApi.updateEvent(eventId, data),
        onSuccess: () => {
            queryClient.invalidateQueries(['events'])
            toast.success('Success', {
                description: 'Event updated successfully',
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to update event',
            })
        },
    })

    const deleteEvent = useMutation({
        mutationFn: eventApi.deleteEvent,
        onSuccess: () => {
            queryClient.invalidateQueries(['events'])
            toast.success('Success', {
                description: 'Event deleted successfully',
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to delete event',
            })
        },
    })

    const enableSwap = useMutation({
        mutationFn: eventApi.enableSwap,
        onSuccess: () => {
            queryClient.invalidateQueries(['events'])
            toast.success('Success', {
                description: 'Event is now swappable',
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to enable swap',
            })
        },
    })

    const disableSwap = useMutation({
        mutationFn: eventApi.disableSwap,
        onSuccess: () => {
            queryClient.invalidateQueries(['events'])
            toast.success('Success', {
                description: 'Event is no longer swappable',
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to disable swap',
            })
        },
    })

    return {
        events,
        isLoading,
        createEvent,
        updateEvent,
        deleteEvent,
        enableSwap,
        disableSwap,
    }
}

export function useSwappableSlots() {
    const { data: slots = [], isLoading } = useQuery({
        queryKey: ['swappable-slots'],
        queryFn: swapApi.getSwappableSlots,
        select: (data) => data.map(slot => ({ ...slot, viewStartTime: new Date(slot.startTime), viewEndTime: new Date(slot.endTime) })),
        refetchOnWindowFocus: false,
    })

    return { slots, isLoading }
}

export function useSwapRequests() {
    const queryClient = useQueryClient()

    const requestSwap = useMutation({
        mutationFn: swapApi.requestSwap,
        onSuccess: () => {
            queryClient.invalidateQueries(['swappable-slots'])
            queryClient.invalidateQueries(['events'])
            toast.success('Success', {
                description: 'Swap request sent successfully',
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to send swap request',
            })
        },
    })

    const responseSwap = useMutation({
        mutationFn: ({ swapId, accept }) => swapApi.responseSwap(swapId, {accept:accept}),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries(['events'])
            queryClient.invalidateQueries(['swappable-slots'])
            toast.success('Success', {
                description: `Swap request ${variables.accept === 'true' ? 'accepted' : 'rejected'}`,
            })
        },
        onError: (error) => {
            toast.error('Error', {
                description: error.response?.data?.message || 'Failed to respond to swap',
            })
        },
    })

    return {
        requestSwap,
        responseSwap,
    }
}

export function useIncomingSwaps() {
    const { data: swaps = [], isLoading } = useQuery({
        queryKey: ['incoming-swaps'],
        queryFn: swapApi.getIncomingSwaps,
        select: (data) => {
            if (!Array.isArray(data)) return []

            return data.map(swap => ({
                ...swap,
                mySlot: {
                    ...swap.mySlot,
                    viewStartTime: new Date(swap.mySlot.startTime),
                    viewEndTime: new Date(swap.mySlot.endTime)
                },
                
                theirSlot: {
                    ...swap.theirSlot,
                    viewStartTime: new Date(swap.theirSlot.startTime),
                    viewEndTime: new Date(swap.theirSlot.endTime)
                }
            }))
        },
        refetchOnWindowFocus: false,
    })

    return { swaps, isLoading }
}

export function useOutgoingSwaps() {
    const { data: swaps = [], isLoading } = useQuery({
        queryKey: ['outgoing-swaps'],
        queryFn: swapApi.getOutgoingSwaps,
        select: (data) => {
            if (!Array.isArray(data)) return []

            return data.map(swap => ({
                ...swap,
                mySlot: {
                    ...swap.mySlot,
                    viewStartTime: new Date(swap.mySlot.startTime),
                    viewEndTime: new Date(swap.mySlot.endTime)
                },

                theirSlot: {
                    ...swap.theirSlot,
                    viewStartTime: new Date(swap.theirSlot.startTime),
                    viewEndTime: new Date(swap.theirSlot.endTime)
                }
            }))
        },
        refetchOnWindowFocus: false,
    })
    return { swaps, isLoading }
}