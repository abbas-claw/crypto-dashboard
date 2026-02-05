'use client'

import { useState } from 'react'
import { Search, Wallet, Copy, ExternalLink } from 'lucide-react'

interface WalletTrackerProps {
  onWalletChange?: (address: string) => void
}

export default function WalletTracker({ onWalletChange }: WalletTrackerProps) {
  const [address, setAddress] = useState('')
  const [connected, setConnected] = useState(false)
  const [error, setError] = useState('')

  const connectWallet = async () => {
    if (!address.trim()) {
      setError('Please enter a wallet address')
      return
    }

    // Validate address format (basic Ethereum/Solana check)
    if (address.length < 32 || address.length > 44) {
      setError('Invalid wallet address length')
      return
    }

    setError('')
    setConnected(true)
    onWalletChange?.(address)
  }

  const disconnect = () => {
    setAddress('')
    setConnected(false)
    setError('')
  }

  const copyAddress = () => {
    navigator.clipboard.writeText(address)
  }

  const shortenAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <div className="crypto-card rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Wallet className="w-5 h-5 text-crypto-green" />
        <h3 className="text-lg font-bold">Wallet Tracker</h3>
      </div>

      {!connected ? (
        <div className="space-y-3">
          <div>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter wallet address (ETH, SOL, etc.)"
              className="crypto-input"
            />
            {error && <p className="text-crypto-red text-sm mt-1">{error}</p>}
          </div>
          <button 
            onClick={connectWallet}
            className="crypto-btn w-full flex items-center justify-center space-x-2"
          >
            <Search className="w-4 h-4" />
            <span>Track Wallet</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-crypto-green/20 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-crypto-green" />
              </div>
              <div>
                <p className="text-sm font-semibold">Connected</p>
                <p className="text-xs text-gray-400 font-mono">{shortenAddress(address)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={copyAddress}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Copy address"
              >
                <Copy className="w-4 h-4" />
              </button>
              <a 
                href={`https://etherscan.io/address/${address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="View on Etherscan"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
              <button 
                onClick={disconnect}
                className="p-2 text-gray-400 hover:text-crypto-red transition-colors"
                title="Disconnect"
              >
                ×
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-crypto-dark text-center">
              <p className="text-xs text-gray-400">Total Value</p>
              <p className="text-lg font-bold">$0.00</p>
            </div>
            <div className="p-3 rounded-lg bg-crypto-dark text-center">
              <p className="text-xs text-gray-400">Tokens</p>
              <p className="text-lg font-bold">0</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center">
            Real portfolio data will appear when you connect with a wallet provider
          </p>
        </div>
      )}
    </div>
  )
}
