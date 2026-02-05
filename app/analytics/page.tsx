'use client'

import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign, Percent, PieChart as PieIcon, Wallet } from 'lucide-react'
import { formatCurrency, formatPercent } from '@/lib/api'

const allocationData = [
  { name: 'Bitcoin', value: 45, color: '#F7931A' },
  { name: 'Ethereum', value: 30, color: '#627EEA' },
  { name: 'Solana', value: 15, color: '#9945FF' },
  { name: 'Others', value: 10, color: '#6B7280' },
]

const performanceData = [
  { date: 'Jan', value: 18000 },
  { date: 'Feb', value: 19500 },
  { date: 'Mar', value: 21000 },
  { date: 'Apr', value: 20500 },
  { date: 'May', value: 23000 },
  { date: 'Jun', value: 24521 },
]

const topPerformers = [
  { symbol: 'SOL', return: 18.5, pnl: 2700 },
  { symbol: 'LINK', return: 12.3, pnl: 1575 },
  { symbol: 'ETH', return: 8.7, pnl: 3690 },
]

const worstPerformers = [
  { symbol: 'XRP', return: -3.2, pnl: -245 },
  { symbol: 'ADA', return: -2.1, pnl: -180 },
]

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-crypto-dark p-8">
        <div className="max-w-7xl mx-auto skeleton h-96"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-crypto-dark">
      {/* Header */}
      <header className="border-b border-crypto-border sticky top-0 glass">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold flex items-center space-x-2">
            <PieIcon className="w-6 h-6 text-crypto-green" />
            <span>Analytics</span>
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Total Portfolio Value</p>
            <p className="text-2xl font-bold mt-1">{formatCurrency(24521.89)}</p>
          </div>
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Total P&L</p>
            <p className="text-2xl font-bold mt-1 text-crypto-green">+{formatCurrency(4521.89)}</p>
          </div>
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Best Performer</p>
            <p className="text-2xl font-bold mt-1 text-crypto-green">SOL +18.5%</p>
          </div>
          <div className="crypto-card rounded-xl p-6">
            <p className="text-gray-400 text-sm">Worst Performer</p>
            <p className="text-2xl font-bold mt-1 text-crypto-red">XRP -3.2%</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Performance Chart */}
          <div className="crypto-card rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Portfolio Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00C853" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D' }}
                    formatter={(value: number) => [formatCurrency(value), 'Value']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#00C853" 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Allocation Chart */}
          <div className="crypto-card rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Portfolio Allocation</h3>
            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D' }}
                    formatter={(value: number, name: string) => [`${value}%`, name]}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Performance Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performers */}
          <div className="crypto-card rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 text-crypto-green mr-2" />
              Top Performers
            </h3>
            <div className="space-y-3">
              {topPerformers.map((token) => (
                <div key={token.symbol} className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-crypto-green/20 flex items-center justify-center font-bold">
                      {token.symbol[0]}
                    </div>
                    <div>
                      <p className="font-semibold">{token.symbol}</p>
                      <p className="text-xs text-gray-400">This month</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-crypto-green font-semibold">+{formatPercent(token.return)}</p>
                    <p className="text-xs text-gray-400">+{formatCurrency(token.pnl)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Worst Performers */}
          <div className="crypto-card rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <TrendingDown className="w-5 h-5 text-crypto-red mr-2" />
              Underperformers
            </h3>
            <div className="space-y-3">
              {worstPerformers.map((token) => (
                <div key={token.symbol} className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-crypto-red/20 flex items-center justify-center font-bold">
                      {token.symbol[0]}
                    </div>
                    <div>
                      <p className="font-semibold">{token.symbol}</p>
                      <p className="text-xs text-gray-400">This month</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-crypto-red font-semibold">{formatPercent(token.return)}</p>
                    <p className="text-xs text-gray-400">{formatCurrency(token.pnl)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
