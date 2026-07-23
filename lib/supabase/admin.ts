import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "@/lib/env";

export const adminSupabase = createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);