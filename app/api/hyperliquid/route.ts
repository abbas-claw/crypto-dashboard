import { NextResponse } from 'next/server'
import { getFundingRates, formatHyperliquidPrice } from '@/lib/hyperliquid'

export async function GET() {
  try {
    const fundingRates = await getFundingRates()
    
    return NextResponse.json({
      success: true,
      data: fundingRates.map((rate) => ({
        coin: rate.coin,
        fundingRate: (rate.fundingRate * 100).toFixed(4) + '%',
        predictedFunding: (rate.predictedFunding * 100).toFixed(4) + '%',
        openInterest: rate.openInterest,
        openInterestUsd: rate.openInterestUsd,
      })),
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch Hyperliquid data' },
      { status: 500 }
    )
  }
}
