import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://chaeeunha.com"),
  title: {
    default: "Chaeeun Ha | Business, Economics & Marketing Portfolio",
    template: "%s | Chaeeun Ha"
  },
  description:
    "Portfolio of Chaeeun Ha, a Business and Economics student focused on marketing, content strategy, education consulting, customer research, and visual storytelling.",
  keywords: [
    "Chaeeun Ha",
    "marketing portfolio",
    "business student",
    "economics student",
    "content strategy",
    "data storytelling",
    "education consulting"
  ],
  authors: [{ name: "Chaeeun Ha" }],
  creator: "Chaeeun Ha",
  openGraph: {
    title: "Chaeeun Ha | Business, Economics & Marketing Portfolio",
    description:
      "Portfolio of Chaeeun Ha, a Business and Economics student focused on marketing, content strategy, education consulting, customer research, and visual storytelling.",
    url: "https://chaeeunha.com",
    siteName: "Chaeeun Ha Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chaeeun Ha portfolio preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Chaeeun Ha | Business, Economics & Marketing Portfolio",
    description:
      "Portfolio of Chaeeun Ha, a Business and Economics student focused on marketing, content strategy, education consulting, customer research, and visual storytelling.",
    images: ["/og-image.png"]
  }
};

export const viewport: Viewport = {
  themeColor: "#FFF4F8",
  colorScheme: "light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
