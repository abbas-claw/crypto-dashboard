'use client'

import { useState } from 'react'
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Plus, Edit2, Trash2 } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/api'

interface Holding {
  id: string
  symbol: string
  name: string
  amount: number
  avgPrice: number
  currentPrice: number
  value: number
  pnl: number
  pnlPercent: number
}

const mockHoldings: Holding[] = [
  { id: '1', symbol: 'BTC', name: 'Bitcoin', amount: 0.5, avgPrice: 35000, currentPrice: 67500, value: 33750, pnl: 16250, pnlPercent: 92.86 },
  { id: '2', symbol: 'ETH', name: 'Ethereum', amount: 4.2, avgPrice: 1800, currentPrice: 3450, value: 14490, pnl: 6930, pnlPercent: 91.67 },
  { id: '3', symbol: 'SOL', name: 'Solana', amount: 45, avgPrice: 85, currentPrice: 145, value: 6525, pnl: 2700, pnlPercent: 70.59 },
  { id: '4', symbol: 'LINK', name: 'Chainlink', amount: 150, avgPrice: 8, currentPrice: 18.5, value: 2775, pnl: 1575, pnlPercent: 131.25 },
  { id: '5', symbol: 'ADA', name: 'Cardano', amount: 2000, avgPrice: 0.45, currentPrice: 0.52, value: 1040, pnl: 140, pnlPercent: 15.56 },
]

export default function PortfolioPage() {
  const [holdings] = useState<Holding[]>(mockHoldings)
  const [sortBy, setSortBy] = useState<'value' | 'pnl' | 'pnlPercent'>('value')
  const [showAddModal, setShowAddModal] = useState(false)

  const sortedHoldings = [...holdings].sort((a, b) => b[sortBy] - a[sortBy])

  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0)
  const totalPnl = holdings.reduce((sum, h) => sum + h.pnl, 0)

  return (
    <div className="min-h-screen bg-crypto-dark">
      {/* Header */}
      <header className="border-b border-crypto-border sticky top-0 glass">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold flex items-center space-x-2">
            <Wallet className="w-6 h-6 text-crypto-green" />
            <span>Portfolio</span>
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Total Value</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(totalValue)}</p>
          </div>
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Total P&L</p>
            <p className="text-3xl font-bold mt-1 text-crypto-green">+{formatCurrency(totalPnl)}</p>
          </div>
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Assets</p>
            <p className="text-3xl font-bold mt-1">{holdings.length}</p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="crypto-input w-40"
            >
              <option value="value">Sort by Value</option>
              <option value="pnl">Sort by P&L</option>
              <option value="pnlPercent">Sort by %</option>
            </select>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="crypto-btn flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Asset</span>
          </button>
        </div>

        {/* Holdings Table */}
        <div className="crypto-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-crypto-dark/50">
                <tr>
                  <th className="text-left p-4 text-gray-400 font-medium">Asset</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Amount</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Avg Price</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Current Price</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Value</th>
                  <th className="text-right p-4 text-gray-400 font-medium">P&L</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedHoldings.map((holding) => (
                  <tr key={holding.id} className="border-t border-crypto-border hover:bg-crypto-dark/30">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold">
                          {holding.symbol[0]}
                        </div>
                        <div>
                          <p className="font-semibold">{holding.symbol}</p>
                          <p className="text-xs text-gray-400">{holding.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono">{holding.amount.toLocaleString()}</td>
                    <td className="p-4 text-right font-mono">{formatCurrency(holding.avgPrice)}</td>
                    <td className="p-4 text-right font-mono">{formatCurrency(holding.currentPrice)}</td>
                    <td className="p-4 text-right font-semibold">{formatCurrency(holding.value)}</td>
                    <td className="p-4 text-right">
                      <div className={`flex items-center justify-end ${holding.pnl >= 0 ? 'text-crypto-green' : 'text-crypto-red'}`}>
                        {holding.pnl >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                        <div>
                          <p className="font-semibold">{formatCurrency(holding.pnl)}</p>
                          <p className="text-xs">{formatPercent(holding.pnlPercent)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end space-x-2">
                        <button className="p-2 text-gray-400 hover:text-white transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-crypto-red transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="crypto-card rounded-xl p-6 w-full max-w-md">
              <h3 className="text-lg font-bold mb-4">Add Asset</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Symbol</label>
                  <input type="text" placeholder="BTC" className="crypto-input" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Amount</label>
                  <input type="number" placeholder="0.5" className="crypto-input" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Average Buy Price</label>
                  <input type="number" placeholder="35000" className="crypto-input" />
                </div>
                <div className="flex space-x-4 pt-4">
                  <button 
                    onClick={() => setShowAddModal(false)}
                    className="crypto-btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button className="crypto-btn flex-1">
                    Add Asset
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
