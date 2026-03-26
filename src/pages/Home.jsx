import { useCryptoPrices } from '../hooks/useCryptoPrices'
import PriceCard from '../components/PriceCard'
import { Link } from 'react-router-dom'

export default function Home({ connectWallet }) {
  const { prices, loading, error } = useCryptoPrices()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 via-transparent to-brand-solana/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-brand-accent text-sm font-medium">Live Markets</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Invest in <span className="gradient-text">Bitcoin</span> &{' '}
              <span className="gradient-text">Solana</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Earn up to <span className="text-brand-green font-bold text-2xl">50% returns</span> on investments of $100 and above.
              Connect your wallet, invest, and watch your portfolio grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/invest"
                className="bg-gradient-to-r from-brand-accent to-brand-solana text-white font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition text-lg"
              >
                Start Investing
              </Link>
              <button
                onClick={() => connectWallet('metamask')}
                className="border border-gray-700 text-gray-300 font-medium px-8 py-3.5 rounded-xl hover:bg-brand-card transition text-lg"
              >
                Connect Wallet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Live Prices Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Live Prices</h2>
          {loading && <span className="text-gray-500 text-sm">Updating...</span>}
          {error && <span className="text-red-400 text-sm">API rate limited - retrying...</span>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PriceCard
            name="Bitcoin"
            symbol="BTC"
            price={prices.bitcoin?.price}
            change24h={prices.bitcoin?.change24h}
            icon="₿"
            colorClass="glow-bitcoin"
          />
          <PriceCard
            name="Solana"
            symbol="SOL"
            price={prices.solana?.price}
            change24h={prices.solana?.change24h}
            icon="◎"
            colorClass="glow-solana"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'Connect Wallet', desc: 'Link your MetaMask or Phantom wallet to the platform securely.' },
            { step: '2', title: 'Choose Investment', desc: 'Pick a Bitcoin or Solana investment plan starting from $100.' },
            { step: '3', title: 'Earn Returns', desc: 'Get 50% returns on your investment. Track everything in your dashboard.' },
          ].map(item => (
            <div key={item.step} className="bg-brand-card border border-gray-800 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-accent to-brand-solana rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-brand-card border border-gray-800 rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '50%', label: 'Investment Returns' },
            { value: '$100', label: 'Minimum Investment' },
            { value: '24/7', label: 'Market Access' },
            { value: '2', label: 'Supported Chains' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
