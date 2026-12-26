import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

/**
 * Deployment health check endpoint.
 * Returns only non-sensitive operational status — never exposes secrets or env values.
 */
export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "mmmut-connect",
      supabaseConfigured: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
