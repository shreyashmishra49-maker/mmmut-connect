"use client";

import { QRCodeSVG } from "qrcode.react";

export function IdCardQr({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="inline-flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3">
      <QRCodeSVG value={value} size={132} level="M" includeMargin />
      <span className="mt-2 font-mono text-[10px] text-slate-500">{label}</span>
    </div>
  );
}
