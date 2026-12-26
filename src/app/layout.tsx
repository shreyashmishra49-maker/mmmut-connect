import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MMMUT Connect",
    template: "%s | MMMUT Connect",
  },
  description:
    "Unified Digital Campus Ecosystem for Madan Mohan Malaviya University of Technology, Gorakhpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
