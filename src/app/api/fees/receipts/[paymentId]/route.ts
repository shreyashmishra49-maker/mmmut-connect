import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

const RECEIPT_BUCKET = "fee-receipts";
const SIGNED_URL_TTL_SECONDS = 60;

/**
 * Generates a short-lived signed URL for a private student fee receipt.
 * Strictly gated by authenticated session + PostgreSQL RLS (owner student or admin only).
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ paymentId: string }> },
) {
  const { origin } = new URL(request.url);

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 },
    );
  }

  const { paymentId } = await context.params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}/login`);
  }

  const { data: payment, error } = await supabase
    .from("fee_payments")
    .select("receipt_path")
    .eq("id", paymentId)
    .maybeSingle();

  if (error || !payment?.receipt_path) {
    return NextResponse.json({ error: "Receipt not found." }, { status: 404 });
  }

  const { data: signed, error: signError } = await supabase.storage
    .from(RECEIPT_BUCKET)
    .createSignedUrl(payment.receipt_path, SIGNED_URL_TTL_SECONDS);

  if (signError || !signed?.signedUrl) {
    return NextResponse.json(
      { error: "Could not generate receipt link." },
      { status: 500 },
    );
  }

  return NextResponse.redirect(signed.signedUrl);
}
