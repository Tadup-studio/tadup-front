import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const raleway = localFont({
  src: "./raleway.woff2",
  variable: "--font-raleway",
  weight: "100 900",
  display: "swap",
});

const title = "TadUp | Where ideas get built";
const description = "TadUp helps students and founders turn ideas into businesses with startup consulting, branding, prototypes and software development. Start with a free Idea Discovery diagnostic.";
const siteUrl = process.env.TADUP_SITE_URL;

export const metadata: Metadata = {
  title,
  description,
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  applicationName: "TadUp",
  icons: { icon: { url: "/tadup/favicon.svg", type: "image/svg+xml" } },
  openGraph: { type: "website", title, description, siteName: "TadUp", locale: "en_US", ...(siteUrl ? { url: siteUrl } : {}) },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    ...(siteUrl ? { images: [{ url: "/opengraph-image.png", alt: "TadUp. Where ideas get built." }] } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#f9f9f6" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${raleway.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
