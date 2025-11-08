'use client'

import { useAuth } from '@/hooks/useAuth'
import Navbar from '@/components/shared/Navbar'
import { Loader2 } from 'lucide-react'

export default function DashboardLayout({ children }) {
    const { isLoading } = useAuth(true)

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    )
}