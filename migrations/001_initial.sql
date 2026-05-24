-- SpendWise AI — Supabase Migration 001
-- Run this in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Audits table: stores each completed audit
CREATE TABLE IF NOT EXISTS audits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  public_id TEXT UNIQUE NOT NULL,
  input_data JSONB NOT NULL,
  result_data JSONB NOT NULL,
  total_monthly_savings DECIMAL(10, 2) NOT NULL DEFAULT 0,
  total_annual_savings DECIMAL(10, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Leads table: stores email capture data  
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  audit_id UUID REFERENCES audits(id) ON DELETE SET NULL,
  audit_public_id TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  role TEXT,
  team_size INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Rate limiting table: tracks recent API calls per IP
CREATE TABLE IF NOT EXISTS rate_limits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ip_hash TEXT NOT NULL,
  endpoint TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS audits_public_id_idx ON audits(public_id);
CREATE INDEX IF NOT EXISTS audits_created_at_idx ON audits(created_at DESC);
CREATE INDEX IF NOT EXISTS leads_audit_public_id_idx ON leads(audit_public_id);
CREATE INDEX IF NOT EXISTS leads_email_idx ON leads(email);
CREATE INDEX IF NOT EXISTS rate_limits_ip_endpoint_idx ON rate_limits(ip_hash, endpoint, created_at DESC);

-- Row Level Security: audits are publicly readable (for shared links)
ALTER TABLE audits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Audits are publicly readable" ON audits
  FOR SELECT USING (true);

CREATE POLICY "Anyone can insert audits" ON audits
  FOR INSERT WITH CHECK (true);

-- Leads are NOT publicly readable (private)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Leads insert only" ON leads
  FOR INSERT WITH CHECK (true);

-- Rate limits: service role only
ALTER TABLE rate_limits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Rate limits service role only" ON rate_limits
  USING (auth.role() = 'service_role');

-- Cleanup old rate limit records (run via pg_cron if available)
-- DELETE FROM rate_limits WHERE created_at < NOW() - INTERVAL '1 hour';
