import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Relyr - Car Ownership, Enabled',
  description: 'The platform that fixes everything broken about buying cars in Nigeria - from finding it to financing it to driving it home.',
  keywords: ['car buying Nigeria', 'car financing', 'verified cars', 'trade-in', 'Lagos cars', 'Abuja cars'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
