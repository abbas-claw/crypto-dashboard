// Types for the Crypto Dashboard

export interface TokenPrice {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_24h: number
  price_change_percentage_24h: number
  total_volume: number
  last_updated: string
}

export interface PortfolioPosition {
  token: string
  symbol: string
  amount: number
  avgBuyPrice: number
  currentPrice: number
  value: number
  pnl: number
  pnlPercent: number
  allocation: number
}

export interface WalletHoldings {
  address: string
  chain: string
  totalValue: number
  positions: PortfolioPosition[]
  lastUpdated: string
}

export interface TrendingToken {
  item: {
    id: string
    coin_id: number
    name: string
    symbol: string
    market_cap_rank: number
    thumb: string
    small: string
    large: string
    slug: string
    price_btc: number
    price_usd: number
    score: number
  }
}

export interface WatchlistItem {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  addedAt: string
}

export interface PriceAlert {
  id: string
  tokenId: string
  symbol: string
  targetPrice: number
  condition: 'above' | 'below'
  triggered: boolean
  createdAt: string
}

export interface SentimentData {
  value: number
  value_classification: string
  timestamp: number
}

export interface HyperliquidPosition {
  coin: string
  size: number
  entryPrice: number
  markPrice: number
  pnl: number
  pnlPercent: number
  leverage: number
  funding: number
  unrealizedPnl: number
}

export interface ChartDataPoint {
  timestamp: string
  value: number
  label?: string
}
