"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Ban, Check, Database, KeyRound, LogIn, Play, RefreshCw, ShieldAlert,
  ShieldCheck, Siren, TriangleAlert,
} from "lucide-react";

const mono = "font-mono tabular-nums";
const grotesk = "font-[family-name:var(--font-grotesk)]";
const enc = new TextEncoder();

const b64url = (buf: ArrayBuffer | Uint8Array) => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  bytes.forEach((b) => { s += String.fromCharCode(b); });
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const hexOf = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

type Issued = { token: string; version: number; secretGen: number };
type Verdict = {
  ok: boolean; status: string; sigOk: boolean; versionOk: boolean;
  tokenVersion: number; serverVersion: number;
};

async function signJwt(secret: string, version: number): Promise<string> {
  const head = b64url(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const payload = b64url(enc.encode(JSON.stringify({
    sub: "ariefz", role: "user", tokenVersion: version,
    iat: Math.floor(Date.now() / 1000),
  })));
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(`${head}.${payload}`));
  return `${head}.${payload}.${b64url(sig)}`;
}

async function verifyJwt(token: string, secret: string, serverVersion: number): Promise<Verdict> {
  const [head, payload, sig] = token.split(".");
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const expected = b64url(await crypto.subtle.sign("HMAC", key, enc.encode(`${head}.${payload}`)));
  const claims = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))) as { tokenVersion: number };
  const sigOk = expected === sig;
  const versionOk = claims.tokenVersion === serverVersion;
  const ok = sigOk && versionOk;
  return {
    ok, sigOk, versionOk, tokenVersion: claims.tokenVersion, serverVersion,
    status: ok ? "200 OK — sesi diterima" : "401 SESSION_REVOKED",
  };
}

export default function PostBreachSimulator() {
  const [serverVersion, setServerVersion] = useState(3);
  const [secretGen, setSecretGen] = useState(1);
  const secretRef = useRef("jwt-secret-gen-1-simulator");
  const [mine, setMine] = useState<Issued | null>(null);
  const [stolen, setStolen] = useState<Issued | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [revoked, setRevoked] = useState(false);
  const [column, setColumn] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const login = async () => {
    setBusy(true);
    const token = await signJwt(secretRef.current, serverVersion);
    setMine({ token, version: serverVersion, secretGen });
    setBusy(false);
  };

  const breach = () => { if (mine) { setStolen(mine); setVerdict(null); } };

  const revokeAll = () => {
    setServerVersion((v) => v + 1);
    const gen = secretGen + 1;
    setSecretGen(gen);
    secretRef.current = `jwt-secret-gen-${gen}-${hexOf(crypto.getRandomValues(new Uint8Array(8)).buffer)}`;
    setRevoked(true);
    setVerdict(null);
  };

  const testStolen = async () => {
    if (!stolen) return;
    setBusy(true);
    setVerdict(await verifyJwt(stolen.token, secretRef.current, serverVersion));
    setBusy(false);
  };

  const encryptColumn = async () => {
    setBusy(true);
    const key = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt"]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const sealed = new Uint8Array(await crypto.subtle.encrypt(
      { name: "AES-GCM", iv }, key, enc.encode("ariefz@contoh.id · 0812-3456-7890"),
    ));
    const tag = sealed.slice(-16);
    const cipher = sealed.slice(0, -16);
    setColumn(`v2:${b64url(iv)}:${b64url(tag)}:${b64url(cipher)}`);
    setBusy(false);
  };

  const btn = "flex items-center gap-1.5 rounded-full border border-[#18181B] px-3.5 py-2 text-[12.5px] font-bold shadow-[2px_2px_0_#18181B] transition enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none";
  const stepsDone = [!!mine, !!stolen, revoked, !!verdict && !verdict.ok];

  return (
    <section className="rounded-3xl border border-[#D6D3CD] bg-[#FAF9F5] p-5 sm:p-6">
      <h2 className={`flex items-center gap-2.5 text-xl font-bold tracking-tight ${grotesk}`}>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#18181B] bg-[#FDBA74]"><Siren size={17} /></span>
        Simulator: Revoke All Sessions
      </h2>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-700">
        JWT HS256 dan AES-256-GCM asli, dihitung lokal di browsermu dengan Web Crypto.
        Jalankan urutannya: login → token tercuri → revoke massal → uji token curian.
      </p>

      <ol className="mt-4 grid grid-cols-2 gap-1.5 lg:grid-cols-4">
        {["Login, token terbit", "Breach: token tercuri", "Revoke All Sessions", "Uji token curian"].map((label, i) => (
          <li key={label} className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11.5px] font-bold ${mono} ${
            stepsDone[i] ? "border-[#18181B] bg-[#CBE5B5]" : "border-[#D6D3CD] bg-white text-zinc-500"
          }`}>
            {stepsDone[i] ? <Check size={13} className="shrink-0" /> : <span className="shrink-0">{i + 1}</span>}
            <span className="min-w-0">{label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-[#18181B] bg-white p-4 shadow-[3px_3px_0_#18181B]">
          <p className={`flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-zinc-600 ${mono}`}>
            <Database size={13} /> KEADAAN SERVER
          </p>
          <p className={`mt-2 text-[13.5px] leading-relaxed ${mono}`}>
            user <b>ariefz</b><br />
            tokenVersion <b className="rounded bg-[#FDE68A] px-1.5 py-0.5">{serverVersion}</b><br />
            JWT secret <b>generasi {secretGen}</b> <span className="text-zinc-500">(di server/KMS)</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <button onClick={login} disabled={busy} className={`${btn} bg-[#CBE5B5]`}>
              <LogIn size={14} /> {mine ? "Login ulang" : "Login / terbitkan token"}
            </button>
            <button onClick={revokeAll} disabled={busy || !stolen} className={`${btn} bg-[#FCA5A5]`}>
              <Ban size={14} /> Revoke All Sessions
            </button>
          </div>
          <p className="mt-2 text-[11.5px] leading-relaxed text-zinc-600">
            Revoke = tokenVersion +1 <i>dan</i> rotasi secret JWT sekaligus.
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#D6D3CD] bg-white p-4">
          <p className={`flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-zinc-600 ${mono}`}>
            <KeyRound size={13} /> TOKEN KAMU
          </p>
          {mine ? (
            <>
              <p className={`mt-2 break-all text-[11px] leading-relaxed ${mono}`}>{mine.token}</p>
              <p className={`mt-1.5 text-[11px] text-zinc-600 ${mono}`}>
                tokenVersion {mine.version} · secret gen {mine.secretGen}
                {mine.version !== serverVersion && <span className="font-bold text-red-700"> · sudah dicabut, login ulang</span>}
              </p>
            </>
          ) : (
            <p className="mt-2 text-[12.5px] text-zinc-500">Belum ada token. Klik Login untuk menerbitkan JWT.</p>
          )}
          <button onClick={breach} disabled={busy || !mine} className={`${btn} mt-3 bg-[#FDBA74]`}>
            <ShieldAlert size={14} /> Simulasikan breach: curi token ini
          </button>
        </div>
      </div>

      <div className="mt-2.5 rounded-2xl border border-[#18181B] bg-[#18181B] p-4 text-white shadow-[3px_3px_0_#FCA5A5]">
        <p className={`flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-zinc-300 ${mono}`}>
          <ShieldAlert size={13} /> DI TANGAN PENYERANG
        </p>
        {stolen ? (
          <>
            <p className={`mt-2 break-all text-[11px] leading-relaxed text-zinc-200 ${mono}`}>{stolen.token}</p>
            <p className={`mt-1.5 text-[11px] text-zinc-400 ${mono}`}>tokenVersion {stolen.version} · secret gen {stolen.secretGen}</p>
            <button onClick={testStolen} disabled={busy} className={`${btn} mt-3 bg-[#FDE68A] text-[#18181B]`}>
              <Play size={14} /> Uji token curian ke server
            </button>
            <AnimatePresence mode="wait">
              {verdict && (
                <motion.div
                  key={verdict.status + verdict.serverVersion}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-3 rounded-xl border px-3.5 py-3 ${verdict.ok ? "border-[#CBE5B5] bg-[#CBE5B5]/15" : "border-[#FCA5A5] bg-[#FCA5A5]/15"}`}
                >
                  <p className={`flex items-center gap-2 text-[15px] font-bold ${mono}`}>
                    {verdict.ok ? <TriangleAlert size={17} /> : <ShieldCheck size={17} />}
                    {verdict.ok ? "200 OK — token curian DITERIMA" : verdict.status}
                  </p>
                  <ul className={`mt-1.5 space-y-0.5 text-[12px] leading-relaxed ${mono}`}>
                    <li>{verdict.sigOk ? "✓" : "✗"} signature HS256 {verdict.sigOk ? "cocok dengan secret saat ini" : "GAGAL — secret sudah dirotasi"}</li>
                    <li>{verdict.versionOk ? "✓" : "✗"} tokenVersion token {verdict.tokenVersion} vs server {verdict.serverVersion}{verdict.versionOk ? " — sama" : " — basi, sudah dicabut"}</li>
                  </ul>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-300">
                    {verdict.ok
                      ? "Inilah bahayanya sebelum revoke: token curian sama sahnya dengan token pemilik. Sekarang klik Revoke All Sessions, lalu uji lagi."
                      : "Token curian kini tidak berharga. Pemilik sah cukup login ulang untuk mendapat token versi terbaru."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <p className="mt-2 text-[12.5px] text-zinc-400">Penyerang belum punya apa-apa. Terbitkan token lalu simulasikan breach.</p>
        )}
      </div>

      <div className="mt-2.5 rounded-2xl border border-[#D6D3CD] bg-white p-4">
        <p className={`flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-zinc-600 ${mono}`}>
          <Database size={13} /> KOLOM DATABASE SENSITIF · AES-256-GCM
        </p>
        <div className={`mt-2.5 overflow-x-auto text-[12px] ${mono}`}>
          <table className="w-full min-w-[420px] border-collapse text-left">
            <thead>
              <tr className="text-[10px] tracking-[0.12em] text-zinc-500">
                <th className="border-b border-[#D6D3CD] py-1.5 pr-3">USERNAME</th>
                <th className="border-b border-[#D6D3CD] py-1.5 pr-3">TOKEN_VERSION</th>
                <th className="border-b border-[#D6D3CD] py-1.5">CONTACT_ENCRYPTED</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-b border-[#E7E2D6] py-2 pr-3 font-bold">ariefz</td>
                <td className="border-b border-[#E7E2D6] py-2 pr-3">{serverVersion}</td>
                <td className="break-all border-b border-[#E7E2D6] py-2">
                  {column ?? <span className="text-zinc-400">ariefz@contoh.id · 0812-3456-7890 (POLOS — berbahaya)</span>}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {column && (
          <div className={`mt-2.5 flex flex-wrap gap-1.5 text-[11px] ${mono}`}>
            {column.split(":").map((part, i) => (
              <span key={i} className="break-all rounded-md border border-[#18181B] px-1.5 py-0.5 font-bold"
                style={{ background: ["#FDBA74", "#7DD3FC", "#FCA5A5", "#DDD6FE"][i] }}>
                {["versi kunci", "iv", "tag", "ciphertext"][i]}: {part.length > 22 ? part.slice(0, 22) + "…" : part}
              </span>
            ))}
          </div>
        )}
        <button onClick={encryptColumn} disabled={busy} className={`${btn} mt-3 bg-[#DDD6FE]`}>
          <RefreshCw size={14} /> {column ? "Enkripsi ulang (IV baru)" : "Enkripsi kolom → v2:iv:tag:ciphertext"}
        </button>
        <p className="mt-2 text-[11.5px] leading-relaxed text-zinc-600">
          Format <span className={mono}>v2:iv:tag:ciphertext</span>: awalan versi memudahkan rotasi kunci,
          IV unik tiap enkripsi, tag membuktikan isi tidak diubah. Kunci AES-nya tinggal di KMS, bukan di database —
          dump saja tidak cukup untuk membaca isinya.
        </p>
      </div>
    </section>
  );
}
