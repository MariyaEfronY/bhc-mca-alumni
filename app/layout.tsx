import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Bishop Heber College Alumni Association | Tiruchirappalli",
  description: "Reconnect with Bishop Heber College (Autonomous), Tiruchirappalli: find batchmates, explore departments and celebrate distinguished alumni.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <noscript><style>{".preloader{display:none!important}.reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        {children}
      </body>
    </html>
  );
}
