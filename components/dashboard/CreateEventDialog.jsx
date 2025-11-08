'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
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
import { Plus, Loader2 } from 'lucide-react'
import { useEvents } from '@/hooks/useEvents'

export default function CreateEventDialog() {
    const { createEvent } = useEvents()
    const [open, setOpen] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        startTime: '',
        endTime: '',
        status: 'BUSY',
    })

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
            await createEvent.mutateAsync(formData)
            setOpen(false)
            setFormData({
                title: '',
                startTime: '',
                endTime: '',
                status: 'BUSY',
            })
        } catch (error) {
            // Error handled by mutation
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2 hover:cursor-pointer hover:bg-yellow-50 hover:text-zinc-800">
                    <Plus className="h-4 w-4" />
                    Create Event
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] backdrop-blur-md">
                <DialogHeader>
                    <DialogTitle>Create New Event</DialogTitle>
                    <DialogDescription>
                        Add a new event to your calendar. You can make it swappable later.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Team Meeting"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="startTime">Start Time *</Label>
                                <Input
                                    id="startTime"
                                    type="datetime-local"
                                    value={formData.startTime}
                                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                                    ref={inputRefStart}
                                    onClick={() => handleInputClick(inputRefStart)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="endTime">End Time *</Label>
                                <Input
                                    id="endTime"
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
                            <Label htmlFor="status">Status</Label>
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
                        <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={createEvent.isPending} className={'hover:bg-red-500  hover:text-white'}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={createEvent.isPending} className='hover:bg-green-500 hover:text-zinc-800'>
                            {createEvent.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Create Event
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}