import type { ReactNode } from "react";

export function FeatureBanner({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  icon,
  align = "center",
  children,
}: {
  imageSrc: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  description: string;
  icon?: ReactNode;
  align?: "center" | "left";
  children?: ReactNode;
}) {
  const isCentered = align === "center";

  return (
    <section className="relative overflow-hidden rounded-[24px] bg-[#102a43] shadow-lg ring-1 ring-white/40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className={
          isCentered
            ? "absolute inset-0 bg-gradient-to-b from-[#0b1f38]/76 via-[#0b1f38]/70 to-[#0b1f38]/82"
            : "absolute inset-0 bg-gradient-to-r from-[#0b1f38]/88 via-[#0b1f38]/68 to-[#0b1f38]/35"
        }
      />

      <div
        className={`relative z-10 px-6 py-12 sm:px-12 sm:py-16 ${
          isCentered ? "text-center" : "text-left"
        }`}
      >
        <div
          className={`flex items-center gap-3 ${
            isCentered ? "justify-center" : "justify-start"
          }`}
        >
          {icon ? (
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/18 text-white ring-1 ring-white/30 backdrop-blur-sm">
              {icon}
            </span>
          ) : null}
          {eyebrow ? (
            <span className="rounded-full bg-[#2563eb]/90 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-sm">
              {eyebrow}
            </span>
          ) : null}
        </div>

        <h1
          className={`mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl ${
            isCentered ? "mx-auto max-w-3xl" : "max-w-2xl"
          }`}
        >
          {title}
        </h1>
        <p
          className={`mt-3 text-sm leading-relaxed text-[#e2ecff] sm:text-base ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>

        {children ? (
          <div className={`mt-7 ${isCentered ? "mx-auto max-w-3xl" : ""}`}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
