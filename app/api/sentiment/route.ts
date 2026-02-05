import { NextResponse } from 'next/server'
import { getGlobalData } from '@/lib/api'

export async function GET() {
  try {
    const globalData = await getGlobalData()
    
    if (globalData && globalData.data) {
      return NextResponse.json({
        success: true,
        data: {
          totalMarketCap: globalData.data.total_market_cap?.usd,
          totalVolume: globalData.data.total_volume?.usd,
          btcDominance: globalData.data.market_cap_percentage?.btc,
          ethDominance: globalData.data.market_cap_percentage?.eth,
          activeCryptocurrencies: globalData.data.active_cryptocurrencies,
          marketCapChange24h: globalData.data.market_cap_change_percentage_24h_usd,
        },
        timestamp: new Date().toISOString(),
      })
    }

    return NextResponse.json({
      success: false,
      error: 'No global data available',
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch global data' },
      { status: 500 }
    )
  }
}
