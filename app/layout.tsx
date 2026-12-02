
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHOPNEX - Your Online Shopping Store",
  description: "SHOPNEX Bangladesh - Shop online with confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
