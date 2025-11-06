'use client'

import { useAuth } from '@/hooks/useAuth'
import RegisterForm from '@/components/auth/RegisterForm'
import { Loader2, Calendar } from 'lucide-react'

export default function RegisterPage() {
    const { isLoading } = useAuth(false)

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-primary p-3 rounded-full">
                            <Calendar className="h-8 w-8 text-primary-foreground" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold">CalendarSwap</h1>
                    <p className="text-muted-foreground mt-2">
                        Create your account to get started
                    </p>
                </div>
                <RegisterForm />
            </div>
        </div>
    )
}
