"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  CheckCircle2,
  Info,
  Printer,
  RotateCw,
  ShieldAlert,
  ShieldCheck,
  User,
  XCircle,
} from "lucide-react";

type DemoStatus = "active" | "revoked" | "expired";

const SAMPLE_CARD = {
  institution: "Madan Mohan Malaviya University of Technology (Template)",
  subtitle: "Sample Digital Student Identity Card",
  name: "Sample Student (Demo)",
  rollNo: "DEMO-2025-0001",
  cardNo: "ID-DEMO-0001",
  program: "B.Tech (Undergraduate)",
  branch: "Computer Science & Engineering",
  batch: "2025 – 2029",
  yearSem: "Year 2 · Semester 4",
  residence: "Hosteller · Block-A (Sample)",
  bloodGroup: "O+ (Sample)",
  dob: "XX / XX / XXXX",
  validFrom: "2025-08-01",
  validUntil: "2029-07-31",
  libraryCode: "LIB-DEMO-2025-001",
  issuingAuthority: "Office of the Dean (Academics) — Demo Slot",
  emergencyContact: "+91-XXXXXXXXXX (Demo Placeholder)",
  verificationPayload: "mmmut-uniconnect://demo-verify?card=ID-DEMO-0001",
  sampleSha256Prefix: "e3b0c44298fc1c14…9855b942",
} as const;

export function SampleDigitalId() {
  const [flipped, setFlipped] = useState(false);
  const [status, setStatus] = useState<DemoStatus>("active");
  const [verifiedAt, setVerifiedAt] = useState<string | null>(null);

  const isValid = status === "active";

  const runVerification = () => {
    setVerifiedAt(new Date().toLocaleTimeString());
  };

  return (
    <div className="space-y-6">
      {/* Honest Demo Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          <strong>Sample / Demo Digital ID Template:</strong> This interactive
          card uses <strong>fictional placeholder details</strong> to showcase
          the complete digitalized student ID and verification layout. It is{" "}
          <strong>not</strong> an official university-issued ID card and carries
          no real student identity or official signature.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Interactive Front/Back Digital ID Card */}
        <div className="space-y-4">
          {!flipped ? (
            /* ── FRONT SIDE ── */
            <article className="relative overflow-hidden rounded-2xl border border-[#2563eb]/40 bg-white shadow-lg">
              {/* Header Bar */}
              <div className="flex items-center justify-between bg-[#2563eb] px-6 py-4 text-white">
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-[#dbeafe]">
                    {SAMPLE_CARD.institution}
                  </p>
                  <p className="text-sm font-bold">{SAMPLE_CARD.subtitle}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase ${
                    status === "active"
                      ? "bg-emerald-400/25 text-white ring-1 ring-white/40"
                      : status === "revoked"
                        ? "bg-red-500/80 text-white"
                        : "bg-amber-400/90 text-[#102a43]"
                  }`}
                >
                  DEMO · {status}
                </span>
              </div>

              {/* Subtle Watermark Strip */}
              <div className="border-b border-[#e5e7eb] bg-[#eef4ff] px-6 py-1 text-center font-mono text-[10px] font-bold tracking-[0.2em] text-[#2563eb] uppercase">
                Sample Preview · Not Valid For Official Use
              </div>

              {/* Body */}
              <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr_auto]">
                {/* Avatar Placeholder */}
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-28 w-24 items-center justify-center rounded-xl border border-[#c3cad0] bg-[#f3f4f6] text-[#647585]">
                    <User className="h-10 w-10" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[10px] text-[#647585]">
                    PHOTO SLOT
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 text-xs">
                  <p className="text-lg font-bold text-[#102a43]">
                    {SAMPLE_CARD.name}
                  </p>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                    <dt className="font-semibold text-[#647585]">Roll No.</dt>
                    <dd className="font-mono font-bold text-[#102a43]">
                      {SAMPLE_CARD.rollNo}
                    </dd>
                    <dt className="font-semibold text-[#647585]">Program</dt>
                    <dd className="text-[#102a43]">{SAMPLE_CARD.program}</dd>
                    <dt className="font-semibold text-[#647585]">Branch</dt>
                    <dd className="text-[#102a43]">{SAMPLE_CARD.branch}</dd>
                    <dt className="font-semibold text-[#647585]">Batch</dt>
                    <dd className="text-[#102a43]">{SAMPLE_CARD.batch}</dd>
                    <dt className="font-semibold text-[#647585]">Term</dt>
                    <dd className="text-[#102a43]">{SAMPLE_CARD.yearSem}</dd>
                    <dt className="font-semibold text-[#647585]">Residence</dt>
                    <dd className="text-[#102a43]">{SAMPLE_CARD.residence}</dd>
                    <dt className="font-semibold text-[#647585]">Blood Grp</dt>
                    <dd className="text-[#102a43]">{SAMPLE_CARD.bloodGroup}</dd>
                  </dl>
                </div>

                {/* Live QR Code */}
                <div className="flex flex-col items-center justify-center rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-3">
                  <QRCodeSVG
                    value={`${SAMPLE_CARD.verificationPayload}&status=${status}`}
                    size={96}
                    level="M"
                  />
                  <span className="mt-2 font-mono text-[9px] font-semibold text-[#647585]">
                    {SAMPLE_CARD.cardNo}
                  </span>
                </div>
              </div>

              {/* Footer Validity Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e7eb] bg-[#f8fafc] px-6 py-3 text-[11px] text-[#4b5563]">
                <span>
                  Card ID:{" "}
                  <strong className="font-mono text-[#102a43]">
                    {SAMPLE_CARD.cardNo}
                  </strong>
                </span>
                <span>
                  Valid:{" "}
                  <strong className="font-mono text-[#102a43]">
                    {SAMPLE_CARD.validFrom} → {SAMPLE_CARD.validUntil}
                  </strong>
                </span>
              </div>
            </article>
          ) : (
            /* ── BACK SIDE ── */
            <article className="overflow-hidden rounded-2xl border border-[#2563eb]/40 bg-white shadow-lg">
              <div className="bg-[#f8fafc] px-6 py-3.5 border-b border-[#e5e7eb] flex items-center justify-between">
                <p className="text-xs font-bold tracking-wider text-[#2563eb] uppercase">
                  Authorized Verification Details (Back · Demo)
                </p>
                <span className="font-mono text-[10px] text-[#647585]">
                  {SAMPLE_CARD.cardNo}
                </span>
              </div>

              <div className="space-y-4 p-6 text-xs text-[#4b5563]">
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-3">
                    <dt className="text-[10px] font-bold tracking-wider text-[#647585] uppercase">
                      Issuing Authority
                    </dt>
                    <dd className="mt-1 font-semibold text-[#102a43]">
                      {SAMPLE_CARD.issuingAuthority}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-3">
                    <dt className="text-[10px] font-bold tracking-wider text-[#647585] uppercase">
                      Library Access Code
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-[#102a43]">
                      {SAMPLE_CARD.libraryCode}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-3">
                    <dt className="text-[10px] font-bold tracking-wider text-[#647585] uppercase">
                      Date of Birth
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-[#102a43]">
                      {SAMPLE_CARD.dob}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-3">
                    <dt className="text-[10px] font-bold tracking-wider text-[#647585] uppercase">
                      Emergency Contact
                    </dt>
                    <dd className="mt-1 font-mono font-semibold text-[#102a43]">
                      {SAMPLE_CARD.emergencyContact}
                    </dd>
                  </div>
                </dl>

                {/* Signature Placeholder Slot */}
                <div className="rounded-xl border border-dashed border-[#c3cad0] bg-white p-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold tracking-wider text-[#647585] uppercase">
                        Digital Signatory Verification Slot
                      </p>
                      <p className="mt-1 text-[11px] text-[#647585]">
                        Authorized digital signature hash is attached server-side
                        when live cards are issued by the administrator.
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-4 py-2 text-center">
                      <p className="font-mono text-[10px] text-[#9ca3af]">
                        [SIGNATURE PLACEHOLDER]
                      </p>
                    </div>
                  </div>
                </div>

                {/* Token Hash Preview */}
                <div className="rounded-xl bg-[#eef4ff] px-4 py-3 text-[11px] text-[#1e3a8a]">
                  <p className="font-semibold">
                    SHA-256 Token Digest (Demo Sample):
                  </p>
                  <p className="mt-0.5 font-mono text-[10px]">
                    {SAMPLE_CARD.sampleSha256Prefix}
                  </p>
                </div>

                <p className="text-[10px] leading-relaxed text-[#647585]">
                  Terms (Template): This card must be carried on campus at all
                  times. If found, please return to the university security or
                  academic administration office.
                </p>
              </div>
            </article>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              {flipped ? "Show Front Side" : "Flip to Authorized Back Side"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c3cad0] bg-white px-4 py-2 text-xs font-semibold text-[#102a43] transition hover:bg-[#f3f4f6]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print Preview
            </button>
          </div>
        </div>

        {/* Live Digital Verification Panel */}
        <section className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              {isValid ? (
                <ShieldCheck className="h-6 w-6 text-emerald-600" aria-hidden="true" />
              ) : status === "revoked" ? (
                <XCircle className="h-6 w-6 text-red-600" aria-hidden="true" />
              ) : (
                <ShieldAlert className="h-6 w-6 text-amber-600" aria-hidden="true" />
              )}
              <div>
                <h2 className="text-base font-bold text-[#102a43]">
                  Digital Verification Simulator
                </h2>
                <p className="text-xs text-[#647585]">
                  Test how live SHA-256 verification behaves per card status
                </p>
              </div>
            </div>

            {/* Simulated Status Selector */}
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold tracking-wider text-[#647585] uppercase">
                Simulate Card Status
              </p>
              <div className="flex flex-wrap gap-2">
                {(["active", "revoked", "expired"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setStatus(st);
                      setVerifiedAt(null);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                      status === st
                        ? st === "active"
                          ? "bg-emerald-600 text-white"
                          : st === "revoked"
                            ? "bg-red-600 text-white"
                            : "bg-amber-500 text-white"
                        : "border border-[#c3cad0] bg-white text-[#102a43] hover:bg-[#f3f4f6]"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={runVerification}
              className="w-full rounded-lg bg-[#2563eb] py-2.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              Run Digital Verification Check
            </button>

            {/* Verification Result Checklist */}
            <div className="space-y-2.5 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-4 text-xs">
              <p
                className={`font-bold ${
                  isValid
                    ? "text-emerald-700"
                    : status === "revoked"
                      ? "text-red-700"
                      : "text-amber-700"
                }`}
              >
                Result:{" "}
                {isValid
                  ? "VERIFIED · VALID DEMO CARD"
                  : status === "revoked"
                    ? "REJECTED · CARD REVOKED"
                    : "REJECTED · CARD EXPIRED"}
              </p>
              <ul className="space-y-1.5 text-[#4b5563]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Card Number Matched ({SAMPLE_CARD.cardNo})
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  SHA-256 Digest Verified (Demo Format)
                </li>
                <li className="flex items-center gap-2">
                  {status !== "revoked" ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                  )}
                  Revocation Check: {status === "revoked" ? "Revoked" : "Clear"}
                </li>
                <li className="flex items-center gap-2">
                  {status !== "expired" ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                  )}
                  Validity Window: {status === "expired" ? "Expired" : "Active"}
                </li>
              </ul>
              {verifiedAt ? (
                <p className="border-t border-[#e5e7eb] pt-2 font-mono text-[10px] text-[#647585]">
                  Last simulated check at {verifiedAt}
                </p>
              ) : null}
            </div>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#647585]">
            Live production verification uses{" "}
            <code className="font-mono text-[#102a43]">
              GET /api/id-verify?token=&lt;token&gt;
            </code>{" "}
            backed by Supabase with non-PII status responses.
          </p>
        </section>
      </div>
    </div>
  );
}
