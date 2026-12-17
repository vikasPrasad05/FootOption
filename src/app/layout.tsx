import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { InnerCircleModal } from "@/components/InnerCircleModal";

const cormorant = Cormorant_Garamond({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Official Store — FootOption | Luxury Unisex Footwear",
  description:
    "Welcome to the official store of FootOption. Shop architectural luxury unisex footwear, runners, and court silhouettes engineered for command.",
  openGraph: {
    type: "website",
    title: "Official Store — FootOption | Luxury Unisex Footwear",
    description:
      "Unisex In Spirit. Absolute In Stride. Explore THRONE, ORION, NOBLE, REGAL, CREST & GAMBIT.",
    images: ["/products/shoe-32.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#111111]">
        <StoreProvider>
          <a href="#MainContent" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="MainContent" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <InnerCircleModal />
        </StoreProvider>
      </body>
    </html>
  );
}
