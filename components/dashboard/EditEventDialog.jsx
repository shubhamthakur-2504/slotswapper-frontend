'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Loader2 } from 'lucide-react'
import { useEvents } from '@/hooks/useEvents'

export default function EditEventDialog({ event, open, onOpenChange }) {
    const { updateEvent } = useEvents()
    const [formData, setFormData] = useState({
        title: '',
        startTime: '',
        endTime: '',
        status: 'BUSY',
    })

    useEffect(() => {
        if (event) {
            setFormData({
                title: event.title || '',
                startTime: event.startTime ? new Date(event.startTime) : '',
                endTime: event.endTime ? new Date(event.endTime) : '',
                status: event.status || 'BUSY',
            })
        }
    }, [event])
     const inputRefStart = useRef(null)
        const inputRefEnd = useRef(null)
        const handleInputClick = (inputRef) => {
        if (inputRef.current) {
          inputRef.current.showPicker() 
        }
      }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            formData.startTime = new Date(formData.startTime).toISOString()
            formData.endTime = new Date(formData.endTime).toISOString()
            await updateEvent.mutateAsync({
                eventId: event._id,
                data: formData,
            })
            onOpenChange(false)
        } catch (error) {
            // Error handled by mutation
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] backdrop-blur-md">
                <DialogHeader>
                    <DialogTitle>Edit Event</DialogTitle>
                    <DialogDescription>
                        Make changes to your event. Click save when you're done.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="edit-title">Title *</Label>
                            <Input
                                id="edit-title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Team Meeting"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="edit-startTime">Start Time *</Label>
                                <Input
                                    id="edit-startTime"
                                    type="datetime-local"
                                    value={formData.startTime}
                                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                    ref={inputRefStart}
                                    onClick={() => handleInputClick(inputRefStart)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="edit-endTime">End Time *</Label>
                                <Input
                                    id="edit-endTime"
                                    type="datetime-local"
                                    value={formData.endTime}
                                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                                    ref={inputRefEnd}
                                    onClick={() => handleInputClick(inputRefEnd)}
                                    required
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="edit-status">Status</Label>
                            <Select
                                value={formData.status}
                                onValueChange={(value) => setFormData({ ...formData, status: value })}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="BUSY">Busy</SelectItem>
                                    <SelectItem value="SWAPPABLE">Swappable</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={updateEvent.isPending}>
                            {updateEvent.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}