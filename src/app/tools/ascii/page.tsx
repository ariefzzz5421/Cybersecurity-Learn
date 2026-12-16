import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Binary } from "lucide-react";
import AsciiTool from "@/components/AsciiTool";

export const metadata: Metadata = {
  title: "ASCII Generator — Teks ke Desimal, Biner, Hex & Base64 | Cybersecurity Learn",
  description:
    "Generator ASCII interaktif berbahasa Indonesia: ubah teks menjadi kode desimal, biner 8-bit, hexadecimal, dan Base64 secara realtime, decode balik ke teks, jelajahi peta 128 slot ASCII, trik bit +32 huruf besar/kecil, dan beda karakter '0' vs angka 0.",
  keywords: ["ASCII generator", "teks ke biner", "ASCII ke hex", "decode ASCII", "tabel ASCII", "encoding", "Base64"],
  openGraph: {
    title: "ASCII Generator — Cybersecurity Learn",
    description: "Teks ⇄ desimal, biner 8-bit, hex, dan Base64 secara realtime, plus peta 128 slot ASCII yang bisa diklik.",
    type: "website",
  },
};

export default function AsciiPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-7 sm:pt-10">
      <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-zinc-600">
        <span className="grid h-6 w-6 place-items-center rounded-md border border-[#18181B] bg-[#7DD3FC] text-[#18181B]">
          <Binary size={13} />
        </span>
        CYBERSECURITY LEARN · TOOLS
      </p>
      <h1 className="mt-2.5 font-[family-name:var(--font-grotesk)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        ASCII Generator
      </h1>
      <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-zinc-700">
        Setiap huruf yang kamu ketik sebenarnya angka. Ketik teks di bawah dan lihat kode desimal,
        biner 8-bit, hex, dan Base64-nya berubah realtime — lalu balik arahnya di tab Decode.
        Semua berjalan lokal di browsermu.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] tabular-nums">
        <span className="rounded-full border border-[#18181B] bg-white px-3 py-1.5">ASCII 0–127</span>
        <span className="rounded-full border border-[#D6D3CD] bg-white px-3 py-1.5">128 slot · 7 bit + MSB 0</span>
        <Link
          href="/bab/2-encoding-hex-base64"
          className="flex items-center gap-1.5 rounded-full border border-[#D6D3CD] bg-[#FDE68A] px-3 py-1.5 font-bold transition hover:border-[#18181B]"
        >
          <ArrowLeft size={12} /> Bab 2: Encoding, Hex &amp; Base64
        </Link>
      </div>

      <div className="mt-6">
        <AsciiTool />
      </div>
    </main>
  );
}
