import type { Metadata } from "next";
import { CampusBackdrop } from "@/components/layout/campus-backdrop";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MMMUT UniConnect",
    template: "%s | MMMUT UniConnect",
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
      <body className="relative min-h-screen bg-[#f4f7fb] text-[#102a43]">
        <CampusBackdrop />
        {children}
      </body>
    </html>
  );
}
