import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "HoriZone | Premium Vacation Rentals & Experiences",
    template: "%s - HoriZone",
  },
  description: "Discover luxury cabins, beachside villas, and unique stays across the globe. Book your next adventure with HoriZone.",
  keywords: ["vacation rentals", "luxury stays", "travel", "experiences", "cabins", "villas"],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://horizone.com',
    siteName: 'HoriZone',
  },
  icons: {
    icon: '/globe.svg',
  },
};

import { WishlistProvider } from "@/context/wishlist-context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WishlistProvider>
            {children}
        </WishlistProvider>
      </body>
    </html>
  );
}
