'use client'

import { useState } from 'react'
import { Plus, X, TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency } from '@/lib/api'

interface WatchlistItem {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
}

const defaultWatchlist: WatchlistItem[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', price: 67500, change24h: 2.5 },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', price: 3450, change24h: 1.8 },
  { id: 'solana', symbol: 'SOL', name: 'Solana', price: 145, change24h: 5.2 },
  { id: 'chainlink', symbol: 'LINK', name: 'Chainlink', price: 18.5, change24h: -1.2 },
]

export default function Watchlist() {
  const [items, setItems] = useState<WatchlistItem[]>(defaultWatchlist)
  const [showAdd, setShowAdd] = useState(false)
  const [newItem, setNewItem] = useState('')

  const addItem = () => {
    if (newItem.trim()) {
      // In production, this would fetch real data
      const symbol = newItem.toUpperCase().trim()
      setItems([...items, {
        id: symbol.toLowerCase(),
        symbol: symbol,
        name: symbol,
        price: 0,
        change24h: 0
      }])
      setNewItem('')
      setShowAdd(false)
    }
  }

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const isPositive = (change: number) => change >= 0

  return (
    <div className="crypto-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">Watchlist</h3>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="text-crypto-green hover:text-crypto-green/80 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {showAdd && (
        <div className="mb-4 flex space-x-2">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="Add token..."
            className="crypto-input text-sm"
            onKeyPress={(e) => e.key === 'Enter' && addItem()}
          />
          <button 
            onClick={addItem}
            className="crypto-btn px-3 py-2 text-sm"
          >
            Add
          </button>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div 
            key={item.id}
            className="flex items-center justify-between p-2 rounded-lg hover:bg-crypto-dark/50 transition-colors group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold">
                {item.symbol[0]}
              </div>
              <div>
                <p className="text-sm font-semibold">{item.symbol}</p>
                <p className="text-xs text-gray-400">{item.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-semibold">{formatCurrency(item.price)}</p>
                <p className={`text-xs flex items-center ${isPositive(item.change24h) ? 'text-crypto-green' : 'text-crypto-red'}`}>
                  {isPositive(item.change24h) ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {item.change24h >= 0 ? '+' : ''}{item.change24h.toFixed(2)}%
                </p>
              </div>
              <button 
                onClick={() => removeItem(item.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-crypto-red transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
