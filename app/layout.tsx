import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Crypto Dashboard | Real-time Portfolio Tracker',
  description: 'Track your crypto portfolio, monitor prices, and analyze on-chain data',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-crypto-dark text-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}
