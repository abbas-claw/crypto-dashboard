'use client'

import { useState, useEffect } from 'react'
import { Wallet, TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react'
import { formatCurrency } from '@/lib/api'

// Mock portfolio data - in production, this would come from user connected wallet
const mockPortfolio = {
  totalBalance: 24521.89,
  change24h: 1234.56,
  changePercent: 5.3,
  dayVolume: 3456.78,
  totalPnl: 4521.89,
  bestPerformer: { symbol: 'SOL', return: 18.5 },
  holdings: [
    { symbol: 'BTC', amount: 0.5, avgPrice: 35000, currentPrice: 67500, value: 33750 },
    { symbol: 'ETH', amount: 4.2, avgPrice: 1800, currentPrice: 3450, value: 14490 },
    { symbol: 'SOL', amount: 45, avgPrice: 85, currentPrice: 145, value: 6525 },
    { symbol: 'LINK', amount: 150, avgPrice: 8, currentPrice: 18.5, value: 2775 },
  ]
}

export default function PortfolioCard() {
  const [portfolio, setPortfolio] = useState(mockPortfolio)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="crypto-card rounded-xl p-6 skeleton h-40"></div>
    )
  }

  const isPositive24h = portfolio.change24h >= 0
  const isPositivePnl = portfolio.totalPnl >= 0

  return (
    <div className="crypto-card rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Wallet className="w-5 h-5 text-crypto-green" />
        <h3 className="text-lg font-bold">Portfolio</h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-gray-400 text-sm">Total Balance</p>
          <p className="text-2xl font-bold mt-1">{formatCurrency(portfolio.totalBalance)}</p>
          <p className={`text-sm mt-1 flex items-center ${isPositive24h ? 'text-crypto-green' : 'text-crypto-red'}`}>
            {isPositive24h ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {formatCurrency(Math.abs(portfolio.change24h))} ({portfolio.changePercent}%)
          </p>
        </div>
        
        <div>
          <p className="text-gray-400 text-sm">Total P&L</p>
          <p className={`text-2xl font-bold mt-1 ${isPositivePnl ? 'text-crypto-green' : 'text-crypto-red'}`}>
            {isPositivePnl ? '+' : ''}{formatCurrency(portfolio.totalPnl)}
          </p>
          <p className="text-gray-400 text-sm mt-1">All time</p>
        </div>
      </div>

      {/* Holdings Preview */}
      <div className="mt-4 pt-4 border-t border-crypto-border">
        <p className="text-gray-400 text-sm mb-2">Top Holdings</p>
        <div className="flex space-x-4">
          {portfolio.holdings.slice(0, 3).map((holding) => (
            <div key={holding.symbol} className="flex items-center space-x-2">
              <span className="text-sm font-semibold">{holding.symbol}</span>
              <span className="text-xs text-gray-400">${holding.currentPrice.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
