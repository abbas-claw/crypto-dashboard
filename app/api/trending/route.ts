import { NextResponse } from 'next/server'
import { getTrending, formatCompact, formatPercent } from '@/lib/api'

export async function GET() {
  try {
    const data = await getTrending()
    
    // Transform trending data
    const trending = (data.coins || []).slice(0, 10).map((item: any) => ({
      id: item.item.id,
      name: item.item.name,
      symbol: item.item.symbol,
      rank: item.item.market_cap_rank,
      thumb: item.item.thumb,
      priceBtc: item.item.price_btc,
      score: item.item.score,
    }))

    return NextResponse.json({
      success: true,
      data: trending,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trending' },
      { status: 500 }
    )
  }
}
