# Cybersecurity Learn

Web edukasi interaktif fondasi angka komputer hingga kriptografi dan keamanan siber. Next.js App Router, TypeScript, Tailwind CSS, motion/react, lucide-react.

## Jalankan

```bash
npm install
npm run dev
```

## Isi

- 6 bab interaktif (`/bab/[slug]`) dengan ExplorableStageViewport dua lapis (telemetri INPUT/PROSES/OUTPUT + kanvas vektor), playground asli di browser (bit, encoding, XOR, SHA-256, AES-GCM, JWT), dan mini challenge per bab dengan progres `completedChapters` di localStorage.
- 5 studi kasus (`/studi-kasus`): Wi-Fi kafe & HTTPS, chat end-to-end, login & salt, notifikasi pembayaran HMAC, post-breach defense (revoke semua sesi via tokenVersion+1 + rotasi secret JWT, token curian 401 SESSION_REVOKED, kolom AES-256-GCM `v2:iv:tag:ciphertext`, dengan simulator Revoke All Sessions).
- Kamus interaktif (`/kamus`): 12 istilah dengan pencarian, filter kategori, analogi, dan mini-widget (termasuk demo salt; Argon2id dijelaskan, tidak dipalsukan).
- ASCII Generator (`/tools/ascii`): encode teks → desimal/biner 8-bit/hex/Base64 realtime + kartu per karakter, decode desimal/hex/biner → teks, perjalanan keyboard→layar, peta 128 slot ASCII (MSB terkunci 0), trik bit +32, dan karakter '0' vs angka 0.
