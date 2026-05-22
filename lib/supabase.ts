import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )
}

/*
  Required Supabase tables — run these in the Supabase SQL editor:

  CREATE TABLE newsletter_subscribers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email text UNIQUE NOT NULL,
    subscribed_at timestamptz DEFAULT now(),
    source text DEFAULT 'homepage'
  );

  CREATE TABLE adventure_pins (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    location_name text NOT NULL,
    latitude float NOT NULL,
    longitude float NOT NULL,
    youtube_id text NOT NULL,
    thumbnail_url text,
    country text,
    year int,
    created_at timestamptz DEFAULT now()
  );
*/
