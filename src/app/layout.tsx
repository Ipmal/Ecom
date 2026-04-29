import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Journal Store - Premium Electronics & Gadgets",
  description: "Discover the latest electronics, gadgets, and tech accessories. Shop premium watches, phones, computers, and more at Journal Store.",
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
