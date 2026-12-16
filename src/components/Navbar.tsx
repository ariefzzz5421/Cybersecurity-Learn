"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Binary, BookOpen, FileSearch, Menu, ShieldCheck, X } from "lucide-react";
import { chapters } from "@/data/chapters";
import { caseStudies } from "@/data/extra";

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

const sectionLink = (active: boolean) =>
  `rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold tabular-nums transition ${
    active ? "border-[#18181B] bg-[#CBE5B5]" : "border-transparent hover:border-[#D6D3CD] hover:bg-white"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const inKurikulum = path === "/" || path.startsWith("/bab/");
  const inKasus = path.startsWith("/studi-kasus");
  const inKamus = path.startsWith("/kamus");
  const inAscii = path.startsWith("/tools/ascii");

  return (
    <header className="relative z-20 border-b border-[#D6D3CD] bg-[#FAF9F5]">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Logo />
          <span className="truncate font-[family-name:var(--font-grotesk)] text-[15px] font-bold tracking-tight sm:text-[17px]">
            Cybersecurity Learn
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Bagian utama">
          <Link href="/" className={sectionLink(inKurikulum)}>Kurikulum · 6 Bab</Link>
          <Link href="/studi-kasus" className={sectionLink(inKasus)}>Studi Kasus · 5</Link>
          <Link href="/kamus" className={sectionLink(inKamus)}>Kamus</Link>
          <Link href="/tools/ascii" className={sectionLink(inAscii)}>ASCII Generator</Link>
        </nav>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="ml-auto flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#18181B] bg-white px-3 py-2 text-[12.5px] font-bold lg:hidden"
        >
          {open ? <X size={16} /> : <Menu size={16} />} Menu
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#D6D3CD] lg:hidden"
            aria-label="Menu navigasi"
          >
            <div className="space-y-4 px-4 py-3">
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 px-1 font-mono text-[10px] font-bold tracking-[0.16em] text-zinc-500">
                  <BookOpen size={12} /> KURIKULUM · 6 BAB
                </p>
                <div className="space-y-1.5">
                  <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl border border-[#D6D3CD] bg-white px-3 py-2.5 text-sm font-bold">
                    Peta Kurikulum
                  </Link>
                  {chapters.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/bab/${c.slug}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${
                        path === `/bab/${c.slug}` ? "border-[#18181B] bg-[#CBE5B5] font-bold" : "border-[#D6D3CD] bg-white"
                      }`}
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md font-mono text-[11px] font-bold" style={{ background: c.accent }}>
                        {c.num}
                      </span>
                      <span className="min-w-0 truncate">{c.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 px-1 font-mono text-[10px] font-bold tracking-[0.16em] text-zinc-500">
                  <FileSearch size={12} /> STUDI KASUS · 5
                </p>
                <div className="space-y-1.5">
                  {caseStudies.map((c, i) => (
                    <Link
                      key={c.slug}
                      href={`/studi-kasus/${c.slug}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm ${
                        path === `/studi-kasus/${c.slug}` ? "border-[#18181B] bg-[#FCA5A5] font-bold" : "border-[#D6D3CD] bg-white"
                      }`}
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md font-mono text-[11px] font-bold" style={{ background: c.accent }}>
                        {i + 1}
                      </span>
                      <span className="min-w-0 truncate">{c.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href="/kamus"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold ${
                  inKamus ? "border-[#18181B] bg-[#DDD6FE]" : "border-[#D6D3CD] bg-white"
                }`}
              >
                <BookOpen size={16} /> Kamus Interaktif
              </Link>
              <Link
                href="/tools/ascii"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-bold ${
                  inAscii ? "border-[#18181B] bg-[#7DD3FC]" : "border-[#D6D3CD] bg-white"
                }`}
              >
                <Binary size={16} /> ASCII Generator
              </Link>
              <p className="flex items-center gap-1.5 px-1 font-mono text-[10px] text-zinc-500">
                <ShieldCheck size={12} /> Semua simulator berjalan lokal di browsermu.
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
