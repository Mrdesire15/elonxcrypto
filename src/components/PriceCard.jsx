export default function PriceCard({ name, symbol, price, change24h, icon, colorClass }) {
  const isPositive = change24h >= 0
  return (
    <div className={`bg-brand-card border border-gray-800 rounded-2xl p-6 ${colorClass}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{icon}</span>
          <div>
            <h3 className="text-white font-bold text-lg">{name}</h3>
            <span className="text-gray-500 text-sm">{symbol}</span>
          </div>
        </div>
        <span className={`text-sm font-medium px-2 py-1 rounded-full ${
          isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isPositive ? '+' : ''}{change24h?.toFixed(2)}%
        </span>
      </div>
      <div className="text-3xl font-bold text-white">
        ${price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
      <div className="mt-2 text-xs text-gray-500">Live price · Updates every 30s</div>
    </div>
  )
}
