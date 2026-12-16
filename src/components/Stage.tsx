"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { KeyRound, Lock, ShieldAlert, ShieldCheck, TriangleAlert, Undo2 } from "lucide-react";
import type { Chapter } from "@/data/chapters";
import ExplorableStageViewport from "@/components/ExplorableStageViewport";

const mono = "font-mono tabular-nums";
const hexOf = (buf: ArrayBuffer | Uint8Array) =>
  [...(buf instanceof Uint8Array ? buf : new Uint8Array(buf))].map((b) => b.toString(16).padStart(2, "0")).join("");
const b64urlBytes = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlText = (s: string) => b64urlBytes(new TextEncoder().encode(s));
const GROUP_COLORS = ["#7DD3FC", "#CBE5B5", "#FDE68A", "#DDD6FE", "#FCA5A5", "#FDBA74"];

/* Bab 1 — 8 sakelar bit, bobot 128..1, desimal + ASCII */
function BitPlayground() {
  const [bits, setBits] = useState([0, 1, 0, 0, 0, 0, 0, 1]);
  const weights = bits.map((_, i) => 2 ** (7 - i));
  const value = bits.reduce((a, b, i) => a + b * weights[i], 0);
  const active = weights.filter((_, i) => bits[i] === 1);
  return (
    <div>
      <div className="grid grid-cols-8 gap-1.5">
        {bits.map((b, i) => (
          <button key={i} onClick={() => setBits(bits.map((x, j) => (j === i ? 1 - x : x)))}
            aria-label={`Sakelar bit bobot ${weights[i]}, sekarang ${b}`} aria-pressed={b === 1}
            className={`rounded-xl border py-2.5 ${mono} transition ${b ? "border-[#18181B] bg-[#CBE5B5] font-bold" : "border-[#D6D3CD] bg-white text-zinc-400"}`}>
            <span className="block text-lg leading-none">{b}</span>
            <span className="mt-1 block text-[9px]">{weights[i]}</span>
          </button>
        ))}
      </div>
      <p className={`mt-3 text-center text-sm ${mono}`}>
        {bits.join("")} = {active.length ? active.join(" + ") : "0"} = <b>{value}</b> desimal
        {value >= 32 && value < 127 ? (
          <> = karakter ASCII <b className="rounded bg-[#DDD6FE] px-1.5 py-0.5">&apos;{String.fromCharCode(value)}&apos;</b></>
        ) : (
          <span className="text-zinc-500"> (di luar huruf tercetak ASCII 32–126)</span>
        )}
      </p>
    </div>
  );
}

/* Bab 2 — teks → kelompok warna 8-bit / hex 4-bit / Base64 6-bit */
function EncodingPlayground() {
  const [text, setText] = useState("Hi");
  const bytes = useMemo(() => [...new TextEncoder().encode(text.slice(0, 6))], [text]);
  const bits = bytes.map((b) => b.toString(2).padStart(8, "0")).join("");
  const groups4 = bits.match(/.{1,4}/g) ?? [];
  const groups6 = bits.match(/.{1,6}/g) ?? [];
  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const chip = (label: string, key: string, color: string, sub?: string) => (
    <span key={key} className="inline-flex flex-col items-center rounded-lg border border-[#18181B]/30 px-1.5 py-1" style={{ background: color }}>
      <span className="text-[11px] font-bold leading-none">{label}</span>
      {sub && <span className="mt-0.5 text-[9px] leading-none text-zinc-700">{sub}</span>}
    </span>
  );
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value.slice(0, 6))} aria-label="Teks pendek untuk di-encode"
        className={`w-full rounded-xl border border-[#18181B] bg-white px-3.5 py-2.5 text-[15px] font-bold outline-none ${mono}`}
        placeholder="Ketik maks 6 karakter" />
      <div className={`mt-3 space-y-2.5 text-[12px] ${mono}`}>
        <div>
          <p className="mb-1 font-bold">Biner — kelompok 8-bit per byte</p>
          <div className="flex flex-wrap gap-1">
            {bytes.length ? bytes.map((b, i) => chip(b.toString(2).padStart(8, "0"), `b${i}`, GROUP_COLORS[i % 6], `'${String.fromCharCode(b)}' = ${b}`)) : "—"}
          </div>
        </div>
        <div>
          <p className="mb-1 font-bold">Hex — kelompok 4-bit per simbol</p>
          <div className="flex flex-wrap gap-1">
            {groups4.length ? groups4.map((g, i) => chip(g, `h${i}`, GROUP_COLORS[Math.floor(i / 2) % 6], parseInt(g, 2).toString(16).toUpperCase())) : "—"}
          </div>
        </div>
        <div>
          <p className="mb-1 font-bold">Base64 — kelompok 6-bit per simbol</p>
          <div className="flex flex-wrap gap-1">
            {groups6.length ? groups6.map((g, i) => { const p = g.padEnd(6, "0"); return chip(p, `s${i}`, GROUP_COLORS[i % 6], B64[parseInt(p, 2)]); }) : "—"}
          </div>
        </div>
        <p><b>Hasil Base64:</b> <span className="rounded bg-[#CBE5B5] px-1.5 py-0.5 font-bold">{text ? btoa(String.fromCharCode(...bytes)) : "—"}</span>
          <span className="text-zinc-600"> — encoding, bukan enkripsi: siapa pun bisa men-decode-nya.</span></p>
      </div>
    </div>
  );
}

/* Bab 3 — XOR vertikal per kolom: kembar → 0, beda → 1, XOR ulang membuktikan kembali */
function XorPlayground() {
  const [data, setData] = useState([0, 1, 0, 0, 0, 0, 0, 1]);
  const [key, setKey] = useState([1, 0, 1, 0, 1, 0, 1, 0]);
  const [proven, setProven] = useState(false);
  const cipher = data.map((b, i) => b ^ key[i]);
  const back = cipher.map((b, i) => b ^ key[i]);
  const flip = (arr: number[], set: (v: number[]) => void, i: number) => { set(arr.map((x, j) => (j === i ? 1 - x : x))); setProven(false); };
  const bitBtn = (b: number, bg: string, onClick?: () => void, label?: string) => (
    <button disabled={!onClick} onClick={onClick} aria-label={label}
      className={`w-full rounded-lg border py-1.5 text-sm ${mono} ${b ? `border-[#18181B] font-bold ${bg}` : "border-[#D6D3CD] bg-white text-zinc-400"}`}>{b}</button>
  );
  return (
    <div>
      <div className="flex gap-2">
        <div className={`flex w-14 shrink-0 flex-col justify-around py-0.5 text-[10px] font-bold ${mono}`}>
          <span>DATA</span><span>KUNCI</span><span className="text-zinc-500">aturan</span><span>HASIL</span>
        </div>
        <div className="grid flex-1 grid-cols-8 gap-1">
          {data.map((b, i) => (
            <div key={i} className="flex flex-col gap-1">
              {bitBtn(b, "bg-[#7DD3FC]", () => flip(data, setData, i), `Bit data kolom ${i + 1}`)}
              {bitBtn(key[i], "bg-[#FDE68A]", () => flip(key, setKey, i), `Bit kunci kolom ${i + 1}`)}
              <span className={`text-center text-[9px] font-bold ${mono} ${b === key[i] ? "text-zinc-500" : "text-[#B45309]"}`}>
                {b === key[i] ? "kembar→0" : "beda→1"}
              </span>
              {bitBtn(cipher[i], "bg-[#DDD6FE]")}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setProven(true)}
          className="flex items-center gap-1.5 rounded-xl border border-[#18181B] bg-[#CBE5B5] px-3.5 py-2 text-[12.5px] font-bold">
          <Undo2 size={14} /> XOR Ulang dengan Kunci Sama
        </button>
        {proven && (
          <p className={`flex items-center gap-1.5 text-[12px] font-bold ${mono}`} role="status">
            <ShieldCheck size={15} className="text-green-700" />
            {cipher.join("")} XOR {key.join("")} = {back.join("")} — data asli kembali utuh.
          </p>
        )}
      </div>
    </div>
  );
}

/* Bab 4 — Split Diff A vs B: dua teks, dua hash asli, bit berubah dihitung */
function ShaPlayground() {
  const [a, setA] = useState("halo");
  const [b, setB] = useState("Halo");
  const [hashes, setHashes] = useState<{ ha: string; hb: string; diffBits: number } | null>(null);
  useEffect(() => {
    let live = true;
    (async () => {
      const enc = new TextEncoder();
      const [da, db] = await Promise.all([crypto.subtle.digest("SHA-256", enc.encode(a)), crypto.subtle.digest("SHA-256", enc.encode(b))]);
      const A = new Uint8Array(da); const B = new Uint8Array(db);
      let diff = 0;
      A.forEach((v, i) => { let x = v ^ B[i]; while (x) { diff += x & 1; x >>= 1; } });
      if (live) setHashes({ ha: hexOf(da), hb: hexOf(db), diffBits: diff });
    })();
    return () => { live = false; };
  }, [a, b]);
  const pct = hashes ? Math.round((hashes.diffBits / 256) * 100) : 0;
  const hashLine = (hash: string, other: string) => (
    <span className="break-all">
      {[...hash].map((ch, i) => (
        <span key={i} className={other[i] !== ch ? "rounded-[3px] bg-[#FCA5A5] px-px font-bold" : ""}>{ch}</span>
      ))}
    </span>
  );
  const field = (label: string, value: string, set: (v: string) => void, bg: string) => (
    <label className="min-w-0 flex-1">
      <span className={`mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold tracking-widest ${mono}`} style={{ background: bg }}>TEKS {label}</span>
      <input value={value} onChange={(e) => set(e.target.value.slice(0, 24))} aria-label={`Teks ${label} untuk di-hash`}
        className={`w-full rounded-xl border border-[#18181B] bg-white px-3 py-2.5 font-bold outline-none ${mono}`} />
    </label>
  );
  return (
    <div>
      <div className="flex gap-2.5">{field("A", a, setA, "#7DD3FC")}{field("B", b, setB, "#FDE68A")}</div>
      <div className={`mt-3 space-y-2 text-[11px] leading-relaxed ${mono}`}>
        <p><b>SHA-256(A):</b><br />{hashes ? hashLine(hashes.ha, hashes.hb) : "menghitung…"}</p>
        <p><b>SHA-256(B):</b><br />{hashes ? hashLine(hashes.hb, hashes.ha) : "…"}</p>
      </div>
      {hashes && (
        <div className="mt-3">
          <div className="h-2.5 overflow-hidden rounded-full border border-[#18181B] bg-white" aria-hidden>
            <div className="h-full bg-[#FCA5A5] transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-[12px] font-bold" role="status">
            Avalanche: {hashes.diffBits} dari 256 bit berubah ({pct}%)
            {a === b ? " — teks sama, hash identik." : " — karakter merah = posisi hex yang berbeda."}
          </p>
        </div>
      )}
    </div>
  );
}

/* Bab 5 — AES-GCM asli: IV segar tiap klik + simulasi tamper ditolak auth tag */
function AesPlayground() {
  const [msg, setMsg] = useState("Halo, ini rahasia");
  const keyRef = useRef<CryptoKey | null>(null);
  const [sealed, setSealed] = useState<{ iv: Uint8Array<ArrayBuffer>; cipher: Uint8Array<ArrayBuffer>; plain: string } | null>(null);
  const [tamperHex, setTamperHex] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const encrypt = useCallback(async () => {
    setBusy(true);
    try {
      if (!keyRef.current) {
        keyRef.current = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      }
      const iv = crypto.getRandomValues(new Uint8Array(12)); // IV/nonce segar setiap klik
      const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, keyRef.current, new TextEncoder().encode(msg)));
      const plain = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, keyRef.current, cipher));
      setSealed({ iv, cipher, plain });
      setTamperHex(null);
    } finally { setBusy(false); }
  }, [msg]);

  const simulateTamper = useCallback(async () => {
    if (!sealed || !keyRef.current) return;
    const forged = new Uint8Array(sealed.cipher);
    forged[0] ^= 1; // ubah 1 bit → huruf hex pertama ciphertext berubah
    try {
      await crypto.subtle.decrypt({ name: "AES-GCM", iv: sealed.iv }, keyRef.current, forged);
    } catch {
      /* diharapkan: auth tag menolak */
    }
    setTamperHex(hexOf(forged));
  }, [sealed]);

  return (
    <div>
      <div className="flex gap-2">
        <input value={msg} onChange={(e) => setMsg(e.target.value.slice(0, 48))} aria-label="Pesan rahasia"
          className="min-w-0 flex-1 rounded-xl border border-[#18181B] bg-white px-3.5 py-2.5 font-bold outline-none" />
        <button onClick={encrypt} disabled={busy}
          className="flex shrink-0 items-center gap-1.5 rounded-xl border border-[#18181B] bg-[#CBE5B5] px-3.5 text-[13px] font-bold disabled:opacity-50">
          <Lock size={15} /> Enkripsi
        </button>
      </div>
      {sealed ? (
        <div className={`mt-3 space-y-1.5 break-all text-[11px] leading-relaxed ${mono}`}>
          <p><b>IV / nonce (segar tiap klik):</b> {hexOf(sealed.iv)}</p>
          <p><b>Ciphertext + auth tag:</b> {hexOf(sealed.cipher)}</p>
          <p className="flex items-center gap-1.5 font-sans text-[12px] font-bold text-green-800">
            <ShieldCheck size={14} /> Dekripsi terverifikasi: &quot;{sealed.plain}&quot;
          </p>
          <button onClick={simulateTamper}
            className="mt-1 flex items-center gap-1.5 rounded-xl border border-[#18181B] bg-[#FDE68A] px-3.5 py-2 font-sans text-[12.5px] font-bold">
            <TriangleAlert size={14} /> Simulasi Tamper — ubah 1 huruf ciphertext
          </button>
          {tamperHex && (
            <div className="rounded-xl border border-red-700 bg-red-50 p-3" role="alert">
              <p><b>Ciphertext dipalsukan:</b> <span className="rounded bg-[#FCA5A5] px-0.5 font-bold">{tamperHex[0]}</span>{tamperHex.slice(1)}</p>
              <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[12.5px] font-bold text-red-800">
                <ShieldAlert size={15} /> DITOLAK — Auth Tag tidak cocok. Dekripsi AES-GCM menolak membuka pesan yang diubah.
              </p>
            </div>
          )}
        </div>
      ) : (
        <p className="mt-3 text-[12px] text-zinc-600">
          Kunci AES-256 demo dibuat di browsermu saat tombol ditekan dan tidak pernah meninggalkan perangkat. Setiap klik Enkripsi memakai IV/nonce acak baru.
        </p>
      )}
    </div>
  );
}

/* Bab 6 — JWT inspector: edit role payload → INVALID SIGNATURE (demo HMAC, jujur dilabeli) */
function JwtPlayground() {
  const [role, setRole] = useState("user");
  const [issuedSig, setIssuedSig] = useState("");
  const [currentSig, setCurrentSig] = useState("");
  const header = b64urlText(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payloadObj = { sub: "akk", role: role || "user" };
  const payload = b64urlText(JSON.stringify(payloadObj));

  const sign = useCallback(async (data: string) => {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("demo-secret-bukan-produksi"),
      { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    return b64urlBytes(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data))));
  }, []);

  useEffect(() => {
    let live = true;
    sign(`${header}.${b64urlText(JSON.stringify({ sub: "akk", role: "user" }))}`).then((s) => live && setIssuedSig(s));
    return () => { live = false; };
  }, [header, sign]);

  useEffect(() => {
    let live = true;
    sign(`${header}.${payload}`).then((s) => live && setCurrentSig(s));
    return () => { live = false; };
  }, [header, payload, sign]);

  const valid = issuedSig !== "" && currentSig === issuedSig;
  return (
    <div>
      <p className={`break-all rounded-xl border border-[#D6D3CD] bg-white p-3 text-[11px] leading-relaxed ${mono}`}>
        <span className="bg-[#7DD3FC] px-1">{header}</span>.<span className="bg-[#FDE68A] px-1">{payload}</span>.<span className="bg-[#DDD6FE] px-1">{issuedSig || "…"}</span>
      </p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className={`min-w-0 rounded-xl border border-[#D6D3CD] bg-white p-3 text-[11.5px] ${mono}`}>
          <p className="mb-1 text-[10px] font-bold tracking-widest text-zinc-500">PAYLOAD TERDECODE — BISA DIBACA SIAPA PUN</p>
          <pre className="whitespace-pre-wrap break-all">{JSON.stringify(payloadObj, null, 2)}</pre>
        </div>
        <div className="min-w-0">
          <label className={`mb-1 block text-[10px] font-bold tracking-widest text-zinc-500 ${mono}`} htmlFor="jwt-role">EDIT ROLE DI PAYLOAD</label>
          <div className="flex gap-1.5">
            <input id="jwt-role" value={role} onChange={(e) => setRole(e.target.value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 16))}
              className={`min-w-0 flex-1 rounded-xl border border-[#18181B] bg-white px-3 py-2 font-bold outline-none ${mono}`} />
            {["user", "admin"].map((r) => (
              <button key={r} onClick={() => setRole(r)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-bold ${mono} ${role === r ? "border-[#18181B] bg-[#FDE68A]" : "border-[#D6D3CD] bg-white"}`}>{r}</button>
            ))}
          </div>
          <p role="status" className={`mt-2.5 flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[12.5px] font-bold ${
            valid ? "border-green-700 bg-[#CBE5B5] text-green-900" : "border-red-700 bg-red-100 text-red-800"}`}>
            {valid ? <ShieldCheck size={15} /> : <ShieldAlert size={15} />}
            {valid ? "SIGNATURE VALID — token diterima server" : "INVALID SIGNATURE — token ditolak server"}
          </p>
        </div>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">
        Demo jujur: signature dihitung dengan HMAC-SHA256 dan secret contoh di browsermu, meniru cara server memverifikasi.
        Server asli memakai secret yang tidak pernah dibagikan ke browser — jadi kamu tidak bisa membuat signature baru yang cocok untuk role &quot;admin&quot;.
      </p>
    </div>
  );
}

const playgrounds: Record<number, () => React.ReactNode> = {
  1: BitPlayground, 2: EncodingPlayground, 3: XorPlayground,
  4: ShaPlayground, 5: AesPlayground, 6: JwtPlayground,
};

export default function Stage({ chapter }: { chapter: Chapter }) {
  const Playground = playgrounds[chapter.num];
  return (
    <ExplorableStageViewport steps={chapter.steps} accent={chapter.accent} ariaLabel="Panggung visual interaktif">
      <div className="mt-4 rounded-2xl border border-dashed border-[#18181B]/40 bg-white/60 p-3.5">
        <p className={`mb-2.5 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] ${mono}`}>
          <KeyRound size={13} /> LIVE PLAYGROUND — COBA SENDIRI
        </p>
        <Playground />
      </div>
    </ExplorableStageViewport>
  );
}
