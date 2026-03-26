import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ user, walletAddress, walletType, connectWallet, disconnectWallet }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [walletMenuOpen, setWalletMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/invest', label: 'Invest' },
    { to: '/payment', label: 'Payment' },
    { to: '/dashboard', label: 'Dashboard' },
  ]

  const shortAddr = walletAddress
    ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
    : null

  return (
    <nav className="bg-brand-darker/90 backdrop-blur-md border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold gradient-text">ElonX</span>
            <span className="text-xs bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded-full">CRYPTO</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-brand-accent'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {walletAddress ? (
              <div className="relative">
                <button
                  onClick={() => setWalletMenuOpen(!walletMenuOpen)}
                  className="flex items-center gap-2 bg-brand-card border border-gray-700 rounded-lg px-3 py-2 text-sm"
                >
                  <span className={`w-2 h-2 rounded-full ${walletType === 'phantom' ? 'bg-brand-solana' : 'bg-brand-accent'}`}></span>
                  <span className="text-gray-300">{shortAddr}</span>
                </button>
                {walletMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-brand-card border border-gray-700 rounded-lg shadow-xl py-1">
                    <div className="px-3 py-2 text-xs text-gray-500 border-b border-gray-700">
                      {walletType === 'phantom' ? 'Solana (Phantom)' : 'MetaMask'}
                    </div>
                    <button
                      onClick={() => { disconnectWallet(); setWalletMenuOpen(false) }}
                      className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-gray-800"
                    >
                      Disconnect Wallet
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setWalletMenuOpen(!walletMenuOpen)}
                  className="bg-gradient-to-r from-brand-accent to-brand-solana text-white font-medium text-sm px-4 py-2 rounded-lg hover:opacity-90 transition"
                >
                  Connect Wallet
                </button>
                {walletMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-brand-card border border-gray-700 rounded-lg shadow-xl py-1 z-50">
                    <button
                      onClick={() => { connectWallet('metamask'); setWalletMenuOpen(false) }}
                      className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 flex items-center gap-3"
                    >
                      <span className="w-6 h-6 bg-brand-accent rounded-full flex items-center justify-center text-xs font-bold text-white">M</span>
                      MetaMask (Bitcoin/ETH)
                    </button>
                    <button
                      onClick={() => { connectWallet('phantom'); setWalletMenuOpen(false) }}
                      className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 flex items-center gap-3"
                    >
                      <span className="w-6 h-6 bg-brand-solana rounded-full flex items-center justify-center text-xs font-bold text-white">P</span>
                      Phantom (Solana)
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-gray-400 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800 mt-2 pt-2">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block py-2 text-sm ${
                  location.pathname === link.to ? 'text-brand-accent' : 'text-gray-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
