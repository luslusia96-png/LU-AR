
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LU & AR Academy | Ծրագրավորման դասընթացներ",
  description:
    "Սովորիր HTML, CSS, JavaScript, React և Next.js Dev & Do Academy-ում։",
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
