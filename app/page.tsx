import Link from 'next/link'
import { Wallet, TrendingUp, BarChart3, Bell, Settings, Search } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-crypto-dark">
      {/* Header */}
      <header className="border-b border-crypto-border sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-crypto-green to-blue-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">CryptoDash</span>
              </div>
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Portfolio Summary */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Portfolio Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="crypto-card rounded-xl p-6">
              <p className="text-gray-400 text-sm">Total Balance</p>
              <p className="text-3xl font-bold mt-1">$24,521.89</p>
              <p className="text-crypto-green text-sm mt-2 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +$1,234.56 (5.3%)
              </p>
            </div>
            <div className="crypto-card rounded-xl p-6">
              <p className="text-gray-400 text-sm">24h Volume</p>
              <p className="text-3xl font-bold mt-1">$3,456.78</p>
              <p className="text-gray-400 text-sm mt-2">Trading activity</p>
            </div>
            <div className="crypto-card rounded-xl p-6">
              <p className="text-gray-400 text-sm">Total P&L</p>
              <p className="text-3xl font-bold mt-1 text-crypto-green">+$4,521.89</p>
              <p className="text-gray-400 text-sm mt-2">All time</p>
            </div>
            <div className="crypto-card rounded-xl p-6">
              <p className="text-gray-400 text-sm">Best Performer</p>
              <p className="text-3xl font-bold mt-1">SOL</p>
              <p className="text-crypto-green text-sm mt-2 flex items-center">
                +18.5% this week
              </p>
            </div>
          </div>
        </section>

        {/* Price Grid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Live Prices</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4" id="price-grid">
            {/* Prices will be loaded here */}
            <div className="crypto-card rounded-xl p-4 skeleton h-28"></div>
            <div className="crypto-card rounded-xl p-4 skeleton h-28"></div>
            <div className="crypto-card rounded-xl p-4 skeleton h-28"></div>
            <div className="crypto-card rounded-xl p-4 skeleton h-28"></div>
            <div className="crypto-card rounded-xl p-4 skeleton h-28"></div>
            <div className="crypto-card rounded-xl p-4 skeleton h-28"></div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Portfolio Holdings */}
          <div className="lg:col-span-2 crypto-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Holdings</h3>
              <button className="text-crypto-green text-sm hover:underline">View All</button>
            </div>
            <div className="space-y-4" id="holdings-list">
              <div className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark skeleton h-16"></div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark skeleton h-16"></div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark skeleton h-16"></div>
            </div>
          </div>

          {/* Watchlist */}
          <div className="crypto-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Watchlist</h3>
              <button className="text-crypto-green text-sm hover:underline">+ Add</button>
            </div>
            <div className="space-y-3" id="watchlist">
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
            </div>
          </div>
        </div>

        {/* Trending & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Trending Tokens */}
          <div className="crypto-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Trending</h3>
              <span className="text-gray-400 text-sm">Last 24h</span>
            </div>
            <div className="space-y-3" id="trending-list">
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
              <div className="flex items-center justify-between p-2 rounded-lg skeleton h-12"></div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="crypto-card rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="crypto-btn-secondary rounded-lg p-4 flex flex-col items-center space-y-2">
                <BarChart3 className="w-6 h-6" />
                <span>Portfolio</span>
              </button>
              <button className="crypto-btn-secondary rounded-lg p-4 flex flex-col items-center space-y-2">
                <TrendingUp className="w-6 h-6" />
                <span>Trade</span>
              </button>
              <button className="crypto-btn-secondary rounded-lg p-4 flex flex-col items-center space-y-2">
                <Wallet className="w-6 h-6" />
                <span>Deposit</span>
              </button>
              <button className="crypto-btn-secondary rounded-lg p-4 flex flex-col items-center space-y-2">
                <Bell className="w-6 h-6" />
                <span>Alerts</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-crypto-border mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
          <p>Built with Next.js, Tailwind CSS, and Real-time APIs</p>
          <p className="text-sm mt-2">Data provided by CoinGecko & Hyperliquid</p>
        </div>
      </footer>
    </div>
  )
}
