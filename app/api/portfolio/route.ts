import { NextResponse } from 'next/server'
import { getMarketData } from '@/lib/api'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const perPage = parseInt(searchParams.get('perPage') || '50')

  try {
    const marketData = await getMarketData('usd', perPage, page)
    
    // Transform for portfolio
    const holdings = marketData.map((coin: any) => ({
      id: coin.id,
      symbol: coin.symbol.toUpperCase(),
      name: coin.name,
      image: coin.image,
      price: coin.current_price,
      change24h: coin.price_change_percentage_24h,
      marketCap: coin.market_cap,
      volume: coin.total_volume,
      allocation: coin.market_cap, // Will be calculated client-side
    }))

    return NextResponse.json({
      success: true,
      data: holdings,
      total: marketData.length,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch market data' },
      { status: 500 }
    )
  }
}
