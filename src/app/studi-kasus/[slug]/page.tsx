import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Clock3, History, Lightbulb, ListOrdered } from "lucide-react";
import { caseBySlug, caseStudies } from "@/data/extra";
import ExplorableStageViewport from "@/components/ExplorableStageViewport";
import PostBreachSimulator from "@/components/PostBreachSimulator";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = caseBySlug(slug);
  return c ? { title: `${c.title} — Studi Kasus Cybersecurity Learn`, description: c.short } : {};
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

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseBySlug(slug);
  if (!study) notFound();
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[idx + 1];

  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-7 sm:pt-10">
      <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-zinc-600">
        CYBERSECURITY LEARN · STUDI KASUS {idx + 1} DARI {caseStudies.length}
      </p>
      <h1 className="mt-2.5 font-[family-name:var(--font-grotesk)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {study.title}
      </h1>
      <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-zinc-700">{study.short}</p>
      <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] tabular-nums">
        <span className="flex items-center gap-1.5 rounded-full border border-[#18181B] bg-white px-3 py-1.5">
          <Clock3 size={12} /> ±{study.minutes} menit
        </span>
        <span className="rounded-full border border-[#D6D3CD] px-3 py-1.5" style={{ background: study.accent }}>
          {study.steps.length} langkah animasi
        </span>
        {study.related.map((r) => (
          <Link key={r.href} href={r.href} className="rounded-full border border-[#D6D3CD] bg-white px-3 py-1.5 font-bold hover:border-[#18181B]">
            {r.label}
          </Link>
        ))}
      </div>

      <div className="mt-6">
        <ExplorableStageViewport steps={study.steps} accent={study.accent} ariaLabel="Panggung visual studi kasus" />
      </div>

      {study.slug === "post-breach-defense" && (
        <div className="mt-6"><PostBreachSimulator /></div>
      )}

      <div className="mt-6 space-y-4">
        <Section icon={<History size={17} />} title="Latar Belakang">
          {study.latar.map((p, i) => <p key={i}>{p}</p>)}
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
                {study.flow.map(([a, b, c], i) => (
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
        <Section icon={<Lightbulb size={17} />} title="Pelajaran Praktis">
          <ul className="space-y-2.5">
            {study.pelajaran.map((p, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-[#18181B] font-mono text-[10px] font-bold" style={{ background: study.accent }}>
                  {i + 1}
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <nav className="mt-8 flex items-stretch gap-3" aria-label="Navigasi studi kasus">
        <Link href="/studi-kasus" className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-[#D6D3CD] bg-[#FAF9F5] px-4 py-3.5 text-sm font-bold transition hover:border-[#18181B]">
          <ArrowLeft size={16} className="shrink-0" /> Semua Studi Kasus
        </Link>
        {next ? (
          <Link href={`/studi-kasus/${next.slug}`} className="flex min-w-0 flex-1 items-center justify-end gap-2 rounded-2xl border border-[#18181B] bg-[#CBE5B5] px-4 py-3.5 text-right text-sm font-bold shadow-[3px_3px_0_#18181B] transition hover:-translate-y-0.5">
            <span className="min-w-0">
              <span className="block font-mono text-[10px] font-normal">STUDI KASUS BERIKUTNYA</span>
              <span className="block truncate">{next.title}</span>
            </span>
            <ArrowRight size={16} className="shrink-0" />
          </Link>
        ) : (
          <Link href="/kamus" className="flex min-w-0 flex-1 items-center justify-end gap-2 rounded-2xl border border-[#18181B] bg-[#CBE5B5] px-4 py-3.5 text-sm font-bold shadow-[3px_3px_0_#18181B]">
            Lanjut ke Kamus <ArrowRight size={16} className="shrink-0" />
          </Link>
        )}
      </nav>
    </main>
  );
}
