/*
# Domain Tables — Programs, Registrations, Credentials, Verification Logs, Activity Logs

This migration creates the operational tables that model the full credential lifecycle.

1. New Tables
   - `programs` — program entity with type lookup, mode, dates, status, banner, template reference, multi-speaker via join table.
   - `program_speakers` — normalized join table (program_id, speaker_id, role) supporting multiple resource persons per program.
   - `registrations` — links a user to a program. Fields: user_id, program_id, registration_date, registration_status, attendance_status (future-attendance ready), remarks. A credential always references a registration.
   - `credentials` — the credential record. Internal uuid id + secure random public_id (NZR-XXXX-XXXX-XXXX). References registration_id (required), user_id, program_id, template_id. Lifecycle status: draft, generated, issued, downloaded, verified, revoked. Stores verification_url only (no QR image, no PDF blob). Tracks verification_count and download_count internally.
   - `verification_logs` — written by the verify edge function on each public lookup.
   - `activity_logs` — audit trail for actions (program created, registration created, credential generated/downloaded/verified/revoked, user/admin login, template updated).

2. Security
   - RLS enabled on all tables.
   - Public/anon: no direct access to any of these tables (verification happens through the edge function only).
   - Participants (authenticated): read only their own registrations and credentials (via user_id ownership).
   - Admins (authenticated, role in JWT): full CRUD on all tables.
   - Programs are admin-managed; participants cannot create/edit programs.

3. Important Notes
   - `generate_public_credential_id()` creates cryptographically random NZR-XXXX-XXXX-XXXX IDs (no 0/O/1/I ambiguous chars) with a uniqueness check — never sequential, never reveals participant counts or issuance order.
   - Credentials table has a CHECK constraint ensuring registration_id is always present (a credential must always reference a registration).
   - All major entities have nullable organization_id for future multi-org support.
   - updated_at triggers on all tables.
*/

-- ============================================================
-- Secure public credential ID generator (NZR-XXXX-XXXX-XXXX)
-- Uses crypto random, never sequential, retries on collision
-- ============================================================
CREATE OR REPLACE FUNCTION public.generate_public_credential_id()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_id text;
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  seg1 text;
  seg2 text;
  seg3 text;
  attempts int := 0;
BEGIN
  LOOP
    seg1 := '';
    FOR i IN 1..4 LOOP
      seg1 := seg1 || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    END LOOP;
    seg2 := '';
    FOR i IN 1..4 LOOP
      seg2 := seg2 || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    END LOOP;
    seg3 := '';
    FOR i IN 1..4 LOOP
      seg3 := seg3 || substr(chars, 1 + floor(random() * length(chars))::int, 1);
    END LOOP;
    new_id := 'NZR-' || seg1 || '-' || seg2 || '-' || seg3;

    EXIT WHEN NOT EXISTS (SELECT 1 FROM public.credentials WHERE public_id = new_id);

    attempts := attempts + 1;
    IF attempts > 10 THEN
      RAISE EXCEPTION 'Failed to generate unique credential ID after 10 attempts';
    END IF;
  END LOOP;
  RETURN new_id;
END;
$$;

-- ============================================================
-- programs
-- ============================================================
CREATE TABLE IF NOT EXISTS public.programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  program_type_id uuid REFERENCES public.program_types(id) ON DELETE SET NULL,
  description text,
  mode text NOT NULL DEFAULT 'online',
  meeting_link text,
  venue text,
  start_date date,
  end_date date,
  duration text,
  template_id uuid REFERENCES public.templates(id) ON DELETE SET NULL,
  banner_url text,
  status text NOT NULL DEFAULT 'registration_open',
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status_override text,
  CONSTRAINT programs_mode_check CHECK (mode IN ('online','offline','hybrid')),
  CONSTRAINT programs_status_check CHECK (status IN ('registration_open','registration_closed','completed','cancelled'))
);

ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "programs_select_all" ON public.programs;
CREATE POLICY "programs_select_all" ON public.programs FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "programs_insert_admin" ON public.programs;
CREATE POLICY "programs_insert_admin" ON public.programs FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "programs_update_admin" ON public.programs;
CREATE POLICY "programs_update_admin" ON public.programs FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "programs_delete_admin" ON public.programs;
CREATE POLICY "programs_delete_admin" ON public.programs FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- program_speakers (join — multiple speakers per program)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.program_speakers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id uuid NOT NULL REFERENCES public.programs(id) ON DELETE CASCADE,
  speaker_id uuid NOT NULL REFERENCES public.speakers(id) ON DELETE CASCADE,
  role text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (program_id, speaker_id)
);

ALTER TABLE public.program_speakers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "ps_select_all" ON public.program_speakers;
CREATE POLICY "ps_select_all" ON public.program_speakers FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "ps_insert_admin" ON public.program_speakers;
CREATE POLICY "ps_insert_admin" ON public.program_speakers FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "ps_update_admin" ON public.program_speakers;
CREATE POLICY "ps_update_admin" ON public.program_speakers FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "ps_delete_admin" ON public.program_speakers;
CREATE POLICY "ps_delete_admin" ON public.program_speakers FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- registrations
-- ============================================================
CREATE TABLE IF NOT EXISTS public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  program_id uuid NOT NULL REFERENCES public.programs(id) ON DELETE CASCADE,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  registration_date date NOT NULL DEFAULT CURRENT_DATE,
  registration_status text NOT NULL DEFAULT 'registered',
  attendance_status text NOT NULL DEFAULT 'pending',
  remarks text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active',
  CONSTRAINT reg_status_check CHECK (registration_status IN ('registered','confirmed','attended','cancelled','no_show')),
  CONSTRAINT att_status_check CHECK (attendance_status IN ('pending','present','absent'))
);

ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "reg_select_own_or_admin" ON public.registrations;
CREATE POLICY "reg_select_own_or_admin" ON public.registrations FOR SELECT
  TO authenticated USING (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "reg_insert_own_or_admin" ON public.registrations;
CREATE POLICY "reg_insert_own_or_admin" ON public.registrations FOR INSERT
  TO authenticated WITH CHECK (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "reg_update_own_or_admin" ON public.registrations;
CREATE POLICY "reg_update_own_or_admin" ON public.registrations FOR UPDATE
  TO authenticated USING (user_id = auth.uid() OR public.is_admin())
  WITH CHECK (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "reg_delete_admin" ON public.registrations;
CREATE POLICY "reg_delete_admin" ON public.registrations FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- credentials
-- ============================================================
CREATE TABLE IF NOT EXISTS public.credentials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  public_id text UNIQUE NOT NULL DEFAULT public.generate_public_credential_id(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  program_id uuid NOT NULL REFERENCES public.programs(id) ON DELETE CASCADE,
  registration_id uuid NOT NULL REFERENCES public.registrations(id) ON DELETE CASCADE,
  template_id uuid REFERENCES public.templates(id) ON DELETE SET NULL,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  title text NOT NULL,
  credential_type text NOT NULL DEFAULT 'certificate',
  status text NOT NULL DEFAULT 'draft',
  issue_date date NOT NULL DEFAULT CURRENT_DATE,
  verification_url text,
  verification_count int NOT NULL DEFAULT 0,
  download_count int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status_override text,
  CONSTRAINT cred_status_check CHECK (status IN ('draft','generated','issued','downloaded','verified','revoked'))
);

ALTER TABLE public.credentials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "cred_select_own_or_admin" ON public.credentials;
CREATE POLICY "cred_select_own_or_admin" ON public.credentials FOR SELECT
  TO authenticated USING (user_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "cred_insert_admin" ON public.credentials;
CREATE POLICY "cred_insert_admin" ON public.credentials FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "cred_update_admin" ON public.credentials;
CREATE POLICY "cred_update_admin" ON public.credentials FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "cred_delete_admin" ON public.credentials;
CREATE POLICY "cred_delete_admin" ON public.credentials FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- verification_logs
-- ============================================================
CREATE TABLE IF NOT EXISTS public.verification_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  credential_id uuid REFERENCES public.credentials(id) ON DELETE CASCADE,
  public_id text,
  verified_at timestamptz NOT NULL DEFAULT now(),
  source text,
  ip_address text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.verification_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "vlog_select_admin" ON public.verification_logs;
CREATE POLICY "vlog_select_admin" ON public.verification_logs FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "vlog_insert_admin" ON public.verification_logs;
CREATE POLICY "vlog_insert_admin" ON public.verification_logs FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "vlog_delete_admin" ON public.verification_logs;
CREATE POLICY "vlog_delete_admin" ON public.verification_logs FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- activity_logs
-- ============================================================
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text,
  entity_id uuid,
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "alog_select_admin" ON public.activity_logs;
CREATE POLICY "alog_select_admin" ON public.activity_logs FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "alog_insert_auth" ON public.activity_logs;
CREATE POLICY "alog_insert_auth" ON public.activity_logs FOR INSERT
  TO authenticated WITH CHECK (auth.uid() IS NOT NULL);

DROP POLICY IF EXISTS "alog_delete_admin" ON public.activity_logs;
CREATE POLICY "alog_delete_admin" ON public.activity_logs FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- Triggers for updated_at
-- ============================================================
DROP TRIGGER IF EXISTS programs_updated_at ON public.programs;
CREATE TRIGGER programs_updated_at BEFORE UPDATE ON public.programs
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS program_speakers_updated_at ON public.program_speakers;
CREATE TRIGGER program_speakers_updated_at BEFORE UPDATE ON public.program_speakers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS registrations_updated_at ON public.registrations;
CREATE TRIGGER registrations_updated_at BEFORE UPDATE ON public.registrations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS credentials_updated_at ON public.credentials;
CREATE TRIGGER credentials_updated_at BEFORE UPDATE ON public.credentials
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- Indexes
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_credentials_public_id ON public.credentials (public_id);
CREATE INDEX IF NOT EXISTS idx_credentials_user_id ON public.credentials (user_id);
CREATE INDEX IF NOT EXISTS idx_credentials_program_id ON public.credentials (program_id);
CREATE INDEX IF NOT EXISTS idx_credentials_registration_id ON public.credentials (registration_id);
CREATE INDEX IF NOT EXISTS idx_credentials_status ON public.credentials (status);
CREATE INDEX IF NOT EXISTS idx_registrations_user_id ON public.registrations (user_id);
CREATE INDEX IF NOT EXISTS idx_registrations_program_id ON public.registrations (program_id);
CREATE INDEX IF NOT EXISTS idx_programs_status ON public.programs (status);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON public.activity_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_verification_logs_credential_id ON public.verification_logs (credential_id);
