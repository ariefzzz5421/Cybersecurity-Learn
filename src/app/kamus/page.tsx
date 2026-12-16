"use client";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, Dices, KeyRound, Lock, RefreshCw, Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { termCategories, terms, type Term } from "@/data/extra";

const mono = "font-mono tabular-nums";
const hexOf = (buf: ArrayBuffer | Uint8Array) =>
  [...(buf instanceof Uint8Array ? buf : new Uint8Array(buf))].map((b) => b.toString(16).padStart(2, "0")).join("");

function BitWidget() {
  const [on, setOn] = useState(true);
  return (
    <button onClick={() => setOn(!on)} aria-pressed={on}
      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[12px] font-bold ${mono} ${on ? "border-[#18181B] bg-[#CBE5B5]" : "border-[#D6D3CD] bg-white text-zinc-500"}`}>
      sakelar: {on ? "1 (menyala)" : "0 (mati)"}
    </button>
  );
}

function ByteWidget() {
  const [bits, setBits] = useState([0, 1, 0, 0, 0, 0, 0, 1]);
  const value = bits.reduce((a, b, i) => a + b * 2 ** (7 - i), 0);
  return (
    <div className="flex flex-wrap items-center gap-1">
      {bits.map((b, i) => (
        <button key={i} onClick={() => setBits(bits.map((x, j) => (j === i ? 1 - x : x)))} aria-label={`Bit ${i + 1}`}
          className={`h-8 w-7 rounded-lg border text-[13px] ${mono} ${b ? "border-[#18181B] bg-[#7DD3FC] font-bold" : "border-[#D6D3CD] bg-white text-zinc-400"}`}>{b}</button>
      ))}
      <span className={`ml-1 text-[12px] font-bold ${mono}`}>= {value}{value >= 32 && value < 127 ? ` '${String.fromCharCode(value)}'` : ""}</span>
    </div>
  );
}

function HexWidget() {
  const [n, setN] = useState(72);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input type="range" min={0} max={255} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Nilai byte 0 sampai 255" className="w-36 accent-[#18181B]" />
      <span className={`text-[12px] ${mono}`}>{n} = biner {n.toString(2).padStart(8, "0")} = hex <b className="rounded bg-[#FDE68A] px-1.5 py-0.5">{n.toString(16).toUpperCase().padStart(2, "0")}</b></span>
    </div>
  );
}

function Base64Widget() {
  const [text, setText] = useState("halo");
  const encoded = text ? btoa(String.fromCharCode(...new TextEncoder().encode(text.slice(0, 12)))) : "—";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input value={text} onChange={(e) => setText(e.target.value.slice(0, 12))} aria-label="Teks untuk Base64"
        className={`w-32 rounded-lg border border-[#18181B] bg-white px-2.5 py-1.5 text-[13px] font-bold outline-none ${mono}`} />
      <span className={`break-all text-[12px] ${mono}`}>→ <b className="rounded bg-[#CBE5B5] px-1.5 py-0.5">{encoded}</b></span>
    </div>
  );
}

function XorWidget() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const btn = (v: number, set: (n: number) => void, label: string) => (
    <button onClick={() => set(1 - v)} aria-label={label}
      className={`h-9 w-9 rounded-lg border text-[15px] ${mono} ${v ? "border-[#18181B] bg-[#FDE68A] font-bold" : "border-[#D6D3CD] bg-white text-zinc-400"}`}>{v}</button>
  );
  return (
    <div className={`flex items-center gap-2 text-[13px] ${mono}`}>
      {btn(a, setA, "Bit pertama")} XOR {btn(b, setB, "Bit kedua")} =
      <span className={`grid h-9 w-9 place-items-center rounded-lg border border-[#18181B] font-bold ${a ^ b ? "bg-[#DDD6FE]" : "bg-white text-zinc-400"}`}>{a ^ b}</span>
      <span className="text-[11px] text-zinc-600">{a === b ? "kembar → 0" : "beda → 1"}</span>
    </div>
  );
}

function ShaWidget() {
  const [text, setText] = useState("halo");
  const [hash, setHash] = useState("");
  useEffect(() => {
    let live = true;
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then((d) => live && setHash(hexOf(d)));
    return () => { live = false; };
  }, [text]);
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value.slice(0, 24))} aria-label="Teks untuk SHA-256"
        className={`w-40 rounded-lg border border-[#18181B] bg-white px-2.5 py-1.5 text-[13px] font-bold outline-none ${mono}`} />
      <p className={`mt-1.5 break-all text-[10.5px] leading-relaxed ${mono}`}>{hash || "menghitung…"}</p>
    </div>
  );
}

/* Salt: kata sandi sama, hash berbeda tiap kali karena salt acak baru.
   Demo memakai SHA-256 asli agar bedanya terlihat; penyimpanan kata sandi
   sungguhan memakai Argon2id lambat + salt — dilabeli jujur, tidak dipalsukan. */
function SaltWidget() {
  const [password, setPassword] = useState("rahasia123");
  const [useSalt, setUseSalt] = useState(true);
  const [rows, setRows] = useState<{ salt: string; hash: string }[]>([]);

  const hashOnce = async () => {
    const salt = useSalt ? hexOf(crypto.getRandomValues(new Uint8Array(8))) : "";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + password));
    setRows((r) => [{ salt: salt || "(tanpa salt)", hash: hexOf(digest) }, ...r].slice(0, 3));
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <input value={password} onChange={(e) => setPassword(e.target.value.slice(0, 24))} aria-label="Kata sandi contoh"
          className={`w-36 rounded-lg border border-[#18181B] bg-white px-2.5 py-1.5 text-[13px] font-bold outline-none ${mono}`} />
        <button onClick={() => setUseSalt(!useSalt)} aria-pressed={useSalt}
          className={`rounded-full border px-3 py-1.5 text-[12px] font-bold ${useSalt ? "border-[#18181B] bg-[#CBE5B5]" : "border-[#D6D3CD] bg-white text-zinc-500"}`}>
          Pakai Salt: {useSalt ? "ON" : "OFF"}
        </button>
        <button onClick={hashOnce} className="flex items-center gap-1.5 rounded-full border border-[#18181B] bg-[#18181B] px-3 py-1.5 text-[12px] font-bold text-white">
          <Dices size={13} /> Hash kata sandi ini
        </button>
      </div>
      {rows.length > 0 && (
        <div className={`mt-2 space-y-1.5 break-all text-[10.5px] leading-relaxed ${mono}`}>
          {rows.map((r, i) => (
            <p key={i} className="rounded-lg border border-[#D6D3CD] bg-white px-2.5 py-1.5">
              salt <b>{r.salt}</b> → hash {r.hash.slice(0, 32)}…
            </p>
          ))}
          <p className="font-sans text-[11.5px] text-zinc-700">
            {useSalt
              ? "Kata sandi sama, hash berbeda setiap kali — itulah kerja salt. Matikan salt dan hash-nya akan selalu sama persis."
              : "Tanpa salt, kata sandi yang sama selalu menghasilkan hash yang sama — penyerang bisa mencocokkannya dengan tabel tebakan."}
          </p>
        </div>
      )}
      <p className="mt-2 text-[11px] leading-relaxed text-zinc-600">
        Demo jujur: hash di atas SHA-256 asli agar perbedaan salt terlihat. Penyimpanan kata sandi sungguhan
        tidak memakai SHA-256, melainkan Argon2id yang sengaja lambat + salt unik per pengguna.
      </p>
    </div>
  );
}

/* Argon2id dijelaskan, tidak dipalsukan: slider hanya mengilustrasikan parameter biayanya. */
function Argon2Widget() {
  const [memory, setMemory] = useState(64);
  const [time, setTime] = useState(3);
  return (
    <div className="space-y-2">
      <label className="flex flex-wrap items-center gap-2 text-[12px]">
        <span className={`w-32 font-bold ${mono}`}>Memori: {memory} MiB</span>
        <input type="range" min={8} max={256} step={8} value={memory} onChange={(e) => setMemory(Number(e.target.value))}
          aria-label="Parameter memori Argon2id (ilustrasi)" className="w-36 accent-[#18181B]" />
      </label>
      <label className="flex flex-wrap items-center gap-2 text-[12px]">
        <span className={`w-32 font-bold ${mono}`}>Putaran: {time}x</span>
        <input type="range" min={1} max={10} value={time} onChange={(e) => setTime(Number(e.target.value))}
          aria-label="Parameter putaran Argon2id (ilustrasi)" className="w-36 accent-[#18181B]" />
      </label>
      <p className="text-[11.5px] leading-relaxed text-zinc-700">
        Ilustrasi parameter, bukan perhitungan sungguhan: makin besar memori dan putaran, makin mahal setiap
        tebakan kata sandi bagi penyerang — sementara pengguna sah hanya membayarnya sekali saat login.
        Argon2id tidak dihitung di demo ini agar tidak ada angka palsu.
      </p>
    </div>
  );
}

function AesWidget() {
  const [tampered, setTampered] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`rounded-lg border px-2.5 py-1.5 text-[11px] ${mono} ${tampered ? "border-red-700 bg-red-100" : "border-[#D6D3CD] bg-white"}`}>
        ciphertext + auth tag {tampered ? "(diubah 1 huruf)" : "(utuh)"}
      </span>
      <button onClick={() => setTampered(!tampered)}
        className="rounded-full border border-[#18181B] bg-[#FDE68A] px-3 py-1.5 text-[12px] font-bold">
        {tampered ? "Kembalikan utuh" : "Simulasi ubah ciphertext"}
      </button>
      <span role="status" className={`flex items-center gap-1 text-[12px] font-bold ${tampered ? "text-red-800" : "text-green-800"}`}>
        {tampered ? <><ShieldAlert size={14} /> tag tidak cocok — ditolak</> : <><ShieldCheck size={14} /> tag cocok — dibuka</>}
      </span>
      <span className="w-full text-[11px] text-zinc-600">Coba versi kriptografi aslinya di playground Bab 5.</span>
    </div>
  );
}

function NonceWidget() {
  const [nonces, setNonces] = useState<string[]>([]);
  return (
    <div>
      <button onClick={() => setNonces((n) => [hexOf(crypto.getRandomValues(new Uint8Array(12))), ...n].slice(0, 3))}
        className="flex items-center gap-1.5 rounded-full border border-[#18181B] bg-[#CBE5B5] px-3 py-1.5 text-[12px] font-bold">
        <RefreshCw size={13} /> Buat nonce baru
      </button>
      {nonces.length > 0 && (
        <div className={`mt-2 space-y-1 break-all text-[11px] ${mono}`}>
          {nonces.map((n, i) => <p key={i} className="rounded-lg border border-[#D6D3CD] bg-white px-2.5 py-1.5">{n}</p>)}
          <p className="font-sans text-[11.5px] text-zinc-700">Setiap enkripsi memakai nonce berbeda, jadi pesan yang sama pun menghasilkan ciphertext berbeda.</p>
        </div>
      )}
    </div>
  );
}

function KeysWidget() {
  const [locked, setLocked] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2 text-[12px]">
      <button onClick={() => setLocked(true)} disabled={locked}
        className="flex items-center gap-1.5 rounded-full border border-[#18181B] bg-[#7DD3FC] px-3 py-1.5 font-bold disabled:opacity-50">
        <Lock size={13} /> Kunci dengan kunci publik
      </button>
      <button onClick={() => setLocked(false)} disabled={!locked}
        className="flex items-center gap-1.5 rounded-full border border-[#18181B] bg-[#FDE68A] px-3 py-1.5 font-bold disabled:opacity-50">
        <KeyRound size={13} /> Buka dengan kunci privat
      </button>
      <span role="status" className={`font-bold ${mono}`}>{locked ? "kotak terkunci — hanya pemilik privat bisa membuka" : "kotak terbuka"}</span>
    </div>
  );
}

function HmacWidget() {
  const [amount, setAmount] = useState("50000");
  const signedAmount = "50000";
  const valid = amount === signedAmount;
  return (
    <div className="flex flex-wrap items-center gap-2 text-[12px]">
      <span className={mono}>jumlah transfer Rp</span>
      <input value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, "").slice(0, 9))}
        aria-label="Jumlah transfer yang ditandatangani"
        className={`w-28 rounded-lg border border-[#18181B] bg-white px-2.5 py-1.5 font-bold outline-none ${mono}`} />
      <span role="status" className={`flex items-center gap-1 font-bold ${valid ? "text-green-800" : "text-red-800"}`}>
        {valid ? <><ShieldCheck size={14} /> signature cocok</> : <><ShieldAlert size={14} /> isi diubah — signature tidak cocok, ditolak</>}
      </span>
      <span className="w-full text-[11px] text-zinc-600">Signature asli dihitung dari jumlah Rp{signedAmount}; mengubah angkanya membatalkan cap keaslian.</span>
    </div>
  );
}

const widgets: Record<string, () => React.ReactNode> = {
  bit: BitWidget, byte: ByteWidget, hex: HexWidget, base64: Base64Widget, xor: XorWidget,
  sha: ShaWidget, salt: SaltWidget, argon2: Argon2Widget, aes: AesWidget, nonce: NonceWidget,
  keys: KeysWidget, hmac: HmacWidget,
};

function TermCard({ term }: { term: Term }) {
  const Widget = widgets[term.widget];
  return (
    <article className="flex min-w-0 flex-col rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="font-[family-name:var(--font-grotesk)] text-[19px] font-bold tracking-tight">{term.term}</h2>
        <span className="ml-auto rounded-full border border-[#D6D3CD] bg-white px-2 py-0.5 font-mono text-[10px]">{term.category}</span>
      </div>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-800">{term.definition}</p>
      <p className="mt-2 rounded-xl bg-[#F4F2EC] px-3 py-2 text-[12.5px] italic leading-relaxed text-zinc-700">Analogi: {term.analogy}</p>
      <div className="mt-3 border-t border-dashed border-[#D6D3CD] pt-3">
        <p className={`mb-2 text-[9px] font-bold tracking-[0.16em] text-zinc-500 ${mono}`}>MINI-WIDGET — COBA SENDIRI</p>
        <Widget />
      </div>
    </article>
  );
}

export default function KamusPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter(
      (t) =>
        (category === "Semua" || t.category === category) &&
        (!q || `${t.term} ${t.definition} ${t.analogy}`.toLowerCase().includes(q)),
    );
  }, [query, category]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:pt-12">
      <p className="inline-flex items-center gap-1.5 rounded-full border border-[#18181B] bg-[#DDD6FE] px-3 py-1 font-mono text-[11px] font-bold tracking-wide">
        <BookOpen size={12} /> KAMUS INTERAKTIF
      </p>
      <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-grotesk)] text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
        Istilah kriptografi, dijelaskan dengan analogi dan bisa dicoba.
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-700">
        {terms.length} istilah inti dari enam bab kurikulum. Cari istilahnya, saring per kategori,
        lalu utak-atik mini-widget di setiap kartu.
      </p>

      <div className="relative mt-6 max-w-xl">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Cari istilah"
          placeholder="Cari istilah… misalnya salt, nonce, JWT"
          className="w-full rounded-full border border-[#18181B] bg-white py-3 pl-10 pr-4 text-[14px] font-medium outline-none" />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori">
        {termCategories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
            className={`rounded-full border px-3 py-1.5 text-[12px] font-bold transition ${
              category === c ? "border-[#18181B] bg-[#18181B] text-white" : "border-[#D6D3CD] bg-[#FAF9F5] hover:border-[#18181B]"
            }`}>
            {c}
          </button>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] tabular-nums text-zinc-600" role="status">
        MENAMPILKAN {filtered.length} DARI {terms.length} ISTILAH
      </p>
      {filtered.length ? (
        <div className="mt-3 grid gap-3.5 md:grid-cols-2">
          {filtered.map((t) => <TermCard key={t.term} term={t} />)}
        </div>
      ) : (
        <p className="mt-6 rounded-3xl border border-dashed border-[#D6D3CD] bg-[#FAF9F5] p-6 text-center text-[14px] text-zinc-700">
          Tidak ada istilah yang cocok dengan &quot;{query}&quot;. Coba kata kunci lain atau reset filter kategori.
        </p>
      )}
    </main>
  );
}
