"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, Menu, ShieldCheck, X } from "lucide-react";
import { chapters } from "@/data/chapters";

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="14" fill="#18181B" />
      <path d="M32 8 50 15v14c0 12-7.5 21-18 27C21.5 50 14 41 14 29V15Z" fill="#CBE5B5" />
      <rect x="24" y="27" width="16" height="13" rx="2" fill="#18181B" />
      <path d="M27 27v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#18181B" strokeWidth="3.5" />
      <circle cx="32" cy="33" r="2.4" fill="#FDE68A" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="relative z-20 border-b border-[#D6D3CD] bg-[#FAF9F5]">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
          <span className="truncate font-[family-name:var(--font-grotesk)] text-[15px] sm:text-[17px] font-bold tracking-tight">
            Cybersecurity Learn
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Bab">
          {chapters.map((c) => (
            <Link key={c.slug} href={`/bab/${c.slug}`}
              className={`rounded-full border px-3 py-1.5 font-mono text-[11px] tabular-nums transition ${
                path === `/bab/${c.slug}` ? "border-[#18181B] bg-[#CBE5B5] font-bold" : "border-transparent hover:border-[#D6D3CD] hover:bg-white"
              }`}>
              Bab {c.num}
            </Link>
          ))}
        </nav>
        <button onClick={() => setOpen((v) => !v)} aria-expanded={open}
          className="ml-auto flex items-center gap-2 rounded-full border border-[#18181B] bg-white shrink-0 whitespace-nowrap px-3 py-2 text-[12.5px] font-bold lg:hidden">
          {open ? <X size={16} /> : <Menu size={16} />} Daftar Bab
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D6D3CD] lg:hidden" aria-label="Daftar bab">
            <div className="space-y-1.5 px-4 py-3">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm font-bold">
                <BookOpen size={16} /> Peta Kurikulum
              </Link>
              {chapters.map((c) => (
                <Link key={c.slug} href={`/bab/${c.slug}`} onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${
                    path === `/bab/${c.slug}` ? "border-[#18181B] bg-[#CBE5B5] font-bold" : "border-[#D6D3CD] bg-white"
                  }`}>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md font-mono text-[11px] font-bold" style={{ background: c.accent }}>{c.num}</span>
                  <span className="min-w-0 truncate">{c.title}</span>
                </Link>
              ))}
              <p className="flex items-center gap-1.5 px-1 pt-1 font-mono text-[10px] text-zinc-500">
                <ShieldCheck size={12} /> Semua simulator berjalan lokal di browsermu.
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
