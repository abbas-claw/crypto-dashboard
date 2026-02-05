import Link from 'next/link'
import { Wallet, TrendingUp, BarChart3, Bell, Settings, Search } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-crypto-border sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-crypto-green to-blue-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">CryptoDash</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-white hover:text-crypto-green transition-colors">Dashboard</Link>
            <Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</Link>
            <Link href="/analytics" className="text-gray-400 hover:text-white transition-colors">Analytics</Link>
            <Link href="/watchlist" className="text-gray-400 hover:text-white transition-colors">Watchlist</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search tokens..."
                className="crypto-input pl-10 w-64"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            </div>
            <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-crypto-red rounded-full"></span>
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="crypto-btn flex items-center space-x-2">
              <Wallet className="w-4 h-4" />
              <span>Connect</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
