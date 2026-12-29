import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  metadataBase: new URL("https://md-glasses-inventory.vercel.app"),
  title: "Glasses Inventory",
  description: "Scan glasses to keep track of what's in stock.",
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
    url: "https://md-glasses-inventory.vercel.app",
    siteName: "Glasses Inventory",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Glasses Inventory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glasses Inventory",
    description: "Scan glasses to keep track of what's in stock.",
    images: ["/opengraph-image"],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        <Providers>
          {session ? (
            <Navbar
              userEmail={session.user?.email ?? ""}
              userName={session.user?.name ?? undefined}
              officeName={(session.user as { officeName?: string } | undefined)?.officeName}
              isAdmin={Boolean(
                (session.user as { isAdmin?: boolean } | undefined)?.isAdmin
              )}
            />
          ) : null}
          <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
