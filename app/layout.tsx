import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { ShaderBackground } from "@/components/ui/shader-background";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L'Image Hair Studio — Ottawa",
  description:
    "Ottawa's premier luxury hair studio. Master stylists crafting looks that move with you — precise, expressive, and unmistakably yours.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>✂️</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="relative min-h-screen bg-transparent">
        <ShaderBackground />
        {children}
      </body>
    </html>
  );
}
