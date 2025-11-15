import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Besin Bilgini - Yapay Zeka Destekli Diyet Asistanı",
  description: "Kişiselleştirilmiş beslenme tavsiyeleri ve diyet planları için yapay zeka destekli diyet platformu",
  themeColor: '#ffffff',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="light" style={{ colorScheme: 'light' }}>
      <body className={`${inter.className} antialiased bg-gray-50`} style={{ colorScheme: 'light' }}>
        <Providers>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
