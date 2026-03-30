import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maharashtra.vercel.app"),
  title: "Crumb & Canvas | Premium Artisanal Cookies",
  description:
    "Experience the art of cookie-making through a premium scrollytelling experience. Handcrafted cookies with premium ingredients delivered to your door.",
  keywords: ["artisanal cookies", "premium cookies", "handcrafted", "Crumb & Canvas"],
  openGraph: {
    title: "Crumb & Canvas | Premium Artisanal Cookies",
    description: "Handcrafted cookies with premium ingredients",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="bg-brand-cream text-brand-brown antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
