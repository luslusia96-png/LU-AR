import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
metadataBase: new URL("https://lu-ar.vercel.app"),

  title: {
    default: "LU & AR Academy | Ծրագրավորման դասընթացներ",
    template: "%s | LU & AR Academy",
  },

  description:
    "Սովորիր HTML, CSS, JavaScript, React և Next.js Dev & Do Academy-ում։",

  keywords: [
    "ծրագրավորում",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Dev & Do Academy",
  ],

  openGraph: {
    title: "LU & AR Academy | Ծրագրավորման դասընթացներ",
    description:
      "Սովորիր ծրագրավորում Dev & Do Academy-ում։",
    siteName: "LU & AR Academy",
    locale: "hy_AM",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "LU & AR Academy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "LU & AR Academy",
    description: "Սովորիր ծրագրավորում Dev & Do Academy-ում։",
    images: ["/opengraph-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hy">
      <body>{children}</body>
    </html>
  );
}