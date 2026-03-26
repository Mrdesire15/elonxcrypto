import { useState } from 'react'
import { supabase } from '../lib/supabase'

const PAYMENT_METHODS = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', icon: '₿', address: 'bc1q...your-btc-address', color: 'brand-accent' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', icon: '◎', address: 'Your...SOL-address', color: 'brand-solana' },
  { id: 'usdt', name: 'USDT (ERC-20)', symbol: 'USDT', icon: '₮', address: '0x...your-usdt-address', color: 'green-400' },
  { id: 'bank', name: 'Bank Transfer', symbol: 'USD', icon: '🏦', address: 'Contact support for bank details', color: 'blue-400' },
]

export default function Payment({ user, walletAddress }) {
  const [selectedMethod, setSelectedMethod] = useState(null)
  const [amount, setAmount] = useState('')
  const [txHash, setTxHash] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmitPayment = async () => {
    if (!selectedMethod || !amount || !txHash) {
      alert('Please fill in all fields')
      return
    }
    if (parseFloat(amount) < 100) {
      alert('Minimum payment is $100')
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase.from('payments').insert({
        wallet_address: walletAddress || null,
        payment_method: selectedMethod,
        amount: parseFloat(amount),
        tx_hash: txHash,
        status: 'pending_verification',
        user_id: user?.id || null,
      })
      if (error) throw error
      setSuccess(true)
      setAmount('')
      setTxHash('')
      setSelectedMethod(null)
    } catch (err) {
      alert('Payment submission failed. Please try again.')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Payment Gateway</h1>
        <p className="text-gray-400 text-lg">
          Fund your investment account using any of the supported payment methods
        </p>
      </div>

      {success && (
        <div className="max-w-2xl mx-auto bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-8 text-center">
          <p className="text-green-400 font-medium">Payment submitted! It will be verified within 24 hours.</p>
          <button onClick={() => setSuccess(false)} className="text-green-300 text-sm mt-2 underline">Dismiss</button>
        </div>
      )}

      {/* Payment Methods */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {PAYMENT_METHODS.map(method => (
          <button
            key={method.id}
            onClick={() => setSelectedMethod(method.id)}
            className={`bg-brand-card border rounded-2xl p-6 text-left transition-all ${
              selectedMethod === method.id
                ? `border-${method.color} shadow-lg`
                : 'border-gray-800 hover:border-gray-700'
            }`}
          >
            <span className="text-3xl mb-3 block">{method.icon}</span>
            <h3 className="text-white font-bold">{method.name}</h3>
            <p className="text-gray-500 text-sm">{method.symbol}</p>
          </button>
        ))}
      </div>

      {/* Payment Details */}
      {selectedMethod && (
        <div className="max-w-xl mx-auto bg-brand-card border border-gray-800 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-white mb-6">
            Pay with {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.name}
          </h2>

          {/* Receiving Address */}
          <div className="bg-brand-dark rounded-xl p-4 mb-6">
            <label className="block text-xs text-gray-500 mb-1">Send payment to this address</label>
            <div className="flex items-center justify-between gap-2">
              <code className="text-brand-accent text-sm break-all">
                {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.address}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(PAYMENT_METHODS.find(m => m.id === selectedMethod)?.address)}
                className="text-gray-500 hover:text-white text-xs shrink-0"
              >
                Copy
              </button>
            </div>
          </div>

          {/* Amount */}
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">Amount (USD)</label>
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
          </div>

          {/* Transaction Hash */}
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-2">Transaction Hash / Reference</label>
            <input
              type="text"
              value={txHash}
              onChange={(e) => setTxHash(e.target.value)}
              placeholder="Enter your transaction hash or payment reference"
              className="w-full bg-brand-dark border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-accent transition"
            />
          </div>

          {/* Return Info */}
          {amount && parseFloat(amount) >= 100 && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Your investment return (50%)</span>
                <span className="text-brand-green font-bold text-lg">
                  ${(parseFloat(amount) * 1.5).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={handleSubmitPayment}
            disabled={submitting || !amount || !txHash}
            className="w-full bg-gradient-to-r from-brand-accent to-brand-solana text-white font-semibold py-3.5 rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Submitting...' : 'Confirm Payment'}
          </button>
        </div>
      )}
    </div>
  )
}
