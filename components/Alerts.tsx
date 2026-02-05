'use client'

import { useState } from 'react'
import { Bell, Plus, X, TrendingUp, TrendingDown, BellRing } from 'lucide-react'
import { formatCurrency } from '@/lib/api'

interface Alert {
  id: string
  symbol: string
  targetPrice: number
  condition: 'above' | 'below'
  currentPrice: number
  triggered: boolean
  createdAt: string
}

const mockAlerts: Alert[] = [
  { id: '1', symbol: 'BTC', targetPrice: 70000, condition: 'above', currentPrice: 67500, triggered: false, createdAt: '2026-02-01' },
  { id: '2', symbol: 'ETH', targetPrice: 3000, condition: 'below', currentPrice: 3450, triggered: false, createdAt: '2026-02-02' },
  { id: '3', symbol: 'SOL', targetPrice: 200, condition: 'above', currentPrice: 145, triggered: false, createdAt: '2026-02-03' },
  { id: '4', symbol: 'LINK', targetPrice: 25, condition: 'above', currentPrice: 18.5, triggered: true, createdAt: '2026-01-15' },
]

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)
  const [showAdd, setShowAdd] = useState(false)
  const [newAlert, setNewAlert] = useState({ symbol: '', targetPrice: '', condition: 'above' as const })

  const addAlert = () => {
    if (newAlert.symbol && newAlert.targetPrice) {
      const alert: Alert = {
        id: Date.now().toString(),
        symbol: newAlert.symbol.toUpperCase(),
        targetPrice: parseFloat(newAlert.targetPrice),
        condition: newAlert.condition,
        currentPrice: 0,
        triggered: false,
        createdAt: new Date().toISOString().split('T')[0],
      }
      setAlerts([...alerts, alert])
      setNewAlert({ symbol: '', targetPrice: '', condition: 'above' })
      setShowAdd(false)
    }
  }

  const removeAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id))
  }

  const activeAlerts = alerts.filter(a => !a.triggered)
  const triggeredAlerts = alerts.filter(a => a.triggered)

  return (
    <div className="crypto-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold flex items-center space-x-2">
          <Bell className="w-5 h-5 text-crypto-green" />
          <span>Price Alerts</span>
        </h3>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="text-crypto-green hover:text-crypto-green/80 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Add Alert Form */}
      {showAdd && (
        <div className="mb-4 p-4 rounded-lg bg-crypto-dark space-y-3">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newAlert.symbol}
              onChange={(e) => setNewAlert({ ...newAlert, symbol: e.target.value })}
              placeholder="Symbol (BTC)"
              className="crypto-input flex-1 text-sm uppercase"
              onKeyPress={(e) => e.key === 'Enter' && addAlert()}
            />
            <select
              value={newAlert.condition}
              onChange={(e) => setNewAlert({ ...newAlert, condition: e.target.value as any })}
              className="crypto-input w-28 text-sm"
            >
              <option value="above">Above</option>
              <option value="below">Below</option>
            </select>
          </div>
          <input
            type="number"
            value={newAlert.targetPrice}
            onChange={(e) => setNewAlert({ ...newAlert, targetPrice: e.target.value })}
            placeholder="Target price"
            className="crypto-input text-sm"
            onKeyPress={(e) => e.key === 'Enter' && addAlert()}
          />
          <div className="flex space-x-2">
            <button onClick={() => setShowAdd(false)} className="crypto-btn-secondary flex-1 text-sm">
              Cancel
            </button>
            <button onClick={addAlert} className="crypto-btn flex-1 text-sm">
              Create Alert
            </button>
          </div>
        </div>
      )}

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-2">Active ({activeAlerts.length})</p>
          <div className="space-y-2">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark group">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    alert.condition === 'above' ? 'bg-crypto-green/20' : 'bg-crypto-red/20'
                  }`}>
                    {alert.condition === 'above' ? (
                      <TrendingUp className="w-4 h-4 text-crypto-green" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-crypto-red" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{alert.symbol}</p>
                    <p className="text-xs text-gray-400">
                      {alert.condition === 'above' ? '↑' : '↓'} {formatCurrency(alert.targetPrice)}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => removeAlert(alert.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-500 hover:text-crypto-red transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Triggered Alerts */}
      {triggeredAlerts.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 mb-2">Triggered ({triggeredAlerts.length})</p>
          <div className="space-y-2 opacity-60">
            {triggeredAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-3 rounded-lg bg-crypto-dark/50 line-through">
                <div className="flex items-center space-x-3">
                  <BellRing className="w-4 h-4 text-crypto-green" />
                  <div>
                    <p className="font-semibold">{alert.symbol}</p>
                    <p className="text-xs text-gray-400">
                      Reached {formatCurrency(alert.targetPrice)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {alerts.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No alerts set</p>
          <p className="text-sm mt-1">Click + to create one</p>
        </div>
      )}
    </div>
  )
}
