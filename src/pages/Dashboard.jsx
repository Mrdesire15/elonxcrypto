import { useState, useEffect } from 'react'
import { useCryptoPrices } from '../hooks/useCryptoPrices'
import { supabase } from '../lib/supabase'
import { Link } from 'react-router-dom'

export default function Dashboard({ user, walletAddress }) {
  const { prices, loading } = useCryptoPrices()
  const [investments, setInvestments] = useState([])
  const [payments, setPayments] = useState([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    if (!walletAddress) {
      setLoadingData(false)
      return
    }
    async function fetchData() {
      try {
        const [invRes, payRes] = await Promise.all([
          supabase.from('investments').select('*').eq('wallet_address', walletAddress).order('created_at', { ascending: false }),
          supabase.from('payments').select('*').eq('wallet_address', walletAddress).order('created_at', { ascending: false }),
        ])
        setInvestments(invRes.data || [])
        setPayments(payRes.data || [])
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err)
      } finally {
        setLoadingData(false)
      }
    }
    fetchData()
  }, [walletAddress])

  const totalInvested = investments.reduce((sum, inv) => sum + (inv.amount || 0), 0)
  const totalExpectedReturn = investments.reduce((sum, inv) => sum + (inv.expected_return || 0), 0)
  const totalProfit = totalExpectedReturn - totalInvested

  if (!walletAddress) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="text-6xl mb-6">🔗</div>
        <h1 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h1>
        <p className="text-gray-400 text-lg mb-8">
          Connect a MetaMask or Phantom wallet to view your investment dashboard.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Wallet: <span className="text-gray-300">{walletAddress.slice(0, 8)}...{walletAddress.slice(-6)}</span>
        </div>
      </div>

      {/* Live Prices Bar */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-brand-card border border-gray-800 rounded-xl p-4 flex items-center gap-4">
          <span className="text-2xl">₿</span>
          <div>
            <div className="text-xs text-gray-500">Bitcoin</div>
            <div className="text-white font-bold">
              {loading ? '...' : `$${prices.bitcoin?.price?.toLocaleString()}`}
            </div>
          </div>
          {prices.bitcoin?.change24h && (
            <span className={`ml-auto text-sm ${prices.bitcoin.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {prices.bitcoin.change24h >= 0 ? '+' : ''}{prices.bitcoin.change24h.toFixed(2)}%
            </span>
          )}
        </div>
        <div className="bg-brand-card border border-gray-800 rounded-xl p-4 flex items-center gap-4">
          <span className="text-2xl">◎</span>
          <div>
            <div className="text-xs text-gray-500">Solana</div>
            <div className="text-white font-bold">
              {loading ? '...' : `$${prices.solana?.price?.toLocaleString()}`}
            </div>
          </div>
          {prices.solana?.change24h && (
            <span className={`ml-auto text-sm ${prices.solana.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {prices.solana.change24h >= 0 ? '+' : ''}{prices.solana.change24h.toFixed(2)}%
            </span>
          )}
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="bg-brand-card border border-gray-800 rounded-2xl p-6">
          <div className="text-gray-400 text-sm mb-1">Total Invested</div>
          <div className="text-2xl font-bold text-white">${totalInvested.toLocaleString()}</div>
        </div>
        <div className="bg-brand-card border border-gray-800 rounded-2xl p-6">
          <div className="text-gray-400 text-sm mb-1">Expected Returns</div>
          <div className="text-2xl font-bold text-brand-green">${totalExpectedReturn.toLocaleString()}</div>
        </div>
        <div className="bg-brand-card border border-gray-800 rounded-2xl p-6">
          <div className="text-gray-400 text-sm mb-1">Total Profit (50%)</div>
          <div className="text-2xl font-bold text-brand-accent">${totalProfit.toLocaleString()}</div>
        </div>
      </div>

      {/* Investments Table */}
      <div className="bg-brand-card border border-gray-800 rounded-2xl overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Your Investments</h2>
          <Link to="/invest" className="text-brand-accent text-sm hover:underline">+ New Investment</Link>
        </div>
        {loadingData ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : investments.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500 mb-4">No investments yet</p>
            <Link to="/invest" className="text-brand-accent hover:underline">Make your first investment</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-500 border-b border-gray-800">
                  <th className="px-6 py-3">Crypto</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">Expected Return</th>
                  <th className="px-6 py-3">Plan</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {investments.map(inv => (
                  <tr key={inv.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                    <td className="px-6 py-4 text-white capitalize">{inv.crypto}</td>
                    <td className="px-6 py-4 text-white">${inv.amount?.toLocaleString()}</td>
                    <td className="px-6 py-4 text-brand-green">${inv.expected_return?.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-400 capitalize">{inv.plan}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        inv.status === 'active' ? 'bg-green-500/10 text-green-400' :
                        inv.status === 'completed' ? 'bg-blue-500/10 text-blue-400' :
                        'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {inv.created_at ? new Date(inv.created_at).toLocaleDateString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payments Table */}
      <div className="bg-brand-card border border-gray-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Payment History</h2>
          <Link to="/payment" className="text-brand-accent text-sm hover:underline">+ New Payment</Link>
        </div>
        {loadingData ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : payments.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500 mb-4">No payments yet</p>
            <Link to="/payment" className="text-brand-accent hover:underline">Make your first payment</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-500 border-b border-gray-800">
                  <th className="px-6 py-3">Method</th>
                  <th className="px-6 py-3">Amount</th>
                  <th className="px-6 py-3">TX Hash</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(pay => (
                  <tr key={pay.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                    <td className="px-6 py-4 text-white uppercase">{pay.payment_method}</td>
                    <td className="px-6 py-4 text-white">${pay.amount?.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-400 text-sm font-mono">
                      {pay.tx_hash?.slice(0, 12)}...
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        pay.status === 'verified' ? 'bg-green-500/10 text-green-400' :
                        'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {pay.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {pay.created_at ? new Date(pay.created_at).toLocaleDateString() : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
