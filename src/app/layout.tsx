import type { Metadata } from "next";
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
      <body className="min-h-screen bg-[#f3f4f6] text-[#102a43]">
        {children}
      </body>
    </html>
  );
}
