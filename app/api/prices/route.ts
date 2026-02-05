import { NextResponse } from 'next/server'
import { getTokenPrices, formatCurrency, formatPercent } from '@/lib/api'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ids = searchParams.get('ids')?.split(',') || [
    'bitcoin', 'ethereum', 'solana', 'ripple', 'cardano',
    'avalanche-2', 'polkadot', 'chainlink', 'polygon', 'dogecoin'
  ]

  try {
    const prices = await getTokenPrices(ids)
    
    // Transform for frontend
    const formattedPrices = Object.entries(prices).map(([id, data]: [string, any]) => ({
      id,
      price: formatCurrency(data.usd),
      change24h: data.usd_24h_change,
      formattedChange: formatPercent(data.usd_24h_change || 0),
      marketCap: data.usd_market_cap,
      volume: data.usd_24h_vol,
    }))

    return NextResponse.json({
      success: true,
      data: formattedPrices,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch prices' },
      { status: 500 }
    )
  }
}
