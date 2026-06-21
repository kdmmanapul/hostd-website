import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hostd — Hospitality runs better here",
  description:
    "One operating system for hotel teams, timekeeping, payroll, and operations. Built for hospitality in the Philippines.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
