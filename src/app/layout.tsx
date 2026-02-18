import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LeadCaptureProvider } from "@/context/LeadCaptureContext";
import LeadCaptureModal from "@/components/LeadCaptureModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dscrloanhq.com'),
  title: {
    default: "dscrloanhq | The Ultimate DSCR Loan Education & Information Hub",
    template: "%s | DSCR Loan HQ"
  },
  description: "Learn everything about DSCR loans, requirements, and rates. Use our interactive DSCR calculator to analyze your real estate investment portfolio today.",
  keywords: "dscr loan, debt service coverage ratio, dscr calculator, real estate investment education, investment property loans hub",
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <LeadCaptureProvider>
          {children}
          <LeadCaptureModal />
        </LeadCaptureProvider>
      </body>
    </html>
  );
}
