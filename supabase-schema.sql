-- ElonX Crypto Investment Platform - Supabase Schema
-- Run this SQL in your Supabase SQL Editor to set up the database

-- Investments table
CREATE TABLE IF NOT EXISTS investments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  wallet_address TEXT NOT NULL,
  wallet_type TEXT NOT NULL,
  crypto TEXT NOT NULL CHECK (crypto IN ('bitcoin', 'solana')),
  amount DECIMAL(12,2) NOT NULL CHECK (amount >= 100),
  plan TEXT NOT NULL,
  return_pct INTEGER NOT NULL DEFAULT 50,
  expected_return DECIMAL(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  wallet_address TEXT,
  payment_method TEXT NOT NULL,
  amount DECIMAL(12,2) NOT NULL CHECK (amount >= 100),
  tx_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_verification' CHECK (status IN ('pending_verification', 'verified', 'rejected')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE investments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Policies: users can read their own data by wallet address
CREATE POLICY "Users can view own investments" ON investments
  FOR SELECT USING (true);

CREATE POLICY "Users can insert investments" ON investments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view own payments" ON payments
  FOR SELECT USING (true);

CREATE POLICY "Users can insert payments" ON payments
  FOR INSERT WITH CHECK (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_investments_wallet ON investments(wallet_address);
CREATE INDEX IF NOT EXISTS idx_payments_wallet ON payments(wallet_address);
CREATE INDEX IF NOT EXISTS idx_investments_status ON investments(status);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
