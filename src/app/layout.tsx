import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Ofori Kuma Trust | Coming Soon",
  description:
    "The Ofori Kuma Trust — established under the authority of His Royal Majesty Oseadeeyo Kwasi Akuffo III, 26th Occupant of the Ofori Kuma Stool. A new era of development for the Akuapem Traditional Area is coming.",
  keywords: [
    "Ofori Kuma Trust",
    "Oseadeeyo Kwasi Akuffo III",
    "Akuapem",
    "Akropong",
    "Ghana",
    "Akuapem State",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
