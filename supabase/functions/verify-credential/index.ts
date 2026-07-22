import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface VerifyRequest {
  credentialId?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { credentialId } = await req.json() as VerifyRequest;

    if (!credentialId || typeof credentialId !== "string") {
      return new Response(
        JSON.stringify({ error: "Credential ID is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const normalizedId = credentialId.trim().toUpperCase();

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } }
    );

    // Look up the credential by public_id with joined user, program, and program_type
    const { data: credential, error: credError } = await supabase
      .from("credentials")
      .select(`
        id,
        public_id,
        title,
        status,
        issue_date,
        verification_url,
        credential_type,
        verification_count,
        download_count,
        user_id,
        program_id,
        template_id,
        users!inner ( full_name ),
        programs!inner (
          name,
          program_types ( name )
        ),
        templates ( config )
      `)
      .eq("public_id", normalizedId)
      .maybeSingle();

    if (credError) {
      throw new Error(`Database error: ${credError.message}`);
    }

    if (!credential) {
      return new Response(
        JSON.stringify({ error: "Credential not found" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Build the public verification payload — only public-safe fields
    const fullName = credential.users?.full_name || "—";
    const programName = credential.programs?.name || "—";
    const programType = credential.programs?.program_types?.name || credential.credential_type;
    const templateUrl = credential.verification_url ||
      `https://verify.neuzura.com/credential/${credential.public_id}`;

    const payload = {
      public_id: credential.public_id,
      title: credential.title,
      recipient_name: fullName,
      program_name: programName,
      program_type: programType,
      issue_date: credential.issue_date,
      credential_id: credential.public_id,
      status: credential.status,
      issued_by: "Neuzura Technologies",
      verification_url: templateUrl,
      verification_count: credential.verification_count,
      template_config: credential.templates?.config || null,
    };

    // Increment verification count and log the verification (only for non-revoked)
    if (credential.status !== "revoked") {
      await supabase
        .from("credentials")
        .update({
          verification_count: credential.verification_count + 1,
          status: credential.status === "issued" || credential.status === "downloaded"
            ? "verified"
            : credential.status,
        })
        .eq("id", credential.id);

      await supabase.from("verification_logs").insert({
        credential_id: credential.id,
        public_id: credential.public_id,
        source: "public_verification",
      });

      await supabase.from("activity_logs").insert({
        action: "credential_verified",
        entity_type: "credential",
        entity_id: credential.id,
        metadata: { public_id: credential.public_id },
      });
    }

    return new Response(
      JSON.stringify(payload),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
