import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Binary, Clock3, History, Lightbulb, ListOrdered, Workflow } from "lucide-react";
import { bySlug, chapters } from "@/data/chapters";
import Stage from "@/components/Stage";
import ChapterMiniChallenge from "@/components/ChapterMiniChallenge";

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = bySlug(slug);
  return c ? { title: `Bab ${c.num}: ${c.title} — Cybersecurity Learn`, description: c.short } : {};
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5 sm:p-6">
      <h2 className="flex items-center gap-2.5 font-[family-name:var(--font-grotesk)] text-xl font-bold tracking-tight">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#18181B] bg-[#CBE5B5]">{icon}</span>
        {title}
      </h2>
      <div className="mt-3.5 space-y-3 text-[14.5px] leading-relaxed text-zinc-800">{children}</div>
    </section>
  );
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = bySlug(slug);
  if (!chapter) notFound();
  const prev = chapters[chapter.num - 2];
  const next = chapters[chapter.num];
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-7 sm:pt-10">
      <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-zinc-600">
        CYBERSECURITY LEARN · BAB {chapter.num} DARI 6
      </p>
      <h1 className="mt-2.5 font-[family-name:var(--font-grotesk)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {chapter.title}
      </h1>
      <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-zinc-700">{chapter.short}</p>
      <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] tabular-nums">
        <span className="flex items-center gap-1.5 rounded-full border border-[#18181B] bg-white px-3 py-1.5"><Clock3 size={12} /> ±{chapter.minutes} menit</span>
        <span className="rounded-full border border-[#D6D3CD] bg-white px-3 py-1.5">Level {chapter.level}</span>
        <span className="rounded-full border border-[#D6D3CD] px-3 py-1.5" style={{ background: chapter.accent }}>5 langkah + playground</span>
      </div>

      {chapter.slug === "2-encoding-hex-base64" && (
        <Link
          href="/tools/ascii"
          className="mt-5 flex items-center gap-3 rounded-2xl border border-[#18181B] bg-[#7DD3FC] px-4 py-3.5 shadow-[3px_3px_0_#18181B] transition hover:-translate-y-0.5"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#18181B] bg-white">
            <Binary size={19} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-[family-name:var(--font-grotesk)] text-[15px] font-bold tracking-tight">Coba langsung: ASCII Generator</span>
            <span className="block text-[12.5px] leading-snug text-zinc-800">Ketik teks → desimal, biner 8-bit, hex &amp; Base64 realtime, plus peta 128 slot ASCII.</span>
          </span>
          <ArrowRight size={18} className="shrink-0" />
        </Link>
      )}

      <div className="mt-6"><Stage chapter={chapter} /></div>

      <div className="mt-6 space-y-4">
        <Section icon={<History size={17} />} title="Sejarah & Latar Belakang">
          {chapter.article.sejarah.map((p, i) => <p key={i}>{p}</p>)}
        </Section>
        <Section icon={<Workflow size={17} />} title="Mekanisme & Cara Kerja Teknis">
          {chapter.article.mekanisme.map((p, i) => <p key={i}>{p}</p>)}
        </Section>
        <Section icon={<ListOrdered size={17} />} title="Alur Input → Proses → Output">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                  <th className="border-b border-[#D6D3CD] py-2 pr-3">INPUT</th>
                  <th className="border-b border-[#D6D3CD] py-2 pr-3">PROSES</th>
                  <th className="border-b border-[#D6D3CD] py-2">OUTPUT</th>
                </tr>
              </thead>
              <tbody>
                {chapter.article.flow.map(([a, b, c], i) => (
                  <tr key={i} className="font-mono tabular-nums">
                    <td className="border-b border-[#E7E2D6] py-2.5 pr-3"><span className="rounded bg-[#7DD3FC]/60 px-1.5 py-0.5">{a}</span></td>
                    <td className="border-b border-[#E7E2D6] py-2.5 pr-3"><span className="rounded bg-[#FDE68A]/70 px-1.5 py-0.5">{b}</span></td>
                    <td className="border-b border-[#E7E2D6] py-2.5"><span className="rounded bg-[#DDD6FE]/80 px-1.5 py-0.5">{c}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <Section icon={<Lightbulb size={17} />} title="Penggunaan di Dunia Nyata">
          <div className="grid gap-3 sm:grid-cols-3">
            {chapter.article.cases.map(([title, body]) => (
              <div key={title} className="min-w-0 rounded-2xl border border-[#D6D3CD] bg-white p-4">
                <h3 className="font-[family-name:var(--font-grotesk)] text-[15px] font-bold tracking-tight">{title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-700">{body}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <div className="mt-6">
        <ChapterMiniChallenge num={chapter.num} slug={chapter.slug} />
      </div>

      <nav className="mt-8 flex items-stretch gap-3" aria-label="Navigasi bab">
        {prev ? (
          <Link href={`/bab/${prev.slug}`} className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-[#D6D3CD] bg-[#FAF9F5] px-4 py-3.5 text-sm font-bold transition hover:border-[#18181B]">
            <ArrowLeft size={16} className="shrink-0" />
            <span className="min-w-0"><span className="block font-mono text-[10px] font-normal text-zinc-500">BAB SEBELUMNYA</span><span className="block truncate">{prev.title}</span></span>
          </Link>
        ) : (
          <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-[#D6D3CD] bg-[#FAF9F5] px-4 py-3.5 text-sm font-bold transition hover:border-[#18181B]">
            <ArrowLeft size={16} className="shrink-0" /> Peta Kurikulum
          </Link>
        )}
        {next ? (
          <Link href={`/bab/${next.slug}`} className="flex min-w-0 flex-1 items-center justify-end gap-2 rounded-2xl border border-[#18181B] bg-[#CBE5B5] px-4 py-3.5 text-right text-sm font-bold shadow-[3px_3px_0_#18181B] transition hover:-translate-y-0.5">
            <span className="min-w-0"><span className="block font-mono text-[10px] font-normal">BAB BERIKUTNYA</span><span className="block truncate">{next.title}</span></span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        ) : (
          <Link href="/" className="flex min-w-0 flex-1 items-center justify-end gap-2 rounded-2xl border border-[#18181B] bg-[#CBE5B5] px-4 py-3.5 text-sm font-bold shadow-[3px_3px_0_#18181B]">
            Selesai — kembali ke peta <ArrowRight size={16} className="shrink-0" />
          </Link>
        )}
      </nav>
    </main>
  );
}
