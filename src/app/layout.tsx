import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JuaPower - Smart Solar Calculator for Kenya',
  description: 'Calculate your off-grid solar requirements and connect with trusted installers in Kenya. Save money with clean, renewable energy.',
  keywords: ['solar', 'Kenya', 'off-grid', 'solar calculator', 'renewable energy', 'KPLC alternative'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-solar-50">
          {children}
        </div>
      </body>
    </html>
  )
}
