export default function Footer() {
  return (
    <footer className="bg-brand-darker border-t border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold gradient-text mb-3">ElonX Crypto</h3>
            <p className="text-gray-500 text-sm">
              Your trusted Bitcoin & Solana investment platform. Invest smart, earn returns.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="/invest" className="hover:text-brand-accent transition">Investment Plans</a></li>
              <li><a href="/payment" className="hover:text-brand-accent transition">Payment Gateway</a></li>
              <li><a href="/dashboard" className="hover:text-brand-accent transition">Dashboard</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-3">Supported Wallets</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>MetaMask (Bitcoin/ETH)</li>
              <li>Phantom (Solana)</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-800 text-center text-gray-600 text-xs">
          &copy; {new Date().getFullYear()} ElonX Crypto. All rights reserved. Investment involves risk.
        </div>
      </div>
    </footer>
  )
}
