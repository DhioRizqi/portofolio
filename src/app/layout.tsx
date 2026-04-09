import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Dhio Rizqi — Web Developer Portfolio",
  description:
    "Portfolio website Dhio Rizqi, seorang web developer yang membangun aplikasi web modern menggunakan Next.js, Laravel, PHP, Python, dan Tailwind CSS.",
  keywords: ["web developer", "portfolio", "Next.js", "Laravel", "React", "Dhio Rizqi"],
  authors: [{ name: "Dhio Rizqi" }],
  openGraph: {
    title: "Dhio Rizqi — Web Developer Portfolio",
    description: "Building web applications that make people's lives easier.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-zinc-900`}>
        {children}
      </body>
    </html>
  );
}
