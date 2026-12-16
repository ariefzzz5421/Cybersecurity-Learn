"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRightLeft, KeyRound, Lock, Pause, Play, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import type { Chapter } from "@/data/chapters";

const mono = "font-mono tabular-nums";
const hex = (buf: ArrayBuffer) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const b64url = (s: string) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function FlowCanvas({ chapter, step }: { chapter: Chapter; step: number }) {
  const s = chapter.steps[step];
  const nodes = [
    { x: 92, label: "INPUT", value: s.input, fill: "#7DD3FC" },
    { x: 300, label: "PROSES", value: s.process, fill: "#FDE68A" },
    { x: 508, label: "OUTPUT", value: s.output, fill: "#DDD6FE" },
  ];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#D6D3CD] bg-[#FAF9F5]">
      <div className="paper-grid absolute inset-0" aria-hidden />
      <svg viewBox="0 0 600 210" className="relative block w-full" role="img" aria-label={`Aliran ${s.input} menuju ${s.output}`}>
        <line x1="92" y1="96" x2="508" y2="96" stroke="#18181B" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.35" />
        {[0, 1, 2].map((i) => (
          <motion.circle key={`${step}-${i}`} r="5" cy="96" fill={i === 1 ? "#18181B" : chapter.accent} stroke="#18181B" strokeWidth="1.2"
            initial={{ cx: 92, opacity: 0 }}
            animate={{ cx: [92, 300, 508], opacity: [0, 1, 1, 0.15, 1, 0], scale: [1, 1, 1.45, 0.85, 1.2, 0.2] }}
            transition={{ duration: 2.2, delay: i * 0.45, repeat: Infinity, ease: "easeInOut" }} />
        ))}
        {nodes.map((n, i) => (
          <g key={n.label}>
            <polygon points={`${n.x - 52},118 ${n.x},134 ${n.x + 52},118 ${n.x + 52},128 ${n.x},144 ${n.x - 52},128`} fill="#E4DFD3" stroke="#D2CCC0" />
            <rect x={n.x - 52} y="66" width="104" height="52" rx="12" fill={n.fill} stroke="#18181B" strokeWidth={i === 1 ? 2 : 1.2} />
            <text x={n.x} y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-jetbrains),monospace" letterSpacing="1.5">{n.label}</text>
            <text x={n.x} y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-jetbrains),monospace">
              {n.value.length > 15 ? n.value.slice(0, 14) + "…" : n.value}
            </text>
          </g>
        ))}
        <text x="300" y="182" textAnchor="middle" fontSize="10" fill="#52525B" fontFamily="var(--font-jetbrains),monospace">
          langkah {step + 1} dari 5 · {s.title}
        </text>
      </svg>
    </div>
  );
}

function BitPlayground() {
  const [bits, setBits] = useState([0, 1, 0, 0, 0, 0, 0, 1]);
  const value = bits.reduce((a, b, i) => a + b * 2 ** (7 - i), 0);
  return (
    <div>
      <div className="grid grid-cols-8 gap-1.5">
        {bits.map((b, i) => (
          <button key={i} onClick={() => setBits(bits.map((x, j) => (j === i ? 1 - x : x)))}
            aria-label={`Bit nilai ${2 ** (7 - i)}, sekarang ${b}`}
            className={`rounded-xl border py-2.5 ${mono} transition ${b ? "border-[#18181B] bg-[#CBE5B5] font-bold" : "border-[#D6D3CD] bg-white text-zinc-400"}`}>
            <span className="block text-lg leading-none">{b}</span>
            <span className="mt-1 block text-[9px]">{2 ** (7 - i)}</span>
          </button>
        ))}
      </div>
      <p className={`mt-3 text-center text-sm ${mono}`}>
        {bits.join("")} = <b>{value}</b> desimal
        {value >= 32 && value < 127 ? <> = karakter <b className="rounded bg-[#DDD6FE] px-1.5 py-0.5">&apos;{String.fromCharCode(value)}&apos;</b></> : <span className="text-zinc-500"> (di luar huruf tercetak ASCII)</span>}
      </p>
    </div>
  );
}

function EncodingPlayground() {
  const [text, setText] = useState("Hi");
  const bytes = useMemo(() => [...new TextEncoder().encode(text.slice(0, 6))], [text]);
  const bits = bytes.map((b) => b.toString(2).padStart(8, "0")).join("");
  const groups6 = bits.match(/.{1,6}/g) ?? [];
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value.slice(0, 6))} aria-label="Teks pendek"
        className={`w-full rounded-xl border border-[#18181B] bg-white px-3.5 py-2.5 text-[15px] font-bold outline-none ${mono}`} placeholder="Ketik maks 6 karakter" />
      <div className="mt-3 space-y-2 text-[12px]">
        <p className={`${mono} break-all`}><b>Biner 8-bit:</b> {bytes.map((b) => b.toString(2).padStart(8, "0")).join(" ") || "—"}</p>
        <p className={`${mono} break-all`}><b>Hex 4-bit:</b> {bytes.map((b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ") || "—"}</p>
        <p className={`${mono} break-all`}><b>Kelompok 6-bit:</b> {groups6.map((g) => g.padEnd(6, "0")).join(" ") || "—"}</p>
        <p className={`${mono} break-all`}><b>Base64:</b> <span className="rounded bg-[#CBE5B5] px-1.5 py-0.5 font-bold">{text ? btoa(String.fromCharCode(...bytes)) : "—"}</span></p>
      </div>
    </div>
  );
}

function XorPlayground() {
  const [data, setData] = useState([0, 1, 0, 0, 0, 0, 0, 1]);
  const [key, setKey] = useState([1, 0, 1, 0, 1, 0, 1, 0]);
  const cipher = data.map((b, i) => b ^ key[i]);
  const row = (label: string, arr: number[], set?: (v: number[]) => void, bg = "bg-white") => (
    <div className="flex items-center gap-2">
      <span className={`w-14 shrink-0 text-[11px] font-bold ${mono}`}>{label}</span>
      <div className="grid flex-1 grid-cols-8 gap-1">
        {arr.map((b, i) => (
          <button key={i} disabled={!set} onClick={() => set?.(arr.map((x, j) => (j === i ? 1 - x : x)))}
            className={`rounded-lg border py-1.5 text-sm ${mono} ${b ? "border-[#18181B] font-bold " + bg : "border-[#D6D3CD] bg-white text-zinc-400"}`}>{b}</button>
        ))}
      </div>
    </div>
  );
  return (
    <div className="space-y-2">
      {row("DATA", data, setData, "bg-[#7DD3FC]")}
      {row("KUNCI", key, setKey, "bg-[#FDE68A]")}
      {row("HASIL", cipher, undefined, "bg-[#DDD6FE]")}
      <p className={`pt-1 text-center text-[12px] ${mono}`}>
        Hasil XOR kunci lagi = {cipher.map((b, i) => b ^ key[i]).join("")} (data asli kembali)
      </p>
    </div>
  );
}

function ShaPlayground() {
  const [text, setText] = useState("halo");
  const [hashes, setHashes] = useState<{ a: string; b: string; pct: number } | null>(null);
  useEffect(() => {
    let live = true;
    (async () => {
      const enc = new TextEncoder();
      const [ha, hb] = await Promise.all([
        crypto.subtle.digest("SHA-256", enc.encode(text)),
        crypto.subtle.digest("SHA-256", enc.encode(text === "halo" ? "Halo" : text + "!")),
      ]);
      const A = new Uint8Array(ha), B = new Uint8Array(hb);
      let diff = 0;
      A.forEach((v, i) => { let x = v ^ B[i]; while (x) { diff += x & 1; x >>= 1; } });
      if (live) setHashes({ a: hex(ha), b: hex(hb), pct: Math.round((diff / 256) * 100) });
    })();
    return () => { live = false; };
  }, [text]);
  return (
    <div>
      <div className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value.slice(0, 24))} aria-label="Teks untuk di-hash"
          className={`min-w-0 flex-1 rounded-xl border border-[#18181B] bg-white px-3.5 py-2.5 font-bold outline-none ${mono}`} />
        <button onClick={() => setText(text === "halo" ? "Halo" : "halo")}
          className="flex shrink-0 items-center gap-1.5 rounded-xl border border-[#18181B] bg-[#FDE68A] px-3 text-[12px] font-bold">
          <ArrowRightLeft size={14} /> halo / Halo
        </button>
      </div>
      <p className={`mt-3 break-all text-[11px] leading-relaxed ${mono}`}><b>SHA-256(&quot;{text}&quot;):</b><br />{hashes?.a ?? "menghitung…"}</p>
      <p className={`mt-2 break-all text-[11px] leading-relaxed ${mono}`}><b>Pembanding:</b><br />{hashes?.b ?? "…"}</p>
      {hashes && <p className="mt-2 inline-block rounded-full border border-[#18181B] bg-[#FCA5A5] px-2.5 py-1 text-[11px] font-bold">Avalanche: {hashes.pct}% bit berubah</p>}
    </div>
  );
}

function AesPlayground() {
  const [msg, setMsg] = useState("Halo, ini rahasia");
  const [out, setOut] = useState<{ cipher: string; nonce: string; ok: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const run = useCallback(async () => {
    setBusy(true);
    try {
      const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      const nonce = crypto.getRandomValues(new Uint8Array(12));
      const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, new TextEncoder().encode(msg));
      const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce }, key, cipher);
      setOut({ cipher: hex(cipher), nonce: hex(nonce.buffer), ok: new TextDecoder().decode(plain) });
    } finally { setBusy(false); }
  }, [msg]);
  return (
    <div>
      <div className="flex gap-2">
        <input value={msg} onChange={(e) => setMsg(e.target.value.slice(0, 48))} aria-label="Pesan rahasia"
          className="min-w-0 flex-1 rounded-xl border border-[#18181B] bg-white px-3.5 py-2.5 font-bold outline-none" />
        <button onClick={run} disabled={busy} className="flex shrink-0 items-center gap-1.5 rounded-xl border border-[#18181B] bg-[#CBE5B5] px-3.5 text-[13px] font-bold disabled:opacity-50">
          <Lock size={15} /> Enkripsi
        </button>
      </div>
      {out ? (
        <div className={`mt-3 space-y-1.5 break-all text-[11px] leading-relaxed ${mono}`}>
          <p><b>Nonce:</b> {out.nonce}</p>
          <p><b>Ciphertext + auth tag:</b> {out.cipher}</p>
          <p className="flex items-center gap-1.5 font-sans text-[12px] font-bold"><ShieldCheck size={14} /> Dekripsi terverifikasi: &quot;{out.ok}&quot;</p>
        </div>
      ) : <p className="mt-3 text-[12px] text-zinc-600">Kunci AES-256 demo dibuat di browsermu saat tombol ditekan, tidak dikirim ke mana pun.</p>}
    </div>
  );
}

function JwtPlayground() {
  const [role, setRole] = useState("user");
  const [sig, setSig] = useState("");
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = b64url(JSON.stringify({ sub: "akk", role }));
  useEffect(() => {
    let live = true;
    (async () => {
      const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("demo-secret-bukan-produksi"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      const original = b64url(JSON.stringify({ sub: "akk", role: "user" }));
      const s = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${header}.${original}`));
      if (live) setSig(btoa(String.fromCharCode(...new Uint8Array(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "").slice(0, 24));
    })();
    return () => { live = false; };
  }, [header]);
  const valid = role === "user";
  return (
    <div>
      <p className={`break-all rounded-xl border border-[#D6D3CD] bg-white p-3 text-[11px] leading-relaxed ${mono}`}>
        <span className="bg-[#7DD3FC] px-1">{header}</span>.<span className="bg-[#FDE68A] px-1">{payload}</span>.<span className="bg-[#DDD6FE] px-1">{sig || "…"}</span>
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className={`text-[12px] font-bold ${mono}`}>role:</span>
        {["user", "admin"].map((r) => (
          <button key={r} onClick={() => setRole(r)}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-bold ${mono} ${role === r ? "border-[#18181B] bg-[#FDE68A]" : "border-[#D6D3CD] bg-white"}`}>{r}</button>
        ))}
        <span className={`ml-auto flex items-center gap-1.5 rounded-full border border-[#18181B] px-2.5 py-1 text-[11px] font-bold ${valid ? "bg-[#CBE5B5]" : "bg-[#FCA5A5]"}`}>
          {valid ? <ShieldCheck size={13} /> : <ShieldAlert size={13} />}
          {valid ? "Signature valid" : "Signature invalid — ditolak"}
        </span>
      </div>
      <p className="mt-2 text-[11px] text-zinc-600">Signature demo HMAC-SHA256 dengan secret contoh di browser; server asli memakai secret yang tidak pernah dibagikan.</p>
    </div>
  );
}

const playgrounds: Record<number, () => React.ReactNode> = {
  1: BitPlayground, 2: EncodingPlayground, 3: XorPlayground,
  4: ShaPlayground, 5: AesPlayground, 6: JwtPlayground,
};

export default function Stage({ chapter }: { chapter: Chapter }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => setStep((s) => (s + 1) % 5), 2600);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [playing]);
  const s = chapter.steps[step];
  const Playground = playgrounds[chapter.num];
  return (
    <section aria-label="Panggung visual interaktif" className="rounded-3xl border border-[#18181B] bg-[#FAF9F5] p-3 shadow-[4px_4px_0_#18181B] sm:p-4">
      <div className="mb-3 grid grid-cols-3 gap-2">
        {[["INPUT", s.input, "#7DD3FC"], ["PROSES / KUNCI", s.process, "#FDE68A"], ["OUTPUT", s.output, "#DDD6FE"]].map(([label, value, bg]) => (
          <div key={label} className="min-w-0 rounded-xl border border-[#D6D3CD] px-2.5 py-2" style={{ background: bg }}>
            <p className={`truncate text-[9px] tracking-[0.14em] ${mono}`}>{label}</p>
            <AnimatePresence mode="wait">
              <motion.p key={value} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}
                className={`truncate text-[12px] font-bold ${mono}`}>{value}</motion.p>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <FlowCanvas chapter={chapter} step={step} />
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="px-1 pt-3">
          <h3 className="font-[family-name:var(--font-grotesk)] text-[16px] font-bold tracking-tight">{s.title}</h3>
          <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-700">{s.body}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 flex items-center gap-2 px-1">
        <div className="flex gap-1.5" role="tablist" aria-label="Langkah">
          {chapter.steps.map((_, i) => (
            <button key={i} onClick={() => { setStep(i); setPlaying(false); }} aria-label={`Langkah ${i + 1}`}
              className={`h-8 w-8 rounded-lg border text-[12px] font-bold ${mono} ${i === step ? "border-[#18181B] bg-[#18181B] text-white" : "border-[#D6D3CD] bg-white"}`}>{i + 1}</button>
          ))}
        </div>
        <div className="ml-auto flex gap-1.5">
          <button onClick={() => { setStep(0); setPlaying(false); }} className="grid h-9 w-9 place-items-center rounded-lg border border-[#D6D3CD] bg-white" aria-label="Reset"><RotateCcw size={16} /></button>
          <button onClick={() => setPlaying((p) => !p)} className="flex h-9 items-center gap-1.5 rounded-lg border border-[#18181B] bg-[#CBE5B5] px-3 text-[12px] font-bold" aria-label={playing ? "Jeda" : "Putar"}>
            {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-dashed border-[#18181B]/40 bg-white/60 p-3.5">
        <p className={`mb-2.5 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] ${mono}`}>
          <KeyRound size={13} /> LIVE PLAYGROUND — COBA SENDIRI
        </p>
        <Playground />
      </div>
    </section>
  );
}
