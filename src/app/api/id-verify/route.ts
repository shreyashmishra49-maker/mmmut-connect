import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { getServerEnv, isSupabaseConfigured } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

/**
 * Verifies an opaque Digital Student ID token via SHA-256 hash lookup.
 * Returns minimal non-PII status only — never exposes email, phone, or user UUIDs.
 */
export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured() || !getServerEnv().SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      { error: "Verification service is not configured." },
      { status: 503 },
    );
  }

  const token = new URL(request.url).searchParams.get("token")?.trim();
  if (!token || token.length < 16) {
    return NextResponse.json(
      { valid: false, error: "Invalid verification token." },
      { status: 400 },
    );
  }

  const tokenHash = createHash("sha256").update(token).digest("hex");
  const supabase = createAdminClient();

  const { data: card, error } = await supabase
    .from("student_id_cards")
    .select("card_number, status, valid_from, valid_until")
    .eq("verification_token_hash", tokenHash)
    .maybeSingle();

  if (error || !card) {
    return NextResponse.json(
      { valid: false, status: "not_found" },
      { status: 404 },
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const expired = Boolean(card.valid_until && card.valid_until < today);
  const effectiveStatus =
    card.status === "active" && expired ? "expired" : card.status;

  return NextResponse.json(
    {
      valid: effectiveStatus === "active",
      status: effectiveStatus,
      cardNumber: card.card_number,
      validFrom: card.valid_from,
      validUntil: card.valid_until,
    },
    { status: 200 },
  );
}
