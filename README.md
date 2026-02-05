# Crypto Dashboard

A real-time cryptocurrency portfolio tracker with live prices, portfolio management, and on-chain analytics.

## Features

- 📊 **Live Price Tracking** - Real-time prices from CoinGecko API
- 💰 **Portfolio Management** - Track your crypto holdings with P&L
- 👀 **Watchlist** - Monitor tokens you're interested in
- 📈 **Trending Tokens** - See what's hot in the market
- 🔗 **Wallet Tracker** - Connect and track wallet addresses
- 📊 **Analytics** - Portfolio allocation and performance charts
- ⚡ **Hyperliquid Integration** - Track perp positions and funding rates

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **APIs**: CoinGecko, Hyperliquid

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd crypto-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# CoinGecko API (free tier available)
COINGECKO_API_KEY=your_api_key_here

# Hyperliquid (optional - for perp trading data)
HYPERLIQUID_API_KEY=your_key_here
```

## Project Structure

```
crypto-dashboard/
├── app/
│   ├── api/
│   │   ├── prices/       # Price data endpoint
│   │   ├── trending/     # Trending tokens
│   │   ├── portfolio/    # Holdings data
│   │   ├── watchlist/    # Watchlist CRUD
│   │   ├── hyperliquid/  # Perp positions
│   │   └── sentiment/   # Market sentiment
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Dashboard page
├── components/
│   ├── Header.tsx        # Navigation
│   ├── PriceCard.tsx     # Token price display
│   ├── PortfolioCard.tsx # Portfolio overview
│   ├── Watchlist.tsx     # Watchlist component
│   └── WalletTracker.tsx # Wallet connection
├── lib/
│   ├── api.ts            # CoinGecko client
│   ├── types.ts          # TypeScript interfaces
│   └── hyperliquid.ts    # Hyperliquid integration
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Deployment

### GitHub + Vercel (Recommended)

```bash
# 1. Push to GitHub
gh repo create crypto-dashboard --public --description "Real-time crypto portfolio dashboard"
git remote add origin https://github.com/YOUR_USERNAME/crypto-dashboard.git
git push -u origin main

# 2. Deploy on Vercel
# - Go to https://vercel.com/new
# - Import your GitHub repository
# - Click "Deploy" (no env vars needed)
```

### Vercel CLI (If authenticated)

```bash
vercel --prod
```

### Build Locally

```bash
npm run build
npm start
```

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` and add:
- `COINGECKO_API_KEY` - For higher rate limits
- `HYPERLIQUID_API_KEY` - For perp trading features

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/prices` | GET | Live prices for tokens |
| `/api/trending` | GET | Trending tokens |
| `/api/portfolio` | GET | Market data for holdings |
| `/api/watchlist` | GET/POST/DELETE | Watchlist management |
| `/api/hyperliquid` | GET | Funding rates & positions |
| `/api/sentiment` | GET | Global market data |

## Scripts

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use for any purpose.

---

Built with 🔥 by Abbas Bablu
