import { useState } from 'react'
import { useCryptoPrices } from '../hooks/useCryptoPrices'
import { supabase } from '../lib/supabase'

const PLANS = [
  { id: 'starter', name: 'Starter', min: 100, max: 499, returnPct: 50, duration: '30 days' },
  { id: 'growth', name: 'Growth', min: 500, max: 4999, returnPct: 50, duration: '30 days' },
  { id: 'premium', name: 'Premium', min: 5000, max: 49999, returnPct: 50, duration: '30 days' },
  { id: 'elite', name: 'Elite', min: 50000, max: null, returnPct: 50, duration: '30 days' },
]

export default function Invest({ user, walletAddress, walletType, connectWallet }) {
  const { prices } = useCryptoPrices()
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin')
  const [amount, setAmount] = useState('')
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleInvest = async () => {
    if (!walletAddress) {
      alert('Please connect your wallet first')
      return
    }
    const numAmount = parseFloat(amount)
    if (!numAmount || numAmount < 100) {
      alert('Minimum investment is $100')
      return
    }
    if (!selectedPlan) {
      alert('Please select an investment plan')
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase.from('investments').insert({
        wallet_address: walletAddress,
        wallet_type: walletType,
        crypto: selectedCrypto,
        amount: numAmount,
        plan: selectedPlan,
        return_pct: 50,
        expected_return: numAmount * 1.5,
        status: 'pending',
        user_id: user?.id || null,
      })
      if (error) throw error
      setSuccess(true)
      setAmount('')
      setSelectedPlan(null)
    } catch (err) {
      alert('Investment submission failed. Please try again.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const estimatedReturn = amount ? (parseFloat(amount) * 1.5).toFixed(2) : '0.00'
  const cryptoAmount = amount && prices[selectedCrypto]?.price
    ? (parseFloat(amount) / prices[selectedCrypto].price).toFixed(8)
    : '0.00000000'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Investment Plans</h1>
        <p className="text-gray-400 text-lg">
          Earn <span className="text-brand-green font-bold">50% returns</span> on all investments of $100 and above
        </p>
      </div>

      {success && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-8 text-center">
          <p className="text-green-400 font-medium">Investment submitted successfully! Track it in your Dashboard.</p>
          <button onClick={() => setSuccess(false)} className="text-green-300 text-sm mt-2 underline">Dismiss</button>
        </div>
      )}

      {/* Plans Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {PLANS.map(plan => (
          <button
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`bg-brand-card border rounded-2xl p-6 text-left transition-all ${
              selectedPlan === plan.id
                ? 'border-brand-accent shadow-lg shadow-brand-accent/20'
                : 'border-gray-800 hover:border-gray-700'
            }`}
          >
            <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
            <div className="text-brand-accent text-2xl font-bold mb-2">{plan.returnPct}% Return</div>
            <div className="text-gray-400 text-sm mb-3">
              ${plan.min.toLocaleString()} - {plan.max ? `$${plan.max.toLocaleString()}` : 'Unlimited'}
            </div>
            <div className="text-gray-500 text-xs">Duration: {plan.duration}</div>
          </button>
        ))}
      </div>

      {/* Investment Form */}
      <div className="max-w-xl mx-auto bg-brand-card border border-gray-800 rounded-2xl p-8">
        <h2 className="text-xl font-bold text-white mb-6">Make an Investment</h2>

        {/* Crypto Selection */}
        <div className="mb-6">
          <label className="block text-sm text-gray-400 mb-2">Select Cryptocurrency</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedCrypto('bitcoin')}
              className={`flex items-center gap-3 p-3 rounded-xl border transition ${
                selectedCrypto === 'bitcoin'
                  ? 'border-brand-accent bg-brand-accent/10'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <span className="text-2xl">₿</span>
              <div className="text-left">
                <div className="text-white font-medium text-sm">Bitcoin</div>
                <div className="text-gray-500 text-xs">
                  ${prices.bitcoin?.price?.toLocaleString() || '---'}
                </div>
              </div>
            </button>
            <button
              onClick={() => setSelectedCrypto('solana')}
              className={`flex items-center gap-3 p-3 rounded-xl border transition ${
                selectedCrypto === 'solana'
                  ? 'border-brand-solana bg-brand-solana/10'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <span className="text-2xl">◎</span>
              <div className="text-left">
                <div className="text-white font-medium text-sm">Solana</div>
                <div className="text-gray-500 text-xs">
                  ${prices.solana?.price?.toLocaleString() || '---'}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Amount */}
        <div className="mb-6">
          <label className="block text-sm text-gray-400 mb-2">Investment Amount (USD)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100.00"
              min="100"
              className="w-full bg-brand-dark border border-gray-700 rounded-xl pl-8 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-accent transition"
            />
          </div>
          <div className="text-gray-500 text-xs mt-2">Minimum investment: $100</div>
        </div>

        {/* Estimate */}
        <div className="bg-brand-dark rounded-xl p-4 mb-6 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">You invest</span>
            <span className="text-white">${amount || '0.00'} ({cryptoAmount} {selectedCrypto === 'bitcoin' ? 'BTC' : 'SOL'})</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Return rate</span>
            <span className="text-brand-green">+50%</span>
          </div>
          <div className="border-t border-gray-800 pt-2 flex justify-between">
            <span className="text-gray-400 font-medium">Expected return</span>
            <span className="text-brand-green font-bold text-lg">${estimatedReturn}</span>
          </div>
        </div>

        {/* Wallet Status */}
        {!walletAddress && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-6">
            <p className="text-yellow-400 text-sm mb-2">Connect a wallet to invest</p>
            <div className="flex gap-2">
              <button
                onClick={() => connectWallet('metamask')}
                className="text-xs bg-brand-accent/20 text-brand-accent px-3 py-1.5 rounded-lg hover:bg-brand-accent/30 transition"
              >
                MetaMask
              </button>
              <button
                onClick={() => connectWallet('phantom')}
                className="text-xs bg-brand-solana/20 text-brand-solana px-3 py-1.5 rounded-lg hover:bg-brand-solana/30 transition"
              >
                Phantom
              </button>
            </div>
          </div>
        )}

        <button
          onClick={handleInvest}
          disabled={submitting || !walletAddress || !amount || parseFloat(amount) < 100 || !selectedPlan}
          className="w-full bg-gradient-to-r from-brand-accent to-brand-solana text-white font-semibold py-3.5 rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? 'Processing...' : 'Submit Investment'}
        </button>
      </div>
    </div>
  )
}
