import type { Metadata } from "next";
import Link from "next/link";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse and search projects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={manrope.className}>
        <header className="site-header">
          <Link href="/projects" className="brand">
            Projects
          </Link>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
