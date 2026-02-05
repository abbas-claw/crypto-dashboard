'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, X, TrendingUp, TrendingDown, Eye, Trash2 } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/api'

interface WatchlistItem {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  marketCap: number
}

const defaultItems: WatchlistItem[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', price: 67500, change24h: 2.5, marketCap: 1320000000000 },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', price: 3450, change24h: 1.8, marketCap: 415000000000 },
  { id: 'solana', symbol: 'SOL', name: 'Solana', price: 145, change24h: 5.2, marketCap: 65000000000 },
  { id: 'chainlink', symbol: 'LINK', name: 'Chainlink', price: 18.5, change24h: -1.2, marketCap: 11000000000 },
  { id: 'avalanche-2', symbol: 'AVAX', name: 'Avalanche', price: 42.5, change24h: 3.1, marketCap: 17000000000 },
]

export default function WatchlistPage() {
  const [items, setItems] = useState<WatchlistItem[]>(defaultItems)
  const [showAdd, setShowAdd] = useState(false)
  const [newSymbol, setNewSymbol] = useState('')

  const addItem = () => {
    if (newSymbol.trim()) {
      const symbol = newSymbol.toUpperCase().trim()
      setItems([...items, {
        id: symbol.toLowerCase(),
        symbol,
        name: symbol,
        price: 0,
        change24h: 0,
        marketCap: 0
      }])
      setNewSymbol('')
      setShowAdd(false)
    }
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const isPositive = (value: number) => value >= 0

  return (
    <div className="min-h-screen bg-crypto-dark">
      {/* Header */}
      <header className="border-b border-crypto-border sticky top-0 glass">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold flex items-center space-x-2">
            <Eye className="w-6 h-6 text-crypto-green" />
            <span>Watchlist</span>
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Actions */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-400">{items.length} tokens</p>
          <button 
            onClick={() => setShowAdd(true)}
            className="crypto-btn flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Token</span>
          </button>
        </div>

        {/* Add Modal */}
        {showAdd && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="crypto-card rounded-xl p-6 w-full max-w-sm">
              <h3 className="text-lg font-bold mb-4">Add to Watchlist</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  value={newSymbol}
                  onChange={(e) => setNewSymbol(e.target.value)}
                  placeholder="Token symbol (BTC, ETH, SOL...)"
                  className="crypto-input uppercase"
                  onKeyPress={(e) => e.key === 'Enter' && addItem()}
                />
                <div className="flex space-x-4">
                  <button 
                    onClick={() => setShowAdd(false)}
                    className="crypto-btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button onClick={addItem} className="crypto-btn flex-1">
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Watchlist Table */}
        <div className="crypto-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-crypto-dark/50">
                <tr>
                  <th className="text-left p-4 text-gray-400 font-medium">#</th>
                  <th className="text-left p-4 text-gray-400 font-medium">Token</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Price</th>
                  <th className="text-right p-4 text-gray-400 font-medium">24h Change</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Market Cap</th>
                  <th className="text-right p-4 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item.id} className="border-t border-crypto-border hover:bg-crypto-dark/30">
                    <td className="p-4 text-gray-500">{index + 1}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold">
                          {item.symbol[0]}
                        </div>
                        <div>
                          <p className="font-semibold">{item.symbol}</p>
                          <p className="text-xs text-gray-400">{item.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono font-semibold">
                      {formatCurrency(item.price)}
                    </td>
                    <td className="p-4 text-right">
                      <span className={`flex items-center justify-end ${isPositive(item.change24h) ? 'text-crypto-green' : 'text-crypto-red'}`}>
                        {isPositive(item.change24h) ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                        {formatPercent(item.change24h)}
                      </span>
                    </td>
                    <td className="p-4 text-right text-gray-400">
                      {formatCurrency(item.marketCap)}
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-gray-400 hover:text-crypto-red transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {items.length === 0 && (
          <div className="crypto-card rounded-xl p-12 text-center">
            <Eye className="w-16 h-16 mx-auto mb-4 text-gray-600" />
            <p className="text-xl font-semibold mb-2">Your watchlist is empty</p>
            <p className="text-gray-400 mb-6">Add tokens to track their prices</p>
            <button onClick={() => setShowAdd(true)} className="crypto-btn">
              Add Your First Token
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
