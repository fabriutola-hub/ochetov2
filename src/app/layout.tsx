import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/matcharen/e4af272ccee01ff0-s.p.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

const copperplate = localFont({
  src: [
    {
      path: "../../public/fonts/matcharen/copperplate-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/matcharen/copperplate-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/matcharen/copperplate-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-copperplate",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ochetocoffee.com"),
  title: "Ocheto Coffee | Premium Specialty Coffee Experience",
  description:
    "Ocheto Coffee is a premium specialty coffee brand offering handcrafted espresso drinks, cold brews, and artisanal coffee in a cozy, inviting atmosphere.",
  keywords: ["coffee", "specialty coffee", "espresso", "cold brew", "latte", "cafe", "Ocheto"],
  openGraph: {
    title: "Ocheto Coffee | Premium Specialty Coffee Experience",
    description:
      "Ocheto Coffee is a premium specialty coffee brand offering handcrafted espresso drinks, cold brews, and artisanal coffee in a cozy, inviting atmosphere.",
    images: [
      {
        url: "/seo/thumbnail.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  icons: {
    icon: "/seo/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${copperplate.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
