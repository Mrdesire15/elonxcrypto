import { useState, useEffect, useCallback } from 'react'

export function useCryptoPrices() {
  const [prices, setPrices] = useState({ bitcoin: null, solana: null })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPrices = useCallback(async () => {
    try {
      const res = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,solana&vs_currencies=usd&include_24hr_change=true'
      )
      if (!res.ok) throw new Error('Failed to fetch prices')
      const data = await res.json()
      setPrices({
        bitcoin: {
          price: data.bitcoin.usd,
          change24h: data.bitcoin.usd_24h_change,
        },
        solana: {
          price: data.solana.usd,
          change24h: data.solana.usd_24h_change,
        },
      })
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 30000)
    return () => clearInterval(interval)
  }, [fetchPrices])

  return { prices, loading, error, refetch: fetchPrices }
}
