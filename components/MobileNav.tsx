'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, TrendingUp, PieChart, Wallet, Eye, Settings } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Dashboard', icon: TrendingUp },
  { href: '/portfolio', label: 'Portfolio', icon: Wallet },
  { href: '/analytics', label: 'Analytics', icon: PieChart },
  { href: '/watchlist', label: 'Watchlist', icon: Eye },
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 glass border-b border-crypto-border">
        <div className="flex items-center justify-between h-14 px-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-crypto-green to-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">CryptoDash</span>
          </Link>
          <button 
            onClick={() => setOpen(!open)}
            className="p-2 text-gray-400 hover:text-white"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/60" onClick={() => setOpen(false)}>
          <nav 
            className="absolute top-14 left-0 right-0 bg-crypto-dark border-b border-crypto-border p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      active 
                        ? 'bg-crypto-green/20 text-crypto-green' 
                        : 'text-gray-400 hover:bg-crypto-dark hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
            <div className="mt-6 pt-6 border-t border-crypto-border">
              <button className="flex items-center space-x-3 p-3 text-gray-400 hover:text-white w-full">
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Bottom Nav (optional alternative) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass border-t border-crypto-border z-50">
        <div className="flex justify-around py-2">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center p-2 px-4 rounded-lg transition-colors ${
                  active 
                    ? 'text-crypto-green' 
                    : 'text-gray-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
