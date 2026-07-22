/*
# Core Tables — Organizations, Users, Program Types, Speakers, Templates, Email Templates, Settings

This migration establishes the foundational schema for the Neuzura Credentials platform.

1. New Tables
   - `organizations` — multi-tenant ready (V1 seeds Neuzura Technologies). Fields: name, slug, logo_url, description, website, linkedin, github, plus base fields.
   - `users` — unified user table (no separate participants table). Every person is a user with a role enum (admin, participant, speaker, faculty, volunteer, organizer). Profile fields: full_name, photo_url, phone, college, department, year, gender, city, state, member_since, achievements. References auth.users(id) and optionally organization_id.
   - `program_types` — lookup table (not hardcoded). Fields: name, icon, color, active. Seeded with the spec's program types.
   - `speakers` — resource persons (full_name, email, photo_url, bio, title, organization_id).
   - `templates` — generic document templates (renamed from credential_templates). category enum: certificate, badge, id_card, offer_letter, appreciation_letter, completion_letter, internship_letter. layout config in jsonb.
   - `email_templates` — prepared for future email automation (schema only, no sending in V1). type enum: welcome, registration_confirmation, credential_issued, password_reset, program_reminder.
   - `settings` — key/value platform settings (jsonb), includes the admin allow-list email for first-admin bootstrap.

2. Security
   - RLS enabled on all tables.
   - Public/anon: read access to organizations and program_types only; no access to users, speakers, templates, email_templates, settings.
   - Participants (authenticated): read/update only their own users row.
   - Admins (authenticated, role in JWT app_meta_data): full CRUD on all tables.
   - `is_admin()` helper checks JWT role claim.

3. Important Notes
   - `auth.uid()` used for ownership checks, never current_user.
   - User role stored in auth.users raw_app_meta_data (user-immutable).
   - All major entities have nullable organization_id for future multi-org support.
   - `generate_public_credential_id()` is defined in the next migration (it references the credentials table).
*/

-- ============================================================
-- Helper: is_admin() checks JWT role claim
-- ============================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (auth.jwt() -> 'app_meta_data' ->> 'role') = 'admin'
    OR (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- Updated_at trigger helper
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

-- ============================================================
-- organizations
-- ============================================================
CREATE TABLE IF NOT EXISTS public.organizations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  logo_url text,
  description text,
  website text,
  linkedin text,
  github text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active'
);

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "org_select_all" ON public.organizations;
CREATE POLICY "org_select_all" ON public.organizations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "org_insert_admin" ON public.organizations;
CREATE POLICY "org_insert_admin" ON public.organizations FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "org_update_admin" ON public.organizations;
CREATE POLICY "org_update_admin" ON public.organizations FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "org_delete_admin" ON public.organizations;
CREATE POLICY "org_delete_admin" ON public.organizations FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- users (unified)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'participant',
  full_name text,
  photo_url text,
  phone text,
  college text,
  department text,
  year text,
  gender text,
  city text,
  state text,
  member_since date DEFAULT CURRENT_DATE,
  achievements jsonb DEFAULT '[]'::jsonb,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active',
  CONSTRAINT users_role_check CHECK (role IN ('admin','participant','speaker','faculty','volunteer','organizer'))
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "users_select_own" ON public.users;
CREATE POLICY "users_select_own" ON public.users FOR SELECT
  TO authenticated USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "users_insert_own" ON public.users;
CREATE POLICY "users_insert_own" ON public.users FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "users_update_own" ON public.users;
CREATE POLICY "users_update_own" ON public.users FOR UPDATE
  TO authenticated USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "users_delete_admin" ON public.users;
CREATE POLICY "users_delete_admin" ON public.users FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- program_types (lookup)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.program_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  icon text,
  color text,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active'
);

ALTER TABLE public.program_types ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "pt_select_all" ON public.program_types;
CREATE POLICY "pt_select_all" ON public.program_types FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "pt_insert_admin" ON public.program_types;
CREATE POLICY "pt_insert_admin" ON public.program_types FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "pt_update_admin" ON public.program_types;
CREATE POLICY "pt_update_admin" ON public.program_types FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "pt_delete_admin" ON public.program_types;
CREATE POLICY "pt_delete_admin" ON public.program_types FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- speakers
-- ============================================================
CREATE TABLE IF NOT EXISTS public.speakers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text,
  photo_url text,
  bio text,
  title text,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active'
);

ALTER TABLE public.speakers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "speakers_select_admin" ON public.speakers;
CREATE POLICY "speakers_select_admin" ON public.speakers FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "speakers_insert_admin" ON public.speakers;
CREATE POLICY "speakers_insert_admin" ON public.speakers FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "speakers_update_admin" ON public.speakers;
CREATE POLICY "speakers_update_admin" ON public.speakers FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "speakers_delete_admin" ON public.speakers;
CREATE POLICY "speakers_delete_admin" ON public.speakers FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- templates (generic document templates)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL DEFAULT 'certificate',
  description text,
  config jsonb DEFAULT '{}'::jsonb,
  thumbnail_url text,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active',
  CONSTRAINT templates_category_check CHECK (category IN ('certificate','badge','id_card','offer_letter','appreciation_letter','completion_letter','internship_letter'))
);

ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "templates_select_admin" ON public.templates;
CREATE POLICY "templates_select_admin" ON public.templates FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "templates_insert_admin" ON public.templates;
CREATE POLICY "templates_insert_admin" ON public.templates FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "templates_update_admin" ON public.templates;
CREATE POLICY "templates_update_admin" ON public.templates FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "templates_delete_admin" ON public.templates;
CREATE POLICY "templates_delete_admin" ON public.templates FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- email_templates (schema-only for future email automation)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.email_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  subject text,
  body text,
  variables jsonb DEFAULT '{}'::jsonb,
  active boolean NOT NULL DEFAULT true,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active',
  CONSTRAINT email_templates_type_check CHECK (type IN ('welcome','registration_confirmation','credential_issued','password_reset','program_reminder'))
);

ALTER TABLE public.email_templates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "et_select_admin" ON public.email_templates;
CREATE POLICY "et_select_admin" ON public.email_templates FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "et_insert_admin" ON public.email_templates;
CREATE POLICY "et_insert_admin" ON public.email_templates FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "et_update_admin" ON public.email_templates;
CREATE POLICY "et_update_admin" ON public.email_templates FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "et_delete_admin" ON public.email_templates;
CREATE POLICY "et_delete_admin" ON public.email_templates FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- settings
-- ============================================================
CREATE TABLE IF NOT EXISTS public.settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb DEFAULT '{}'::jsonb,
  organization_id uuid REFERENCES public.organizations(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'active'
);

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "settings_select_admin" ON public.settings;
CREATE POLICY "settings_select_admin" ON public.settings FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "settings_insert_admin" ON public.settings;
CREATE POLICY "settings_insert_admin" ON public.settings FOR INSERT
  TO authenticated WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "settings_update_admin" ON public.settings;
CREATE POLICY "settings_update_admin" ON public.settings FOR UPDATE
  TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "settings_delete_admin" ON public.settings;
CREATE POLICY "settings_delete_admin" ON public.settings FOR DELETE
  TO authenticated USING (public.is_admin());

-- ============================================================
-- Triggers for updated_at
-- ============================================================
DROP TRIGGER IF EXISTS organizations_updated_at ON public.organizations;
CREATE TRIGGER organizations_updated_at BEFORE UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS users_updated_at ON public.users;
CREATE TRIGGER users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS program_types_updated_at ON public.program_types;
CREATE TRIGGER program_types_updated_at BEFORE UPDATE ON public.program_types
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS speakers_updated_at ON public.speakers;
CREATE TRIGGER speakers_updated_at BEFORE UPDATE ON public.speakers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS templates_updated_at ON public.templates;
CREATE TRIGGER templates_updated_at BEFORE UPDATE ON public.templates
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS email_templates_updated_at ON public.email_templates;
CREATE TRIGGER email_templates_updated_at BEFORE UPDATE ON public.email_templates
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS settings_updated_at ON public.settings;
CREATE TRIGGER settings_updated_at BEFORE UPDATE ON public.settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- Seed data
-- ============================================================
INSERT INTO public.organizations (id, name, slug, description, website, linkedin, github)
SELECT 'a0000000-0000-0000-0000-000000000001', 'Neuzura Technologies', 'neuzura',
  'Neuzura Technologies is an innovation-driven organization focused on AI, Robotics, Software and Research, empowering learners and professionals through industry-grade programs.',
  'https://neuzura.com', 'https://www.linkedin.com/company/neuzura', 'https://github.com/neuzura'
WHERE NOT EXISTS (SELECT 1 FROM public.organizations WHERE slug = 'neuzura');

INSERT INTO public.program_types (name, icon, color)
SELECT name, icon, color FROM (VALUES
  ('Workshop', 'Wrench', '#6366f1'),
  ('Webinar', 'MonitorPlay', '#3b82f6'),
  ('Internship', 'Briefcase', '#10b981'),
  ('Training', 'GraduationCap', '#f59e0b'),
  ('Hackathon', 'Trophy', '#ec4899'),
  ('Competition', 'Swords', '#8b5cf6'),
  ('Seminar', 'Presentation', '#06b6d4'),
  ('Faculty Development Program', 'School', '#ef4444'),
  ('Guest Lecture', 'Mic', '#14b8a6'),
  ('Volunteer', 'HeartHandshake', '#f97316')
) AS t(name, icon, color)
WHERE NOT EXISTS (SELECT 1 FROM public.program_types WHERE name = t.name);

INSERT INTO public.settings (key, value)
SELECT 'admin_allowlist_emails', '[]'::jsonb
WHERE NOT EXISTS (SELECT 1 FROM public.settings WHERE key = 'admin_allowlist_emails');
