"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeftRight, Binary, CaseSensitive, Check, Copy, CornerDownLeft, Delete,
  Equal, Keyboard, LayoutGrid, Lock, Monitor, Table2, TriangleAlert, Type,
} from "lucide-react";

const mono = "font-mono tabular-nums";
const grotesk = "font-[family-name:var(--font-grotesk)]";
const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

type Category = { name: string; range: string; color: string };
function categoryOf(code: number): Category {
  if (code >= 65 && code <= 90) return { name: "Huruf besar", range: "65–90", color: "#7DD3FC" };
  if (code >= 97 && code <= 122) return { name: "Huruf kecil", range: "97–122", color: "#CBE5B5" };
  if (code >= 48 && code <= 57) return { name: "Digit", range: "48–57", color: "#FDE68A" };
  if (code === 32) return { name: "Spasi", range: "32", color: "#E7E2D6" };
  if (code < 32 || code === 127) return { name: "Kontrol", range: "0–31 & 127", color: "#FCA5A5" };
  if (code <= 126) return { name: "Simbol", range: "33–47 · 58–64 · 91–96 · 123–126", color: "#DDD6FE" };
  return { name: "Non-ASCII", range: "> 127", color: "#FDBA74" };
}

const CONTROL_NAMES: Record<number, string> = {
  0: "NUL", 7: "BEL", 8: "BS", 9: "TAB", 10: "LF ⏎", 13: "CR", 27: "ESC", 32: "SPASI", 127: "DEL",
};
const charLabel = (code: number) =>
  code === 32 ? "␣" : CONTROL_NAMES[code] ?? (code < 32 || code === 127 ? `CTRL` : String.fromCodePoint(code));
const bin8 = (code: number) => code.toString(2).padStart(8, "0");
const hex2 = (code: number) => code.toString(16).toUpperCase().padStart(2, "0");

function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("ok");
    } catch {
      setState("fail");
    }
    window.setTimeout(() => setState("idle"), 1600);
  };
  return (
    <button
      onClick={copy}
      disabled={!value}
      className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition disabled:opacity-40 ${mono} ${
        state === "ok" ? "border-[#18181B] bg-[#CBE5B5]" : "border-[#18181B] bg-white hover:bg-[#F4F2EC]"
      }`}
    >
      {state === "ok" ? <Check size={12} /> : <Copy size={12} />}
      {state === "ok" ? "Tersalin" : state === "fail" ? "Gagal" : label}
    </button>
  );
}

function BitBoxes({ code, color, highlight, lockedMsb, size = "md" }: {
  code: number; color: string; highlight?: number; lockedMsb?: boolean; size?: "sm" | "md";
}) {
  const bits = bin8(code).slice(-8).split("");
  const box = size === "sm" ? "h-7 w-6 text-[12px]" : "h-9 w-8 text-[14px]";
  return (
    <div>
      <div className="flex flex-wrap gap-1">
        {bits.map((b, i) => {
          const lit = b === "1";
          const isHi = highlight === WEIGHTS[i];
          return (
            <motion.span
              key={i}
              animate={isHi ? { scale: [1, 1.18, 1] } : { scale: 1 }}
              transition={{ duration: 0.45 }}
              className={`relative grid place-items-center rounded-lg border ${box} ${mono} ${
                lit ? "border-[#18181B] font-bold" : "border-[#D6D3CD] bg-white text-zinc-400"
              } ${isHi ? "ring-2 ring-[#18181B] ring-offset-1 ring-offset-[#FAF9F5]" : ""}`}
              style={lit ? { background: color } : undefined}
              title={`bit bernilai ${WEIGHTS[i]}`}
            >
              {b}
              {lockedMsb && i === 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full border border-[#18181B] bg-white">
                  <Lock size={8} />
                </span>
              )}
            </motion.span>
          );
        })}
      </div>
      <div className={`mt-1 flex flex-wrap gap-1 text-[9px] text-zinc-500 ${mono}`}>
        {WEIGHTS.map((w) => (
          <span key={w} className={`${size === "sm" ? "w-6" : "w-8"} text-center ${highlight === w ? "font-bold text-[#18181B]" : ""}`}>{w}</span>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ icon, color, title, sub }: { icon: React.ReactNode; color: string; title: string; sub: string }) {
  return (
    <div className="mb-4">
      <h2 className={`flex items-center gap-2.5 text-xl font-bold tracking-tight ${grotesk}`}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#18181B]" style={{ background: color }}>{icon}</span>
        {title}
      </h2>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-700">{sub}</p>
    </div>
  );
}

const card = "rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5 sm:p-6";
const PRESETS = ["Ariefz", "Hello 2026", "crypto{ASCII}", "Admin123"];

function EncodePanel() {
  const [text, setText] = useState("Ariefz");
  const chars = useMemo(() => [...text].map((ch) => ({ ch, code: ch.codePointAt(0) ?? 0 })), [text]);
  const decimal = chars.length ? `[${chars.map((c) => c.code).join(", ")}]` : "";
  const binary = chars.map((c) => bin8(c.code)).join(" ");
  const hex = chars.map((c) => hex2(c.code)).join(" ");
  const base64 = useMemo(() => {
    if (!text) return "";
    const bytes = new TextEncoder().encode(text);
    let s = "";
    bytes.forEach((b) => { s += String.fromCharCode(b); });
    return btoa(s);
  }, [text]);
  const nonAscii = chars.filter((c) => c.code > 127).length;

  const outputs: [string, string, string][] = [
    ["Desimal (array kode ASCII)", decimal, "#7DD3FC"],
    ["Biner 8-bit", binary, "#CBE5B5"],
    ["Hexadecimal", hex, "#FDE68A"],
    ["Base64 (dari byte UTF-8)", base64, "#DDD6FE"],
  ];

  return (
    <div>
      <label htmlFor="ascii-encode-input" className={`text-[11px] font-bold tracking-[0.14em] text-zinc-600 ${mono}`}>
        TEKS MASUKAN · {chars.length} KARAKTER
      </label>
      <div className="mt-2 flex items-stretch gap-2">
        <input
          id="ascii-encode-input"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 120))}
          placeholder="Ketik sesuatu… mis. Halo!"
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          className={`min-w-0 flex-1 rounded-2xl border border-[#18181B] bg-white px-4 py-3 text-[16px] font-bold shadow-[3px_3px_0_#18181B] outline-none placeholder:font-normal placeholder:text-zinc-400 ${mono}`}
        />
        <button
          onClick={() => setText("")}
          aria-label="Hapus teks"
          className="grid w-12 shrink-0 place-items-center rounded-2xl border border-[#D6D3CD] bg-white transition hover:border-[#18181B]"
        >
          <Delete size={18} />
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className={`text-[11px] text-zinc-500 ${mono}`}>Preset:</span>
        {PRESETS.map((p) => (
          <button
            key={p}
            onClick={() => setText(p)}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-bold transition ${mono} ${
              text === p ? "border-[#18181B] bg-[#7DD3FC]" : "border-[#D6D3CD] bg-white hover:border-[#18181B]"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {nonAscii > 0 && (
        <p className="mt-3 flex items-start gap-2 rounded-2xl border border-[#18181B] bg-[#FDBA74]/50 px-3.5 py-2.5 text-[12.5px] leading-relaxed">
          <TriangleAlert size={15} className="mt-0.5 shrink-0" />
          <span>{nonAscii} karakter di luar ASCII (kode &gt; 127). Kartunya ditandai Non-ASCII; di dunia nyata karakter itu disimpan sebagai beberapa byte UTF-8 — Base64 di bawah sudah memakai byte UTF-8-nya.</span>
        </p>
      )}

      <div className="mt-5 space-y-2.5">
        {outputs.map(([label, value, color]) => (
          <div key={label} className="rounded-2xl border border-[#D6D3CD] bg-white p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className={`flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-zinc-600 ${mono}`}>
                <span className="h-2.5 w-2.5 rounded-[4px] border border-[#18181B]" style={{ background: color }} />
                {label.toUpperCase()}
              </span>
              <CopyButton value={value} />
            </div>
            <p className={`mt-2 break-all text-[14px] font-bold leading-relaxed ${mono}`}>{value || <span className="font-normal text-zinc-400">— kosong —</span>}</p>
          </div>
        ))}
      </div>

      <h3 className={`mt-6 text-[15px] font-bold tracking-tight ${grotesk}`}>Bedah per karakter</h3>
      {chars.length === 0 ? (
        <p className="mt-2 rounded-2xl border border-dashed border-[#D6D3CD] bg-white px-4 py-6 text-center text-[13px] text-zinc-500">
          Ketik teks di atas atau pilih preset — tiap karakter akan dibedah jadi kartu kode + 8 kotak bit di sini.
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {chars.map(({ ch, code }, i) => {
              const cat = categoryOf(code);
              return (
                <motion.article
                  key={`${i}-${ch}`}
                  layout
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.22, delay: Math.min(i * 0.03, 0.3) }}
                  className="min-w-0 rounded-2xl border border-[#D6D3CD] bg-white p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className={`grid h-12 min-w-12 place-items-center rounded-xl border border-[#18181B] px-1.5 text-[22px] font-bold ${grotesk}`} style={{ background: cat.color }}>
                      {charLabel(code)}
                    </span>
                    <span className={`rounded-full border border-[#18181B] px-2 py-0.5 text-[10px] font-bold ${mono}`} style={{ background: cat.color }}>
                      {cat.name} · {cat.range}
                    </span>
                  </div>
                  <p className={`mt-2.5 text-[13px] ${mono}`}>
                    desimal <b>{code}</b> · hex <b>0x{hex2(code)}</b>
                  </p>
                  <div className="mt-2 overflow-x-auto pb-0.5">
                    <BitBoxes code={code} color={cat.color} size="sm" />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

type DecodeMode = "decimal" | "hex" | "binary";
const DECODE_META: Record<DecodeMode, { label: string; hint: string; example: string }> = {
  decimal: { label: "Desimal", hint: "Kode dipisah spasi atau koma, tiap kode 0–127 (byte sampai 255 diterima).", example: "72, 101, 108, 108, 111, 32, 50, 48, 50, 54" },
  hex: { label: "Hex", hint: "Pasangan hex dipisah spasi/koma, atau satu rangkaian genap tanpa pemisah. Awalan 0x boleh.", example: "48 65 6C 6C 6F 20 32 30 32 36" },
  binary: { label: "Biner 8-bit", hint: "Tiap karakter tepat 8 bit (0/1), dipisah spasi — atau rangkaian kelipatan 8 tanpa pemisah.", example: "01001000 01100101 01101100 01101100 01101111" },
};

function parseDecode(mode: DecodeMode, raw: string): { codes: number[]; errors: string[] } {
  const codes: number[] = [];
  const errors: string[] = [];
  const input = raw.trim();
  if (!input) return { codes, errors };
  const push = (n: number, token: string) => {
    if (n > 255) errors.push(`"${token}" = ${n} melebihi 255 — satu byte maksimal 255, ASCII murni maksimal 127.`);
    else codes.push(n);
  };
  if (mode === "decimal") {
    for (const t of input.split(/[\s,;]+/).filter(Boolean)) {
      if (!/^\d+$/.test(t)) errors.push(`"${t}" bukan angka desimal — pakai digit 0–9 saja, pisahkan dengan spasi atau koma.`);
      else push(parseInt(t, 10), t);
    }
  } else if (mode === "hex") {
    const cleaned = input.replace(/0x/gi, " ");
    const tokens = cleaned.split(/[\s,;]+/).filter(Boolean);
    const parts = tokens.length === 1 && tokens[0].length > 2 ? (tokens[0].match(/.{1,2}/g) ?? []) : tokens;
    for (const t of parts) {
      if (!/^[0-9a-fA-F]{1,2}$/.test(t)) errors.push(`"${t}" bukan hex yang valid — satu byte = 2 simbol dari 0–9 dan A–F.`);
      else push(parseInt(t, 16), t);
    }
    if (tokens.length === 1 && tokens[0].length > 2 && tokens[0].length % 2 === 1)
      errors.push("Rangkaian hex tanpa pemisah harus genap — tiap byte tepat 2 simbol hex.");
  } else {
    const tokens = input.split(/[\s,;]+/).filter(Boolean);
    const parts = tokens.length === 1 && tokens[0].length > 8 ? (tokens[0].match(/.{1,8}/g) ?? []) : tokens;
    for (const t of parts) {
      if (!/^[01]+$/.test(t)) errors.push(`"${t}" mengandung selain 0/1 — biner hanya punya dua simbol itu.`);
      else if (t.length !== 8) errors.push(`"${t}" hanya ${t.length} bit — tiap karakter ASCII butuh tepat 8 bit, tambahkan 0 di depan bila perlu.`);
      else codes.push(parseInt(t, 2));
    }
  }
  return { codes, errors };
}

function DecodePanel() {
  const [mode, setMode] = useState<DecodeMode>("decimal");
  const [raw, setRaw] = useState(DECODE_META.decimal.example);
  const { codes, errors } = useMemo(() => parseDecode(mode, raw), [mode, raw]);
  const text = codes.map((c) => String.fromCharCode(c)).join("");
  const aboveAscii = codes.filter((c) => c > 127).length;

  return (
    <div>
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Format masukan decode">
        {(Object.keys(DECODE_META) as DecodeMode[]).map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            onClick={() => { setMode(m); setRaw(DECODE_META[m].example); }}
            className={`rounded-full border px-3.5 py-1.5 text-[12px] font-bold transition ${mono} ${
              mode === m ? "border-[#18181B] bg-[#DDD6FE] shadow-[2px_2px_0_#18181B]" : "border-[#D6D3CD] bg-white hover:border-[#18181B]"
            }`}
          >
            {DECODE_META[m].label}
          </button>
        ))}
      </div>
      <label htmlFor="ascii-decode-input" className={`mt-4 block text-[11px] font-bold tracking-[0.14em] text-zinc-600 ${mono}`}>
        KODE {DECODE_META[mode].label.toUpperCase()} MASUKAN
      </label>
      <textarea
        id="ascii-decode-input"
        value={raw}
        onChange={(e) => setRaw(e.target.value.slice(0, 2000))}
        rows={3}
        placeholder={DECODE_META[mode].example}
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
        className={`mt-2 w-full resize-y rounded-2xl border border-[#18181B] bg-white px-4 py-3 text-[14px] font-bold leading-relaxed shadow-[3px_3px_0_#18181B] outline-none placeholder:font-normal placeholder:text-zinc-400 ${mono}`}
      />
      <p className="mt-1.5 text-[12px] text-zinc-600">{DECODE_META[mode].hint}</p>

      {errors.length > 0 && (
        <div className="mt-3 space-y-1.5 rounded-2xl border border-[#18181B] bg-[#FCA5A5]/40 px-3.5 py-3">
          {errors.slice(0, 4).map((e, i) => (
            <p key={i} className="flex items-start gap-2 text-[12.5px] leading-relaxed">
              <TriangleAlert size={14} className="mt-0.5 shrink-0" /> <span>{e}</span>
            </p>
          ))}
          {errors.length > 4 && <p className={`pl-6 text-[12px] ${mono}`}>…dan {errors.length - 4} masalah lain.</p>}
        </div>
      )}

      <div className="mt-4 rounded-2xl border border-[#18181B] bg-white p-4 shadow-[3px_3px_0_#18181B]">
        <div className="flex items-center justify-between gap-2">
          <span className={`flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-zinc-600 ${mono}`}>
            <Type size={13} /> HASIL TEKS{errors.length > 0 && codes.length > 0 ? " (SEBAGIAN YANG VALID)" : ""}
          </span>
          <CopyButton value={text} />
        </div>
        <p className={`mt-2 min-h-8 break-all text-[20px] font-bold leading-snug ${mono}`}>
          {text || <span className="text-[14px] font-normal text-zinc-400">— belum ada kode valid —</span>}
        </p>
        {codes.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {codes.slice(0, 64).map((c, i) => {
              const cat = categoryOf(c);
              return (
                <span key={i} title={`${charLabel(c)} = ${c} = 0x${hex2(c)}`} className={`rounded-md border border-[#18181B] px-1.5 py-0.5 text-[11px] font-bold ${mono}`} style={{ background: cat.color }}>
                  {charLabel(c)}<span className="font-normal text-zinc-700">·{c}</span>
                </span>
              );
            })}
            {codes.length > 64 && <span className={`px-1 py-0.5 text-[11px] text-zinc-500 ${mono}`}>+{codes.length - 64} lagi</span>}
          </div>
        )}
        {aboveAscii > 0 && (
          <p className="mt-2.5 text-[12px] leading-relaxed text-zinc-600">
            Catatan: {aboveAscii} byte di atas 127 — itu bukan ASCII murni; hasilnya ditampilkan sebagai karakter Latin-1.
          </p>
        )}
      </div>
    </div>
  );
}

const KEYS = [
  { label: "A", code: 65 }, { label: "a", code: 97 }, { label: "0", code: 48 },
  { label: "@", code: 64 }, { label: "Enter", code: 10 },
];

function KeyboardJourney() {
  const [sel, setSel] = useState(KEYS[0]);
  const [step, setStep] = useState(0);
  useEffect(() => {
    setStep(0);
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 1100);
    return () => window.clearInterval(id);
  }, [sel]);
  const cat = categoryOf(sel.code);
  const steps = [
    { title: "1 · Tekan tombol", body: `Jari menekan tombol ${sel.label} di keyboard.` },
    { title: "2 · Keyboard kirim kode", body: `Keyboard tidak mengirim gambar huruf — ia mengirim angka ${sel.code}.` },
    { title: "3 · Komputer baca tabel", body: `Sistem mencocokkan ${sel.code} = ${bin8(sel.code)} ke tabel ASCII.` },
    { title: "4 · Layar gambar glyph", body: sel.code === 10 ? "Kode 10 = LF: kursor pindah ke baris baru." : `Font menggambar bentuk '${sel.label}' di layar.` },
  ];
  return (
    <section className={card}>
      <SectionHead
        icon={<Keyboard size={17} />} color="#7DD3FC"
        title="Perjalanan satu ketikan: keyboard → layar"
        sub="Pilih tombol virtual di bawah. Perhatikan: yang berpindah dari keyboard ke komputer bukan hurufnya, melainkan angka kodenya — huruf baru digambar di langkah terakhir."
      />
      <div className="flex flex-wrap gap-2">
        {KEYS.map((k) => (
          <motion.button
            key={k.label}
            onClick={() => setSel(k)}
            animate={sel.label === k.label && step === 0 ? { y: [0, 3, 0] } : { y: 0 }}
            transition={{ duration: 0.5 }}
            aria-pressed={sel.label === k.label}
            className={`flex items-center gap-1.5 rounded-xl border px-4 py-3 text-[15px] font-bold ${mono} ${
              sel.label === k.label
                ? "border-[#18181B] bg-[#18181B] text-white shadow-[3px_3px_0_#7DD3FC]"
                : "border-[#18181B] bg-white shadow-[3px_3px_0_#18181B] hover:-translate-y-0.5"
            }`}
          >
            {k.label === "Enter" && <CornerDownLeft size={15} />}
            {k.label}
            <span className={`text-[10px] font-normal ${sel.label === k.label ? "text-zinc-300" : "text-zinc-500"}`}>{k.code}</span>
          </motion.button>
        ))}
      </div>

      <div className="relative mt-6 overflow-hidden rounded-full border border-[#D6D3CD] bg-white px-2 py-1.5" aria-hidden>
        <div className="flex items-center justify-between text-zinc-500">
          <Keyboard size={15} /><Monitor size={15} />
        </div>
        <motion.span
          key={sel.label}
          initial={{ left: "4%" }}
          animate={{ left: "92%" }}
          transition={{ duration: 3.3, repeat: Infinity, ease: "linear", repeatDelay: 0.9 }}
          className={`absolute top-1/2 -translate-y-1/2 rounded-full border border-[#18181B] px-2 py-0.5 text-[10px] font-bold ${mono}`}
          style={{ background: cat.color }}
        >
          {sel.code}
        </motion.span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            animate={{ scale: step === i ? 1.02 : 1, opacity: step === i ? 1 : 0.72 }}
            transition={{ duration: 0.3 }}
            className={`min-w-0 rounded-2xl border p-3.5 ${step === i ? "border-[#18181B] bg-white shadow-[3px_3px_0_#18181B]" : "border-[#D6D3CD] bg-white"}`}
          >
            <p className={`text-[11px] font-bold tracking-[0.1em] ${mono}`}>{s.title.toUpperCase()}</p>
            <div className="my-2.5 grid h-14 place-items-center">
              {i === 0 && (
                <span className={`grid h-12 min-w-12 place-items-center rounded-xl border border-[#18181B] px-2 text-[18px] font-bold ${mono} ${step === 0 ? "translate-y-0.5 bg-[#7DD3FC] shadow-none" : "bg-white shadow-[3px_3px_0_#18181B]"}`}>
                  {sel.label === "Enter" ? <CornerDownLeft size={20} /> : sel.label}
                </span>
              )}
              {i === 1 && <span className={`rounded-full border border-[#18181B] px-3 py-1 text-[14px] font-bold ${mono}`} style={{ background: cat.color }}>{sel.code} · {bin8(sel.code)}</span>}
              {i === 2 && (
                <span className={`flex items-center gap-1.5 text-[13px] font-bold ${mono}`}>
                  <Table2 size={16} /> {sel.code} <ArrowLeftRight size={13} /> {charLabel(sel.code)}
                </span>
              )}
              {i === 3 && (
                <motion.span
                  key={sel.label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: step === 3 ? 1 : 0.35, scale: 1 }}
                  className={`text-[40px] font-bold leading-none ${grotesk}`}
                >
                  {sel.code === 10 ? "⏎" : sel.label}
                </motion.span>
              )}
            </div>
            <p className="text-[12.5px] leading-relaxed text-zinc-700">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const ZONES: { name: string; range: string; color: string; test: (c: number) => boolean }[] = [
  { name: "Kontrol", range: "0–31 & 127", color: "#FCA5A5", test: (c) => c < 32 || c === 127 },
  { name: "Spasi & simbol", range: "32–47 · 58–64 · 91–96 · 123–126", color: "#DDD6FE", test: (c) => categoryOf(c).name === "Simbol" || c === 32 },
  { name: "Digit", range: "48–57", color: "#FDE68A", test: (c) => c >= 48 && c <= 57 },
  { name: "Huruf besar", range: "65–90", color: "#7DD3FC", test: (c) => c >= 65 && c <= 90 },
  { name: "Huruf kecil", range: "97–122", color: "#CBE5B5", test: (c) => c >= 97 && c <= 122 },
];

function SlotMap() {
  const [sel, setSel] = useState(65);
  const [zone, setZone] = useState<string | null>(null);
  const cat = categoryOf(sel);
  const activeZone = ZONES.find((z) => z.name === zone);
  return (
    <section className={card}>
      <SectionHead
        icon={<LayoutGrid size={17} />} color="#CBE5B5"
        title="Peta 128 slot ASCII"
        sub="ASCII hanya memakai 7 bit (0–127), jadi bit pertama (MSB, bernilai 128) selalu terkunci 0. Klik slot mana pun untuk membedahnya, atau klik zona untuk menyorot wilayahnya."
      />
      <div className="mb-3 flex flex-wrap gap-1.5">
        {ZONES.map((z) => (
          <button
            key={z.name}
            onClick={() => setZone(zone === z.name ? null : z.name)}
            aria-pressed={zone === z.name}
            className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${mono} ${
              zone === z.name ? "border-[#18181B] shadow-[2px_2px_0_#18181B]" : "border-[#D6D3CD] bg-white hover:border-[#18181B]"
            }`}
            style={zone === z.name ? { background: z.color } : undefined}
          >
            <span className="mr-1.5 inline-block h-2 w-2 rounded-[3px] border border-[#18181B] align-middle" style={{ background: z.color }} />
            {z.name} {z.range}
          </button>
        ))}
      </div>
      <div className="grid gap-[3px]" style={{ gridTemplateColumns: "repeat(16, minmax(0, 1fr))" }} role="listbox" aria-label="128 slot ASCII">
        {Array.from({ length: 128 }, (_, c) => {
          const cc = categoryOf(c);
          const dim = activeZone && !activeZone.test(c);
          return (
            <button
              key={c}
              role="option"
              aria-selected={sel === c}
              aria-label={`Kode ${c}, ${charLabel(c)}, ${cc.name}`}
              title={`${c} · ${charLabel(c)} · ${cc.name}`}
              onClick={() => setSel(c)}
              className={`grid aspect-square min-w-0 place-items-center rounded-[5px] border text-[10px] font-bold transition sm:text-[12px] ${mono} ${
                sel === c ? "z-10 scale-125 border-[#18181B] shadow-[2px_2px_0_#18181B]" : "border-[#18181B]/25 hover:border-[#18181B]"
              } ${dim ? "opacity-25" : ""}`}
              style={{ background: cc.color }}
            >
              {c >= 33 && c <= 126 ? String.fromCharCode(c) : c === 32 ? "␣" : "·"}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-[#18181B] bg-white p-4 shadow-[3px_3px_0_#18181B]">
        <span className={`grid h-16 min-w-16 place-items-center rounded-2xl border border-[#18181B] px-2 text-[26px] font-bold ${grotesk}`} style={{ background: cat.color }}>
          {charLabel(sel)}
        </span>
        <div className={`text-[13px] leading-relaxed ${mono}`}>
          <p>desimal <b>{sel}</b> · hex <b>0x{hex2(sel)}</b></p>
          <p className="text-zinc-600">{cat.name} · zona {cat.range}</p>
        </div>
        <div className="min-w-0">
          <BitBoxes code={sel} color={cat.color} lockedMsb size="sm" />
          <p className={`mt-1 flex items-center gap-1 text-[10px] text-zinc-500 ${mono}`}>
            <Lock size={10} /> MSB (128) terkunci 0 — ASCII maksimal 127
          </p>
        </div>
      </div>
    </section>
  );
}

function BitFlip() {
  const [lower, setLower] = useState(false);
  const code = lower ? 97 : 65;
  return (
    <section className={card}>
      <SectionHead
        icon={<CaseSensitive size={17} />} color="#FDE68A"
        title="Trik bit +32: huruf besar ⇄ kecil"
        sub="Huruf besar dan kecil hanya berbeda satu bit — bit bernilai 32. 'A' = 65 (01000001), menyalakan bit 32 menghasilkan 97 = 'a' (01100001). Itulah sebabnya selisihnya selalu tepat 32 untuk semua huruf."
      />
      <div className="flex flex-wrap items-center gap-4">
        <motion.span
          key={code}
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className={`grid h-20 w-20 place-items-center rounded-3xl border border-[#18181B] text-[44px] font-bold shadow-[4px_4px_0_#18181B] ${grotesk}`}
          style={{ background: lower ? "#CBE5B5" : "#7DD3FC" }}
        >
          {lower ? "a" : "A"}
        </motion.span>
        <div className="min-w-0">
          <p className={`text-[15px] font-bold ${mono}`}>
            {lower ? "97 − 32 = 65" : "65 + 32 = 97"}
            <span className="ml-2 font-normal text-zinc-600">{lower ? "matikan bit 32 → 'A'" : "nyalakan bit 32 → 'a'"}</span>
          </p>
          <div className="mt-2.5 overflow-x-auto pb-1">
            <BitBoxes code={code} color={lower ? "#CBE5B5" : "#7DD3FC"} highlight={32} />
          </div>
        </div>
      </div>
      <button
        onClick={() => setLower(!lower)}
        aria-pressed={lower}
        className={`mt-4 flex items-center gap-2 rounded-full border border-[#18181B] px-4 py-2.5 text-[13px] font-bold shadow-[3px_3px_0_#18181B] transition hover:-translate-y-0.5 ${mono} ${lower ? "bg-[#7DD3FC]" : "bg-[#CBE5B5]"}`}
      >
        <ArrowLeftRight size={15} /> Balik bit 32 → jadi &apos;{lower ? "A" : "a"}&apos; ({lower ? 65 : 97})
      </button>
      <div className={`mt-4 flex flex-wrap gap-1.5 text-[11.5px] ${mono}`}>
        {[["B", 66, "b", 98], ["M", 77, "m", 109], ["Z", 90, "z", 122]].map(([u, uc, l, lc]) => (
          <span key={u as string} className="rounded-full border border-[#D6D3CD] bg-white px-2.5 py-1">
            &apos;{u}&apos; {uc} ⇄ &apos;{l}&apos; {lc} · selisih 32
          </span>
        ))}
      </div>
    </section>
  );
}

function ZeroCompare() {
  const rows = [
    { title: "Karakter '0'", sub: "yang kamu ketik di keyboard / password", code: 48, color: "#FDE68A", note: "Kode ASCII digit nol. Di password, inilah yang tersimpan sebagai byte." },
    { title: "Angka 0", sub: "nilai numerik nol di memori", code: 0, color: "#E7E2D6", note: "Semua bit mati. Bukan karakter — tidak bisa 'diketik' sebagai teks." },
  ];
  return (
    <section className={card}>
      <SectionHead
        icon={<Equal size={17} />} color="#DDD6FE"
        title="Jebakan klasik: karakter '0' ≠ angka 0"
        sub="Keduanya terlihat sama di layar, tapi byte-nya beda total. Komputer membedakannya dari konteks: tipe data teks menafsirkan 00110000 sebagai glyph '0', tipe angka menafsirkan 00000000 sebagai nilai nol."
      />
      <div className="grid gap-2.5 sm:grid-cols-2">
        {rows.map((r) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4 }}
            className="min-w-0 rounded-2xl border border-[#18181B] bg-white p-4 shadow-[3px_3px_0_#18181B]"
          >
            <div className="flex items-center gap-3">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[#18181B] text-[30px] font-bold ${grotesk}`} style={{ background: r.color }}>0</span>
              <div className="min-w-0">
                <p className={`text-[16px] font-bold tracking-tight ${grotesk}`}>{r.title}</p>
                <p className="text-[12px] leading-snug text-zinc-600">{r.sub}</p>
              </div>
            </div>
            <p className={`mt-3 text-[13px] ${mono}`}>desimal <b>{r.code}</b> · hex <b>0x{hex2(r.code)}</b> · biner <b>{bin8(r.code)}</b></p>
            <div className="mt-2 overflow-x-auto pb-1">
              <BitBoxes code={r.code} color={r.color} size="sm" />
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-700">{r.note}</p>
          </motion.div>
        ))}
      </div>
      <p className={`mt-3.5 flex flex-wrap gap-1.5 text-[11.5px] ${mono}`}>
        <span className="rounded-full border border-[#D6D3CD] bg-white px-2.5 py-1">Pola digit: &apos;0&apos;=48 · &apos;1&apos;=49 · &apos;2&apos;=50 · … · &apos;9&apos;=57</span>
        <span className="rounded-full border border-[#18181B] bg-[#FDE68A] px-2.5 py-1 font-bold">nilai digit = kode − 48</span>
      </p>
    </section>
  );
}

export default function AsciiTool() {
  const [tab, setTab] = useState<"encode" | "decode">("encode");
  return (
    <div className="space-y-5">
      <section className={card}>
        <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-full border border-[#18181B] bg-white p-1.5 shadow-[3px_3px_0_#18181B]" role="tablist" aria-label="Mode ASCII generator">
          {([
            ["encode", "Encode · Teks → Kode", Binary],
            ["decode", "Decode · Kode → Teks", Type],
          ] as const).map(([id, label, Icon]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`relative flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-[13px] font-bold transition ${mono} ${tab === id ? "text-[#18181B]" : "text-zinc-500 hover:text-[#18181B]"}`}
            >
              {tab === id && (
                <motion.span layoutId="ascii-tab-pill" className="absolute inset-0 rounded-full border border-[#18181B] bg-[#7DD3FC]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
              )}
              <span className="relative flex items-center gap-1.5"><Icon size={15} /> {label}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {tab === "encode" ? <EncodePanel /> : <DecodePanel />}
          </motion.div>
        </AnimatePresence>
      </section>

      <KeyboardJourney />
      <SlotMap />
      <BitFlip />
      <ZeroCompare />
    </div>
  );
}
