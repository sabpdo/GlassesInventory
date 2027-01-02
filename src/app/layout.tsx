import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://md-glasses-inventory.vercel.app"),
  title: "Glasses Inventory",
  description: "Scan glasses to keep track of what's in stock.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Glasses", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Glasses Inventory",
    description: "Scan glasses to keep track of what's in stock.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Glasses", statusBarStyle: "default" },
    url: "https://md-glasses-inventory.vercel.app",
    siteName: "Glasses Inventory",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Glasses Inventory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glasses Inventory",
    description: "Scan glasses to keep track of what's in stock.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Glasses", statusBarStyle: "default" },
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = { themeColor: "#16294d" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // No server session read here: it forced every page (login included) to
  // render dynamically with no-store HTML. Navbar reads the client session,
  // so public pages can be served as a static, CDN-cached shell.
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
