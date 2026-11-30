import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Symbion v2.0 - Industrial Symbiosis Decision Support System",
  description:
    "Ex-ante decision evaluation engine for industrial symbiosis, circular resource matching, and industrial ecology networks. Prepared for I-SINERGIE Malaysia 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-slate-canvas text-slate-dark antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
