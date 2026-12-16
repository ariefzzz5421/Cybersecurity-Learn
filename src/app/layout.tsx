import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Cybersecurity Learn — Fondasi Bit sampai Keamanan Web",
  description: "Belajar bit, biner, encoding, XOR, SHA-256, AES, ECC, HTTPS, dan JWT lewat animasi interaktif dan artikel terstruktur berbahasa Indonesia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${grotesk.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}>
        <Navbar />
        {children}
        <footer className="border-t border-[#D6D3CD] bg-[#FAF9F5]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-5 font-mono text-[11px] text-zinc-600">
            <span className="font-bold text-[#18181B]">Cybersecurity Learn</span>
            <span>· 6 bab · 5 studi kasus · kamus interaktif · ASCII generator · simulator lokal di browser · tanpa akun</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
