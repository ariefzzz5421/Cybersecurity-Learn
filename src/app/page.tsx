import Link from "next/link";
import { ArrowRight, BookOpen, FileSearch } from "lucide-react";
import { chapters } from "@/data/chapters";
import { caseStudies, terms } from "@/data/extra";
import CurriculumGrid from "@/components/CurriculumGrid";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:pt-12">
      <p className="inline-block rounded-full border border-[#18181B] bg-[#CBE5B5] px-3 py-1 font-mono text-[11px] font-bold tracking-wide">
        DARI BIT SAMPAI KEAMANAN WEB
      </p>
      <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-grotesk)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
        Pahami angka di balik kriptografi, satu bab interaktif at a time.
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-700">
        Enam bab berurutan: bit dan biner, encoding, XOR, hashing SHA-256, enkripsi AES dan kunci ECC,
        lalu HTTPS serta JWT. Setiap bab punya panggung animasi, playground yang bisa kamu utak-atik,
        artikel terstruktur, dan mini challenge untuk menandai bab selesai.
      </p>
      <Link
        href={`/bab/${chapters[0].slug}`}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#18181B] bg-[#18181B] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0_#CBE5B5] transition hover:-translate-y-0.5"
      >
        Mulai Belajar dari Bab 1 <ArrowRight size={16} />
      </Link>

      <h2 className="mt-12 font-[family-name:var(--font-grotesk)] text-2xl font-bold tracking-tight">Peta Kurikulum</h2>
      <p className="mt-1 font-mono text-[11px] text-zinc-600">
        6 BAB · TOTAL ±{chapters.reduce((a, c) => a + c.minutes, 0)} MENIT · URUTAN DISARANKAN
      </p>
      <CurriculumGrid />

      <div className="mt-10 grid gap-3.5 sm:grid-cols-2">
        <Link
          href="/studi-kasus"
          className="group flex min-w-0 flex-col rounded-3xl border border-[#18181B] bg-[#FCA5A5]/40 p-5 transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#18181B]"
        >
          <span className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest">
            <FileSearch size={15} /> STUDI KASUS · {caseStudies.length}
          </span>
          <h3 className="mt-2.5 font-[family-name:var(--font-grotesk)] text-[19px] font-bold leading-snug tracking-tight">
            Wi-Fi kafe, chat E2EE, salt login, webhook HMAC
          </h3>
          <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-zinc-700">
            Lima skenario nyata dengan panggung animasi yang sama seperti di bab — lihat konsepnya bekerja di keseharian.
          </p>
          <span className="mt-4 flex items-center gap-1.5 text-[13px] font-bold">
            Buka studi kasus <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>
        <Link
          href="/kamus"
          className="group flex min-w-0 flex-col rounded-3xl border border-[#18181B] bg-[#DDD6FE]/50 p-5 transition hover:-translate-y-1 hover:shadow-[4px_4px_0_#18181B]"
        >
          <span className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-widest">
            <BookOpen size={15} /> KAMUS INTERAKTIF · {terms.length} ISTILAH
          </span>
          <h3 className="mt-2.5 font-[family-name:var(--font-grotesk)] text-[19px] font-bold leading-snug tracking-tight">
            Bit sampai HMAC, dengan analogi dan mini-widget
          </h3>
          <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-zinc-700">
            Cari istilah, saring per kategori, dan coba sendiri — termasuk demo salt yang membuat kata sandi sama menghasilkan hash berbeda.
          </p>
          <span className="mt-4 flex items-center gap-1.5 text-[13px] font-bold">
            Buka kamus <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </main>
  );
}
