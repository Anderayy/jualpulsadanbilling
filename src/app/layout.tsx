import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jualpulsadanbilling.com"),
  title: {
    default: "Jual Pulsa dan Billing - Loket Pembayaran Digital",
    template: "%s | Jual Pulsa dan Billing",
  },
  description: "Website PPOB untuk jual pulsa, paket data, token PLN, tagihan, e-wallet, game, dan voucher digital.",
  openGraph: {
    title: "Jual Pulsa dan Billing",
    description: "Loket digital untuk jual pulsa dan bayar tagihan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
