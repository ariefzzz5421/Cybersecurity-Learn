"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Binary, Check, Clock3, Fingerprint, KeyRound, LockKeyhole, Network, Shuffle } from "lucide-react";
import { chapters } from "@/data/chapters";
import { loadCompleted, PROGRESS_EVENT } from "@/lib/progress";

const icons = [Binary, Shuffle, KeyRound, Fingerprint, LockKeyhole, Network];

export default function CurriculumGrid() {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(loadCompleted());
    const onChange = () => setCompleted(loadCompleted());
    window.addEventListener(PROGRESS_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const doneCount = chapters.filter((c) => completed.includes(c.slug)).length;

  return (
    <div>
      <div className="mt-4 rounded-2xl border border-[#D6D3CD] bg-[#FAF9F5] px-4 py-3">
        <div className="flex items-center gap-2">
          <p className="font-mono text-[12px] font-bold tabular-nums">
            {doneCount}/6 Bab Selesai
          </p>
          <p className="ml-auto font-mono text-[10px] text-zinc-600">
            {doneCount === 6 ? "SEMUA BAB TUNTAS" : "SELESAIKAN MINI CHALLENGE TIAP BAB"}
          </p>
        </div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full border border-[#18181B] bg-white" aria-hidden>
          <div className="h-full bg-[#7CB85C] transition-all duration-500" style={{ width: `${(doneCount / 6) * 100}%` }} />
        </div>
      </div>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((c, i) => {
          const Icon = icons[i];
          const done = completed.includes(c.slug);
          return (
            <Link
              key={c.slug}
              href={`/bab/${c.slug}`}
              className="group relative flex min-w-0 flex-col rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5 transition hover:-translate-y-1 hover:border-[#18181B] hover:shadow-[4px_4px_0_#18181B]"
            >
              {done && (
                <span
                  className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-green-700 bg-[#CBE5B5] px-2 py-0.5 font-mono text-[10px] font-bold text-green-900"
                  aria-label="Bab selesai"
                >
                  <Check size={11} strokeWidth={3.5} /> SELESAI
                </span>
              )}
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#18181B]" style={{ background: c.accent }}>
                  <Icon size={19} />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-widest">BAB {c.num}</span>
              </div>
              <h3 className="mt-3.5 font-[family-name:var(--font-grotesk)] text-[19px] font-bold leading-snug tracking-tight">{c.title}</h3>
              <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-zinc-700">{c.short}</p>
              <span className="mt-4 flex items-center gap-1.5 text-[13px] font-bold">
                {done ? "Ulangi bab" : "Buka bab"} <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                <span className="ml-auto flex items-center gap-1 font-mono text-[11px] tabular-nums text-zinc-600">
                  <Clock3 size={12} /> {c.minutes} mnt
                </span>
                <span className="rounded-full border border-[#D6D3CD] bg-white px-2 py-0.5 font-mono text-[10px]">{c.level}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
