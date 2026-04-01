import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Real Estate Showcase - Construction & Development",
  description: "Built on Trust, Delivered with Precision. Professional construction and real estate solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Tahoma, Verdana, Arial, sans-serif", fontSize: "11px" }}>
        {children}
      </body>
    </html>
  );
}
