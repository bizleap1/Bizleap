-- Reviewable local SQL schema migration for Bizleap INC Lead Intake (Phase 6 Hardening).
-- IMPORTANT: Do NOT run automatically against production without owner review and backup.
-- Execute in Supabase SQL Editor only after owner confirmation.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.bizleap_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  request_id TEXT NOT NULL UNIQUE,
  inquiry_type TEXT NOT NULL CHECK (
    inquiry_type IN ('project_enquiry', 'career_application', 'seo_audit_enquiry')
  ),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 254),
  phone TEXT NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 25),
  branch_selected TEXT NOT NULL DEFAULT 'nagpur',
  source_page TEXT NOT NULL DEFAULT '/contact',
  website_audited TEXT,
  seo_score TEXT,
  perf_score TEXT,
  role_applied TEXT,
  portfolio_url TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'Completed',
  consent_granted BOOLEAN NOT NULL DEFAULT TRUE,
  notification_sent BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_bizleap_leads_created_at
  ON public.bizleap_leads (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_bizleap_leads_inquiry_type_created
  ON public.bizleap_leads (inquiry_type, created_at DESC);

-- Strict Row Level Security: block all unauthenticated/public anon SELECT reads.
-- Server APIs MUST authenticate using server-only SUPABASE_SERVICE_ROLE_KEY.
ALTER TABLE public.bizleap_leads ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.bizleap_leads FROM anon;
REVOKE ALL ON TABLE public.bizleap_leads FROM authenticated;
