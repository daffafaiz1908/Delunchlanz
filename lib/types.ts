export type RegistrationType = "GUESTLIST" | "HOSTING";

export type RegistrationStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export interface EventRow {
  id: string;
  name: string;
  slug: string;
  venue: string;
  event_date: string;
  poster_url: string | null;
  is_active: boolean;
  created_at?: string;
}

export interface EventTable {
  id: string;
  event_id: string;
  table_name: string;
  total_quota: number;
  available_quota: number;
  min_spend: number | null;
}

export interface Registration {
  id: string;
  event_id: string;
  registration_type: RegistrationType;
  status: RegistrationStatus;
  full_name: string;
  ig_username: string;
  phone_number: string;
  table_id: string | null;
  dp_amount: number | null;
  notes: string | null;
  checked_in_at: string | null;
  created_at: string;
}

export interface RegistrationJoined {
  id: string;
  event_id: string;
  registration_type: RegistrationType;
  status: RegistrationStatus;
  full_name: string;
  ig_username: string;
  phone_number: string;
  table_id: string | null;
  dp_amount: number | null;
  notes: string | null;
  checked_in_at: string | null;
  created_at: string;
  events: { name: string } | null;
  event_tables: { table_name: string } | null;
  event_name: string | null;
  table_name: string | null;
}