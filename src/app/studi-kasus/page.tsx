import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock3, Coffee, MessageCircleCode, ReceiptText, ShieldCheck, Siren } from "lucide-react";
import { caseStudies } from "@/data/extra";

export const metadata: Metadata = {
  title: "Studi Kasus — Cybersecurity Learn",
  description: "Lima studi kasus nyata: Wi-Fi kafe dan HTTPS, chat end-to-end, login dengan salt, notifikasi pembayaran HMAC, dan post-breach defense (revoke sesi + enkripsi kolom AES-256-GCM).",
};

const icons = [Coffee, MessageCircleCode, ShieldCheck, ReceiptText, Siren];

export default function StudiKasusIndex() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:pt-12">
      <p className="inline-block rounded-full border border-[#18181B] bg-[#FCA5A5] px-3 py-1 font-mono text-[11px] font-bold tracking-wide">
        STUDI KASUS NYATA
      </p>
      <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-grotesk)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
        Kriptografi yang bekerja diam-diam di keseharianmu.
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-700">
        Lima skenario nyata yang memakai konsep dari enam bab kurikulum — masing-masing dengan
        panggung animasi langkah demi langkah yang sama seperti di bab.
      </p>

      <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
        {caseStudies.map((c, i) => {
          const Icon = icons[i];
          return (
            <Link key={c.slug} href={`/studi-kasus/${c.slug}`}
              className="group flex min-w-0 flex-col rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5 transition hover:-translate-y-1 hover:border-[#18181B] hover:shadow-[4px_4px_0_#18181B]">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#18181B]" style={{ background: c.accent }}>
                  <Icon size={19} />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-widest">STUDI KASUS {i + 1}</span>
                <span className="ml-auto flex items-center gap-1 font-mono text-[11px] tabular-nums text-zinc-600">
                  <Clock3 size={12} /> {c.minutes} mnt
                </span>
              </div>
              <h2 className="mt-3.5 font-[family-name:var(--font-grotesk)] text-[19px] font-bold leading-snug tracking-tight">{c.title}</h2>
              <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-zinc-700">{c.short}</p>
              <span className="mt-4 flex items-center gap-1.5 text-[13px] font-bold">
                Baca studi kasus <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
