import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import Providers from '@/app/providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'SlotSwapper - Smart Event Management',
  description: 'Swap your calendar events with ease',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}