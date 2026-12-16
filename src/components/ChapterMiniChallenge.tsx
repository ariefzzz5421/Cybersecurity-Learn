"use client";
import { useEffect, useState } from "react";
import { BadgeCheck, Check, Puzzle, X } from "lucide-react";
import { challenges } from "@/data/extra";
import { loadCompleted, markCompleted } from "@/lib/progress";

export default function ChapterMiniChallenge({ num, slug }: { num: number; slug: string }) {
  const items = challenges[num] ?? [];
  const [answers, setAnswers] = useState<(number | null)[]>(items.map(() => null));
  const [alreadyDone, setAlreadyDone] = useState(false);

  useEffect(() => {
    setAlreadyDone(loadCompleted().includes(slug));
  }, [slug]);

  const allCorrect = items.length > 0 && items.every((c, i) => answers[i] === c.answer);
  const done = alreadyDone || allCorrect;

  useEffect(() => {
    if (allCorrect) markCompleted(slug);
  }, [allCorrect, slug]);

  if (!items.length) return null;

  return (
    <section aria-label="Mini challenge bab" className="rounded-3xl border border-[#18181B] bg-[#FAF9F5] p-5 shadow-[4px_4px_0_#CBE5B5] sm:p-6">
      <h2 className="flex items-center gap-2.5 font-[family-name:var(--font-grotesk)] text-xl font-bold tracking-tight">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#18181B] bg-[#FDE68A]">
          <Puzzle size={17} />
        </span>
        Mini Challenge — Uji Pemahamanmu
      </h2>
      <p className="mt-2 text-[13px] text-zinc-700">
        Dua soal interaktif. Jawab keduanya dengan benar untuk menandai bab ini selesai (tersimpan di browsermu).
      </p>

      <div className="mt-4 space-y-5">
        {items.map((c, qi) => {
          const picked = answers[qi];
          const correct = picked === c.answer;
          return (
            <fieldset key={qi}>
              <legend className="text-[14.5px] font-bold leading-snug">
                <span className="mr-1.5 font-mono text-[11px] tabular-nums text-zinc-500">SOAL {qi + 1}/2</span>
                {c.question}
              </legend>
              <div className="mt-2.5 grid gap-2">
                {c.options.map((opt, oi) => {
                  const isPicked = picked === oi;
                  const isAnswer = oi === c.answer;
                  const state = picked === null ? "" : isAnswer ? "correct" : isPicked ? "wrong" : "";
                  return (
                    <button
                      key={oi}
                      onClick={() => setAnswers(answers.map((a, i) => (i === qi ? oi : a)))}
                      aria-pressed={isPicked}
                      className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] transition ${
                        state === "correct"
                          ? "border-green-700 bg-[#CBE5B5] font-bold"
                          : state === "wrong"
                            ? "border-red-700 bg-red-100 font-bold"
                            : "border-[#D6D3CD] bg-white hover:border-[#18181B]"
                      }`}
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current font-mono text-[10px] font-bold">
                        {state === "correct" ? <Check size={12} /> : state === "wrong" ? <X size={12} /> : String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <p
                  role="status"
                  className={`mt-2 rounded-xl border px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    correct ? "border-green-700/50 bg-green-50 text-green-900" : "border-red-700/40 bg-red-50 text-red-900"
                  }`}
                >
                  <b>{correct ? "Benar! " : "Belum tepat. "}</b>
                  {c.why}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      {done && (
        <p role="status" className="mt-5 flex items-center gap-2 rounded-2xl border border-green-700 bg-[#CBE5B5] px-4 py-3 text-[14px] font-bold text-green-950">
          <BadgeCheck size={18} />
          Bab {num} selesai — progresmu tersimpan. Lihat lencana hijau di Peta Kurikulum.
        </p>
      )}
    </section>
  );
}
