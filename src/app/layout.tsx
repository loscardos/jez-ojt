import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { ScrollbarProvider } from "@/components/providers/scrollbar-provider";
import { AuthProvider } from "@/components/providers/auth-context";
import { CartProvider } from "@/components/providers/cart-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "SNEAKERZONE.ID - Premium Sports Footwear",
  description:
    "Meticulously curated sneakers designed for those who value style and substance. Shop premium sports footwear from top brands.",
  keywords: ["sneakers", "sports shoes", "footwear", "running shoes", "football boots"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <AuthProvider>
          <CartProvider>
            <ScrollbarProvider>
              {children}
            </ScrollbarProvider>
          </CartProvider>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
