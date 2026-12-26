import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

const STORAGE_BUCKET = "academic-resources";
const SIGNED_URL_TTL_SECONDS = 60;

/**
 * Generates a short-lived signed download URL for a private academic resource.
 * Access is strictly verified via authenticated session + PostgreSQL RLS.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { origin } = new URL(request.url);

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 },
    );
  }

  const { id } = await context.params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}/login`);
  }

  // RLS ensures only authorized users can resolve the storage path.
  const { data: resource, error } = await supabase
    .from("resources")
    .select("storage_path, original_filename")
    .eq("id", id)
    .maybeSingle();

  if (error || !resource) {
    return NextResponse.json({ error: "Resource not found." }, { status: 404 });
  }

  const { data: signed, error: signError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .createSignedUrl(resource.storage_path, SIGNED_URL_TTL_SECONDS, {
      download: resource.original_filename,
    });

  if (signError || !signed?.signedUrl) {
    return NextResponse.json(
      { error: "Could not generate download link." },
      { status: 500 },
    );
  }

  return NextResponse.redirect(signed.signedUrl);
}
