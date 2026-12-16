import Link from "next/link";
import { ArrowRight, Binary, Clock3, Fingerprint, KeyRound, LockKeyhole, Network, Shuffle } from "lucide-react";
import { chapters } from "@/data/chapters";

const icons = [Binary, Shuffle, KeyRound, Fingerprint, LockKeyhole, Network];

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
        dan artikel sejarah sampai studi kasus nyata.
      </p>
      <Link href={`/bab/${chapters[0].slug}`}
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#18181B] bg-[#18181B] px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0_#CBE5B5] transition hover:-translate-y-0.5">
        Mulai Belajar dari Bab 1 <ArrowRight size={16} />
      </Link>

      <h2 className="mt-12 font-[family-name:var(--font-grotesk)] text-2xl font-bold tracking-tight">Peta Kurikulum</h2>
      <p className="mt-1 font-mono text-[11px] text-zinc-600">6 BAB · TOTAL ±{chapters.reduce((a, c) => a + c.minutes, 0)} MENIT · URUTAN DISARANKAN</p>
      <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((c, i) => {
          const Icon = icons[i];
          return (
            <Link key={c.slug} href={`/bab/${c.slug}`}
              className="group flex min-w-0 flex-col rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5 transition hover:-translate-y-1 hover:border-[#18181B] hover:shadow-[4px_4px_0_#18181B]">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#18181B]" style={{ background: c.accent }}>
                  <Icon size={19} />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-widest">BAB {c.num}</span>
                <span className="ml-auto flex items-center gap-1 font-mono text-[11px] tabular-nums text-zinc-600"><Clock3 size={12} /> {c.minutes} mnt</span>
              </div>
              <h3 className="mt-3.5 font-[family-name:var(--font-grotesk)] text-[19px] font-bold leading-snug tracking-tight">{c.title}</h3>
              <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-zinc-700">{c.short}</p>
              <span className="mt-4 flex items-center gap-1.5 text-[13px] font-bold">
                Buka bab <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                <span className="ml-auto rounded-full border border-[#D6D3CD] bg-white px-2 py-0.5 font-mono text-[10px]">{c.level}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
