import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import { Analytics } from '@vercel/analytics/next';

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GDG Zurich",
  description: "Come and meet developers, technology enthusiasts, and industry experts. Join a global community!"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <ClientBody className={roboto.className}>
        {children}
        <Analytics />
      </ClientBody>
    </html>
  );
}
