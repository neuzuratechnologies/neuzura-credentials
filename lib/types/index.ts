export type UserRole =
  | 'admin'
  | 'participant'
  | 'speaker'
  | 'faculty'
  | 'volunteer'
  | 'organizer';

export type ProgramMode = 'online' | 'offline' | 'hybrid';
export type ProgramStatus =
  | 'registration_open'
  | 'registration_closed'
  | 'completed'
  | 'cancelled';

export type RegistrationStatus =
  | 'registered'
  | 'confirmed'
  | 'attended'
  | 'cancelled'
  | 'no_show';

export type AttendanceStatus = 'pending' | 'present' | 'absent';

export type CredentialStatus =
  | 'draft'
  | 'generated'
  | 'issued'
  | 'downloaded'
  | 'verified'
  | 'revoked';

export type TemplateCategory =
  | 'certificate'
  | 'badge'
  | 'id_card'
  | 'offer_letter'
  | 'appreciation_letter'
  | 'completion_letter'
  | 'internship_letter';

export type EmailTemplateType =
  | 'welcome'
  | 'registration_confirmation'
  | 'credential_issued'
  | 'password_reset'
  | 'program_reminder';

export type ActivityAction =
  | 'program_created'
  | 'registration_created'
  | 'credential_generated'
  | 'credential_downloaded'
  | 'credential_verified'
  | 'credential_revoked'
  | 'user_login'
  | 'admin_login'
  | 'template_updated';

export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  status: string;
}

export interface Organization extends BaseEntity {
  name: string;
  slug: string;
  logo_url: string | null;
  description: string | null;
  website: string | null;
  linkedin: string | null;
  github: string | null;
}

export interface User extends BaseEntity {
  id: string;
  email: string;
  role: UserRole;
  full_name: string | null;
  photo_url: string | null;
  phone: string | null;
  college: string | null;
  department: string | null;
  year: string | null;
  gender: string | null;
  city: string | null;
  state: string | null;
  member_since: string | null;
  achievements: Record<string, unknown>[];
  organization_id: string | null;
}

export interface ProgramType extends BaseEntity {
  name: string;
  icon: string | null;
  color: string | null;
  active: boolean;
}

export interface Speaker extends BaseEntity {
  full_name: string;
  email: string | null;
  photo_url: string | null;
  bio: string | null;
  title: string | null;
  organization_id: string | null;
}

export interface ProgramSpeaker {
  id: string;
  program_id: string;
  speaker_id: string;
  role: string | null;
  created_at: string;
  speaker?: Speaker;
}

export interface Template extends BaseEntity {
  name: string;
  category: TemplateCategory;
  description: string | null;
  config: Record<string, unknown>;
  thumbnail_url: string | null;
  organization_id: string | null;
}

export interface Program extends BaseEntity {
  name: string;
  program_type_id: string | null;
  description: string | null;
  mode: ProgramMode;
  meeting_link: string | null;
  venue: string | null;
  start_date: string | null;
  end_date: string | null;
  duration: string | null;
  template_id: string | null;
  banner_url: string | null;
  status: ProgramStatus;
  organization_id: string | null;
  program_type?: ProgramType;
  template?: Template;
  speakers?: ProgramSpeaker[];
}

export interface Registration extends BaseEntity {
  user_id: string;
  program_id: string;
  organization_id: string | null;
  registration_date: string;
  registration_status: RegistrationStatus;
  attendance_status: AttendanceStatus;
  remarks: string | null;
  user?: User;
  program?: Program;
}

export interface Credential extends BaseEntity {
  public_id: string;
  user_id: string;
  program_id: string;
  registration_id: string;
  template_id: string | null;
  organization_id: string | null;
  title: string;
  credential_type: string;
  status: CredentialStatus;
  issue_date: string;
  verification_url: string | null;
  verification_count: number;
  download_count: number;
  user?: User;
  program?: Program;
  registration?: Registration;
  template?: Template;
}

export interface VerificationLog {
  id: string;
  credential_id: string | null;
  public_id: string | null;
  verified_at: string;
  source: string | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string | null;
  organization_id: string | null;
  action: ActivityAction;
  entity_type: string | null;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface EmailTemplate extends BaseEntity {
  name: string;
  type: EmailTemplateType;
  subject: string | null;
  body: string | null;
  variables: Record<string, unknown>;
  active: boolean;
  organization_id: string | null;
}

export interface Setting extends BaseEntity {
  key: string;
  value: Record<string, unknown>;
  organization_id: string | null;
}

export interface PublicCredentialVerification {
  public_id: string;
  title: string;
  recipient_name: string;
  program_name: string;
  program_type: string;
  issue_date: string;
  credential_id: string;
  status: CredentialStatus;
  issued_by: string;
  verification_url: string;
  verification_count: number;
  template_config: Record<string, unknown> | null;
}
