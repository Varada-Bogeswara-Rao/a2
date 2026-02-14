import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agency | AI-Driven Product Studio",
  description: "High-end AI agency landing page with premium motion and startup-first storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
