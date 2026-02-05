// Hyperliquid API integration
// Note: This uses the public API endpoints

const HYPERLIQUID_BASE = 'https://api.hyperliquid.xyz'

export interface HyperliquidTicker {
  coin: string
  markPx: number
  bidPx: number
  askPx: number
  dayNnl: number
  dayVol: number
  openInterest: number
  funding: number
  predictedFunding: number
  openInterestUsd: number
}

export interface HyperliquidPosition {
  coin: string
  side: 'long' | 'short' | 'both'
  size: number
  entryPx: number
  markPx: number
  pnl: number
  pnlPct: number
  funding: number
  leverage: number
}

export interface HyperliquidUserPositions {
  assetPositions: HyperliquidPosition[]
  crossMarginUsed: boolean
  leverage: number
  marginUsed: number
}

// Get all tickers/markets info
export async function getTickers(): Promise<HyperliquidTicker[]> {
  try {
    const response = await fetch(`${HYPERLIQUID_BASE}/info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'allTickers',
      }),
    })

    if (!response.ok) {
      throw new Error(`Hyperliquid API error: ${response.status}`)
    }

    const data = await response.json()
    return data.tickers || []
  } catch (error) {
    console.error('Error fetching Hyperliquid tickers:', error)
    return []
  }
}

// Get user positions (requires wallet connection - mock for now)
export async function getUserPositions(address: string): Promise<HyperliquidUserPositions | null> {
  try {
    const response = await fetch(`${HYPERLIQUID_BASE}/info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'userFills',
        user: address,
      }),
    })

    if (!response.ok) {
      throw new Error(`Hyperliquid API error: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching user positions:', error)
    return null
  }
}

// Get funding rates
export async function getFundingRates(): Promise<any[]> {
  try {
    const tickers = await getTickers()
    return tickers.map((ticker) => ({
      coin: ticker.coin,
      fundingRate: ticker.funding,
      predictedFunding: ticker.predictedFunding,
      openInterest: ticker.openInterest,
      openInterestUsd: ticker.openInterestUsd,
    }))
  } catch (error) {
    console.error('Error fetching funding rates:', error)
    return []
  }
}

// Calculate position P&L
export function calculatePositionPnl(
  entryPrice: number,
  exitPrice: number,
  size: number,
  side: 'long' | 'short'
): { pnl: number; pnlPercent: number } {
  const priceDiff = side === 'long' ? exitPrice - entryPrice : entryPrice - exitPrice
  const pnl = priceDiff * size
  const pnlPercent = (priceDiff / entryPrice) * 100

  return { pnl, pnlPercent }
}

// Get leverage recommendations based on volatility
export function getLeverageRecommendation(coin: string, volatility: number): number {
  // Lower leverage for higher volatility
  if (volatility > 0.05) return 2 // 5%+ daily volatility
  if (volatility > 0.03) return 3 // 3-5% volatility
  if (volatility > 0.01) return 5 // 1-3% volatility
  return 10 // Low volatility (<1%)
}

// Format Hyperliquid price
export function formatHyperliquidPrice(px: number): string {
  if (px >= 1000) return px.toFixed(2)
  if (px >= 100) return px.toFixed(3)
  if (px >= 10) return px.toFixed(4)
  if (px >= 1) return px.toFixed(5)
  return px.toFixed(6)
}

// Convert USD to contract size
export function usdToContracts(usdAmount: number, markPrice: number): number {
  return usdAmount / markPrice
}

// Convert contract size to USD
export function contractsToUsd(contracts: number, markPrice: number): number {
  return contracts * markPrice
}
