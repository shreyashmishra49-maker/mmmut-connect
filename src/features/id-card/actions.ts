"use server";

import { createHash, randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { getPublicEnv, isSupabaseConfigured } from "@/lib/env";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import {
  issueIdCardSchema,
  type IdCardActionState,
} from "@/features/id-card/schemas";

function hashToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

export async function issueIdCardAction(
  _prevState: IdCardActionState,
  formData: FormData,
): Promise<IdCardActionState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: "Supabase is not configured yet." };
  }

  const session = await requireRole(["admin"]);

  const parsed = issueIdCardSchema.safeParse({
    userId: String(formData.get("userId") ?? ""),
    cardNumber: String(formData.get("cardNumber") ?? ""),
    validFrom: String(formData.get("validFrom") ?? ""),
    validUntil: String(formData.get("validUntil") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid ID card details.",
    };
  }

  if (parsed.data.validUntil && parsed.data.validUntil < parsed.data.validFrom) {
    return {
      status: "error",
      message: "Expiry date cannot precede issue date.",
    };
  }

  // Generate CSPRNG token and store ONLY its SHA-256 hash in PostgreSQL.
  const rawToken = randomBytes(32).toString("base64url");
  const tokenHash = hashToken(rawToken);

  const supabase = await createClient();
  const { error } = await supabase.from("student_id_cards").upsert(
    {
      user_id: parsed.data.userId,
      card_number: parsed.data.cardNumber,
      valid_from: parsed.data.validFrom,
      valid_until: parsed.data.validUntil || null,
      status: "active",
      verification_token_hash: tokenHash,
      issued_by: session.userId,
    },
    { onConflict: "user_id" },
  );

  if (error) {
    return {
      status: "error",
      message: "Failed to issue ID card. Check user UUID and unique card number.",
    };
  }

  const { NEXT_PUBLIC_APP_URL } = getPublicEnv();
  revalidatePath("/id-card");

  return {
    status: "success",
    message:
      "ID card issued with a rotated verification token. Save this QR link securely — the plaintext token is not stored in the database.",
    issuedTokenUrl: `${NEXT_PUBLIC_APP_URL}/api/id-verify?token=${rawToken}`,
  };
}

export async function revokeIdCardAction(formData: FormData): Promise<void> {
  if (!isSupabaseConfigured()) return;

  await requireRole(["admin"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase
    .from("student_id_cards")
    .update({ status: "revoked" })
    .eq("id", id);

  revalidatePath("/id-card");
}
