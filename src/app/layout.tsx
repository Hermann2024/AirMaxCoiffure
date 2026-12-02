import type { Metadata, Viewport } from "next";
import { Outfit, Bebas_Neue } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bebas = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "AirMax Coiffure · Porte des Postes, Lille",
  description:
    "Salon de coiffure AirMax à Lille Porte des Postes. Réservez en ligne chez Pythagore — coupe, dégradé, barbe.",
  icons: {
    icon: "/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${outfit.variable} ${bebas.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
