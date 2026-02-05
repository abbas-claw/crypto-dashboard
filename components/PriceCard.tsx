'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/api'

interface PriceCardProps {
  id: string
  symbol: string
  name: string
  initialPrice?: number
  initialChange?: number
}

export default function PriceCard({ id, symbol, name, initialPrice, initialChange }: PriceCardProps) {
  const [price, setPrice] = useState(initialPrice || 0)
  const [change, setChange] = useState(initialChange || 0)
  const [loading, setLoading] = useState(!initialPrice)

  useEffect(() => {
    async function fetchPrice() {
      try {
        const response = await fetch(`/api/prices?ids=${id}`)
        const data = await response.json()
        
        if (data.success && data.data.length > 0) {
          const tokenData = data.data.find((t: any) => t.id === id)
          if (tokenData) {
            setPrice(parseFloat(tokenData.price.replace(/[^0-9.-]+/g, '')))
            setChange(tokenData.change24h)
          }
        }
      } catch (error) {
        console.error('Error fetching price:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPrice()
    // Refresh every 60 seconds
    const interval = setInterval(fetchPrice, 60000)
    return () => clearInterval(interval)
  }, [id])

  if (loading) {
    return (
      <div className="crypto-card rounded-xl p-4 skeleton h-28">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gray-600"></div>
          <div className="flex-1">
            <div className="h-4 w-16 bg-gray-600 rounded mb-2"></div>
            <div className="h-3 w-12 bg-gray-600 rounded"></div>
          </div>
        </div>
        <div className="mt-3 h-6 w-24 bg-gray-600 rounded"></div>
      </div>
    )
  }

  const isPositive = change >= 0

  return (
    <div className="crypto-card rounded-xl p-4 hover:border-crypto-green transition-all cursor-pointer group">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-sm font-bold">
          {symbol[0]}
        </div>
        <div>
          <p className="font-semibold">{symbol.toUpperCase()}</p>
          <p className="text-xs text-gray-400 truncate max-w-[80px]">{name}</p>
        </div>
      </div>
      <div className="mt-3">
        <p className="text-xl font-bold">{formatCurrency(price)}</p>
        <p className={`text-sm flex items-center ${isPositive ? 'text-crypto-green' : 'text-crypto-red'}`}>
          {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
          {formatPercent(change)}
        </p>
      </div>
    </div>
  )
}
