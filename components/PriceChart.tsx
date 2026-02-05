'use client'

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatCurrency } from '@/lib/api'

interface PriceChartProps {
  data: { time: string; price: number }[]
  symbol: string
  color?: string
  height?: number
}

const defaultData = [
  { time: '00:00', price: 67200 },
  { time: '04:00', price: 67500 },
  { time: '08:00', price: 67300 },
  { time: '12:00', price: 67800 },
  { time: '16:00', price: 68100 },
  { time: '20:00', price: 67900 },
  { time: '24:00', price: 67500 },
]

export default function PriceChart({ data = defaultData, symbol, color = '#00C853', height = 200 }: PriceChartProps) {
  const isPositive = data[data.length - 1].price >= data[0].price

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">{symbol} Price (24h)</span>
        <span className={`text-sm font-semibold ${isPositive ? 'text-crypto-green' : 'text-crypto-red'}`}>
          {formatCurrency(data[data.length - 1].price)}
        </span>
      </div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
            <XAxis 
              dataKey="time" 
              stroke="#6B7280" 
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              stroke="#6B7280" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#161B22', 
                border: '1px solid #30363D',
                borderRadius: '8px',
              }}
              formatter={(value: number) => [formatCurrency(value), 'Price']}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke={isPositive ? '#00C853' : '#FF5252'} 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: isPositive ? '#00C853' : '#FF5252' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
