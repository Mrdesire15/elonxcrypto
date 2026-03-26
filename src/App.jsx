import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Invest from './pages/Invest'
import Dashboard from './pages/Dashboard'
import Payment from './pages/Payment'
import { supabase } from './lib/supabase'

export default function App() {
  const [user, setUser] = useState(null)
  const [walletAddress, setWalletAddress] = useState(null)
  const [walletType, setWalletType] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const connectWallet = async (type) => {
    try {
      if (type === 'metamask') {
        if (!window.ethereum) {
          alert('Please install MetaMask to connect your Bitcoin/ETH wallet')
          return
        }
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        setWalletAddress(accounts[0])
        setWalletType('metamask')
      } else if (type === 'phantom') {
        if (!window.solana?.isPhantom) {
          alert('Please install Phantom wallet to connect your Solana wallet')
          return
        }
        const resp = await window.solana.connect()
        setWalletAddress(resp.publicKey.toString())
        setWalletType('phantom')
      }
    } catch (err) {
      console.error('Wallet connection failed:', err)
    }
  }

  const disconnectWallet = () => {
    setWalletAddress(null)
    setWalletType(null)
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-brand-dark">
        <Navbar
          user={user}
          walletAddress={walletAddress}
          walletType={walletType}
          connectWallet={connectWallet}
          disconnectWallet={disconnectWallet}
        />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home connectWallet={connectWallet} />} />
            <Route
              path="/invest"
              element={
                <Invest
                  user={user}
                  walletAddress={walletAddress}
                  walletType={walletType}
                  connectWallet={connectWallet}
                />
              }
            />
            <Route
              path="/dashboard"
              element={
                <Dashboard user={user} walletAddress={walletAddress} />
              }
            />
            <Route
              path="/payment"
              element={
                <Payment user={user} walletAddress={walletAddress} />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
