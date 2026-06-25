import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aster Store",
  description: "A refined shopping frontend built with Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
