// CoinGecko API client - Free tier available
const COINGECKO_BASE = 'https://api.coingecko.com/api/v3'

// Rate limiting for free tier (10-50 calls/min)
const CACHE_DURATION = 60000 // 1 minute cache

interface CacheEntry {
  data: any
  timestamp: number
}

const cache: Map<string, CacheEntry> = new Map()

function getCached(key: string): any | null {
  const entry = cache.get(key)
  if (entry && Date.now() - entry.timestamp < CACHE_DURATION) {
    return entry.data
  }
  return null
}

function setCache(key: string, data: any): void {
  cache.set(key, { data, timestamp: Date.now() })
}

export async function getTokenPrices(ids: string[]): Promise<any[]> {
  const cacheKey = `prices:${ids.sort().join(',')}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await fetch(
      `${COINGECKO_BASE}/simple/price?ids=${ids.join(',')}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_volume=true`
    )
    
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`)
    }
    
    const data = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching prices:', error)
    return []
  }
}

export async function getMarketData(
  currency: string = 'usd',
  perPage: number = 50,
  page: number = 1
): Promise<any[]> {
  const cacheKey = `market:${currency}:${page}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await fetch(
      `${COINGECKO_BASE}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=false&price_change_percentage=24h,7d,30d`
    )
    
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`)
    }
    
    const data = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching market data:', error)
    return []
  }
}

export async function getTrending(): Promise<any> {
  const cacheKey = 'trending'
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await fetch(`${COINGECKO_BASE}/search/trending`)
    
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`)
    }
    
    const data = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching trending:', error)
    return { coins: [] }
  }
}

export async function getTokenById(id: string): Promise<any> {
  const cacheKey = `token:${id}`
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await fetch(
      `${COINGECKO_BASE}/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=true`
    )
    
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`)
    }
    
    const data = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching token:', error)
    return null
  }
}

export async function getGlobalData(): Promise<any> {
  const cacheKey = 'global'
  const cached = getCached(cacheKey)
  if (cached) return cached

  try {
    const response = await fetch(`${COINGECKO_BASE}/global`)
    
    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`)
    }
    
    const data = await response.json()
    setCache(cacheKey, data)
    return data
  } catch (error) {
    console.error('Error fetching global data:', error)
    return null
  }
}

// Helper to format currency
export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value)
}

// Helper to format percentage
export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(2)}%`
}

// Helper to format large numbers
export function formatCompact(value: number): string {
  if (value >= 1e12) return `${(value / 1e12).toFixed(2)}T`
  if (value >= 1e9) return `${(value / 1e9).toFixed(2)}B`
  if (value >= 1e6) return `${(value / 1e6).toFixed(2)}M`
  if (value >= 1e3) return `${(value / 1e3).toFixed(2)}K`
  return value.toFixed(2)
}
