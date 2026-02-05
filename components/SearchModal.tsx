'use client'

import { useState, useEffect } from 'react'
import { Search, X, TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/api'

interface SearchResult {
  id: string
  symbol: string
  name: string
  thumb: string
  market_cap_rank: number
  price_btc?: number
}

export default function SearchModal({ onClose, onSelect }: { onClose: () => void, onSelect: (id: string) => void }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [trending, setTrending] = useState<SearchResult[]>([])

  useEffect(() => {
    // Load trending on mount
    fetchTrending()
  }, [])

  const fetchTrending = async () => {
    try {
      const response = await fetch('/api/trending')
      const data = await response.json()
      if (data.success) {
        setTrending(data.data)
      }
    } catch (error) {
      console.error('Error fetching trending:', error)
    }
  }

  const search = async (q: string) => {
    if (q.length < 2) {
      setResults([])
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`https://api.coingecko.com/api/v3/search?query=${q}`)
      const data = await response.json()
      
      if (data.coins) {
        setResults(data.coins.slice(0, 10).map((coin: any) => ({
          id: coin.id,
          symbol: coin.symbol,
          name: coin.name,
          thumb: coin.thumb,
          market_cap_rank: coin.market_cap_rank,
          price_btc: coin.price_btc,
        })))
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => search(query), 300)
    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="fixed inset-0 bg-black/60 flex items-start justify-center pt-20 z-50 p-4">
      <div className="crypto-card rounded-xl w-full max-w-2xl overflow-hidden">
        {/* Search Input */}
        <div className="p-4 border-b border-crypto-border">
          <div className="flex items-center space-x-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tokens..."
              className="flex-1 bg-transparent text-white text-lg outline-none placeholder-gray-500"
              autoFocus
            />
            <button onClick={onClose} className="p-1 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="p-8 text-center text-gray-400">
              <div className="animate-spin w-8 h-8 border-2 border-crypto-green border-t-transparent rounded-full mx-auto mb-4"></div>
              Searching...
            </div>
          ) : results.length > 0 ? (
            <div className="p-2">
              <p className="text-xs text-gray-500 px-3 py-2">Search Results</p>
              {results.map((token) => (
                <button
                  key={token.id}
                  onClick={() => onSelect(token.id)}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-crypto-dark transition-colors"
                >
                  <img src={token.thumb} alt={token.name} className="w-10 h-10 rounded-full" />
                  <div className="flex-1 text-left">
                    <p className="font-semibold">{token.name}</p>
                    <p className="text-sm text-gray-400">{token.symbol.toUpperCase()}</p>
                  </div>
                  {token.market_cap_rank && (
                    <span className="text-xs text-gray-500">#{token.market_cap_rank}</span>
                  )}
                </button>
              ))}
            </div>
          ) : query.length === 0 ? (
            <div className="p-2">
              <p className="text-xs text-gray-500 px-3 py-2">Trending</p>
              {trending.map((token) => (
                <button
                  key={token.id}
                  onClick={() => onSelect(token.id)}
                  className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-crypto-dark transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-sm">
                    {token.symbol[0].toUpperCase()}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold">{token.name}</p>
                    <p className="text-sm text-gray-400">{token.symbol.toUpperCase()}</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-crypto-green" />
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-gray-400">
              No results found for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-crypto-border text-xs text-gray-500 text-center">
          Press ESC to close
        </div>
      </div>
    </div>
  )
}
