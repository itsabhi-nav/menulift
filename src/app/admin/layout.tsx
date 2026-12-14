import "../globals.css";
import { fontClasses } from "@/lib/fonts";
import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClasses}>
      <body className="min-h-screen" style={{ background: "var(--paper)", color: "var(--ink)" }}>{children}</body>
    </html>
  );
}
