'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { eventApi, swapApi } from '@/lib/auth'
import { toast } from 'sonner'

export function useEvents() {
    const queryClient = useQueryClient()

    const { data: events = [], isLoading } = useQuery({
        queryKey: ['events'],
        queryFn: eventApi.getEvents,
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
        mutationFn: ({ swapId, response }) => swapApi.responseSwap(swapId, response),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries(['events'])
            queryClient.invalidateQueries(['swappable-slots'])
            toast.success('Success', {
                description: `Swap request ${variables.response === 'accepted' ? 'accepted' : 'rejected'}`,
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