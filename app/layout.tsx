import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REIH Next.js Widget Compatibility Test",
  description:
    "Next.js sample listing page for testing ReimagineHome widget integration via CDN script embed and npm package.",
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
