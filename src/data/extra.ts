import type { Step } from "@/data/chapters";

/* ---------- Mini challenge per bab ---------- */
export type Challenge = { question: string; options: string[]; answer: number; why: string };

export const challenges: Record<number, Challenge[]> = {
  1: [
    {
      question: "Byte 01000001 bernilai desimal berapa?",
      options: ["33", "65", "97"],
      answer: 1,
      why: "Bit menyala ada di nilai tempat 64 dan 1, jadi 64 + 1 = 65 — kode ASCII huruf 'A'.",
    },
    {
      question: "Berapa banyak nilai berbeda yang bisa disimpan 1 byte (8 bit)?",
      options: ["128 nilai", "255 nilai", "256 nilai"],
      answer: 2,
      why: "Setiap bit punya 2 keadaan, jadi 2^8 = 256 kombinasi, dari 0 sampai 255.",
    },
  ],
  2: [
    {
      question: "Kamu menemukan teks 'SGk=' di sebuah token. Apakah itu terenkripsi?",
      options: ["Ya, hanya server yang bisa membacanya", "Tidak, itu Base64 dan bisa di-decode siapa pun", "Ya, karena ada tanda '='"],
      answer: 1,
      why: "Base64 adalah encoding tanpa kunci. 'SGk=' di-decode bebas menjadi 'Hi'; tanda '=' hanya padding.",
    },
    {
      question: "Satu simbol hexadecimal mewakili berapa bit?",
      options: ["4 bit", "6 bit", "8 bit"],
      answer: 0,
      why: "Hex punya 16 simbol = 2^4, jadi tepat 4 bit per simbol; satu byte cukup ditulis 2 simbol hex.",
    },
  ],
  3: [
    {
      question: "Bit data 1 di-XOR dengan bit kunci 1. Hasilnya?",
      options: ["1", "0", "2"],
      answer: 1,
      why: "XOR menghasilkan 1 hanya jika kedua bit berbeda. Kembar (1 dan 1) menghasilkan 0.",
    },
    {
      question: "Ciphertext hasil XOR dengan kunci K di-XOR lagi dengan kunci K yang sama. Apa yang terjadi?",
      options: ["Makin acak, data hilang", "Kembali menjadi data asli", "Menjadi kunci K"],
      answer: 1,
      why: "Bit yang dibalik dua kali kembali semula. Inilah sebabnya XOR bisa mengenkripsi sekaligus mendekripsi.",
    },
  ],
  4: [
    {
      question: "Hash SHA-256 dari 'halo' dan 'Halo' dibandingkan. Apa hasilnya?",
      options: ["Hampir sama, beda sedikit", "Berbeda total, sekitar separuh bit berubah", "Sama persis, huruf besar diabaikan"],
      answer: 1,
      why: "Efek avalanche: satu huruf berubah membuat sekitar 50% dari 256 bit keluaran ikut berubah.",
    },
    {
      question: "Server menyimpan hash kata sandimu. Bisakah admin membaca kata sandi aslinya dari hash itu?",
      options: ["Bisa, hash tinggal di-decode", "Bisa dengan kunci server", "Tidak, hash satu arah; jalan satu-satunya menebak lalu membandingkan"],
      answer: 2,
      why: "Hash tidak punya operasi invers dan tidak memakai kunci. Verifikasi dilakukan dengan meng-hash tebakan dan membandingkan hasilnya.",
    },
  ],
  5: [
    {
      question: "Satu huruf ciphertext AES-GCM diubah penyerang di perjalanan. Saat dekripsi, apa yang terjadi?",
      options: ["Pesan terbuka dengan satu huruf rusak", "Dekripsi ditolak karena auth tag tidak cocok", "Pesan terbuka normal, tag diabaikan"],
      answer: 1,
      why: "Auth tag GCM menyegel keaslian. Ciphertext yang diubah membuat verifikasi tag gagal dan dekripsi menolak membuka.",
    },
    {
      question: "Kenapa nonce/IV AES-GCM harus unik untuk setiap pesan dengan kunci yang sama?",
      options: ["Agar ciphertext lebih pendek", "Nonce berulang membocorkan hubungan antar-pesan dan merusak keamanan GCM", "Agar dekripsi lebih cepat"],
      answer: 1,
      why: "Memakai ulang nonce dengan kunci yang sama pada GCM adalah kesalahan fatal: aliran kunci berulang dan auth tag bisa dipalsukan.",
    },
  ],
  6: [
    {
      question: "Payload JWT diubah dari role 'user' menjadi 'admin' tanpa tahu secret server. Hasilnya?",
      options: ["Server menerima karena payload bisa dibaca", "Signature tidak cocok, server menolak token", "Token otomatis diperbarui server"],
      answer: 1,
      why: "Payload memang hanya Base64 dan bisa diubah siapa pun, tetapi signature dihitung dari isinya — isi berubah, signature batal.",
    },
    {
      question: "Di Wi-Fi kafe, apa yang dilihat penyadap saat kamu membuka situs HTTPS?",
      options: ["Isi halaman dan kata sandimu", "Ciphertext TLS, bukan isi komunikasi", "Hanya kata sandi, isi halaman aman"],
      answer: 1,
      why: "TLS mengenkripsi seluruh isi koneksi. Penyadap melihat ada koneksi ke server, tetapi isinya ciphertext.",
    },
  ],
};

/* ---------- Kamus ---------- */
export type Term = {
  term: string; category: string; definition: string; analogy: string; widget: string;
};

export const termCategories = ["Semua", "Fondasi", "Encoding", "Hash & Kata Sandi", "Enkripsi", "Identitas & Tanda Tangan"];

export const terms: Term[] = [
  { term: "Bit", category: "Fondasi", widget: "bit",
    definition: "Unit data terkecil: satu sakelar yang hanya bisa mati (0) atau menyala (1).",
    analogy: "Seperti satu sakelar lampu — hanya ada dua keadaan, tidak ada setengah menyala." },
  { term: "Byte", category: "Fondasi", widget: "byte",
    definition: "Delapan bit yang digabung menjadi satu satuan, dengan 256 nilai yang mungkin (0–255).",
    analogy: "Seperti satu baris 8 sakelar; pola nyala-matinya menentukan angka atau huruf apa yang disimpan." },
  { term: "Hex (Hexadecimal)", category: "Encoding", widget: "hex",
    definition: "Cara menulis data dengan 16 simbol (0–9, A–F); setiap simbol mewakili tepat 4 bit.",
    analogy: "Seperti singkatan resmi: byte 01001000 yang panjang cukup ditulis '48'." },
  { term: "Base64", category: "Encoding", widget: "base64",
    definition: "Cara menulis data biner memakai 64 karakter teks aman, dikelompokkan per 6 bit, dengan '=' sebagai padding.",
    analogy: "Seperti mengepak barang pecah belah ke kotak berlabel teks agar selamat dikirim lewat pos (email/JSON). Bukan gembok — siapa pun bisa membukanya." },
  { term: "XOR", category: "Enkripsi", widget: "xor",
    definition: "Operasi bit: hasil 1 hanya jika kedua bit berbeda, hasil 0 jika kembar. Bahan baku hampir semua cipher modern.",
    analogy: "Seperti sakelar tangga dua arah: menekan sakelar yang sama dua kali mengembalikan lampu ke keadaan awal." },
  { term: "SHA-256", category: "Hash & Kata Sandi", widget: "sha",
    definition: "Fungsi hash satu arah yang mengubah data sepanjang apa pun menjadi sidik jari tetap 256-bit (64 karakter hex).",
    analogy: "Seperti sidik jari manusia: mudah diambil, praktis mustahil merekonstruksi orangnya dari sidik jari saja." },
  { term: "Salt", category: "Hash & Kata Sandi", widget: "salt",
    definition: "Nilai acak unik yang dicampurkan ke kata sandi sebelum di-hash, disimpan bersama hash-nya. Kata sandi sama + salt berbeda = hash berbeda.",
    analogy: "Seperti bumbu rahasia berbeda di tiap piring: dua orang dengan kata sandi sama menghasilkan hash yang tidak bisa dibandingkan penyerang." },
  { term: "Argon2id", category: "Hash & Kata Sandi", widget: "argon2",
    definition: "Fungsi hash kata sandi modern yang sengaja dibuat lambat dan rakus memori, sehingga menebak jutaan kata sandi menjadi sangat mahal.",
    analogy: "Seperti pintu brankas yang butuh beberapa detik dan tenaga besar untuk dibuka — nyaman untuk pemiliknya sekali login, menyiksa bagi pencuri yang mencoba jutaan kunci." },
  { term: "AES-GCM", category: "Enkripsi", widget: "aes",
    definition: "Enkripsi simetris AES (blok 128-bit) dalam mode GCM: mengenkripsi sekaligus menyegel keaslian dengan auth tag.",
    analogy: "Seperti amplop baja bersegel lilin: isinya terkunci, dan segelnya rusak terlihat jika amplop dibuka paksa di perjalanan." },
  { term: "Nonce / IV", category: "Enkripsi", widget: "nonce",
    definition: "Nilai unik (number used once) yang dicampur pada setiap enkripsi agar pesan yang sama tidak menghasilkan ciphertext yang sama.",
    analogy: "Seperti nomor seri berbeda di setiap amplop, walau isinya sama persis — pengamat tidak bisa tahu dua amplop berisi hal yang sama." },
  { term: "Public / Private Key", category: "Identitas & Tanda Tangan", widget: "keys",
    definition: "Pasangan kunci matematis: kunci publik boleh dibagikan ke siapa pun, kunci privat tidak pernah meninggalkan pemiliknya.",
    analogy: "Kunci publik seperti gembok terbuka yang kamu bagikan — siapa pun bisa mengunci kotak untukmu, tetapi hanya kunci privatmu yang bisa membukanya." },
  { term: "Signature / HMAC", category: "Identitas & Tanda Tangan", widget: "hmac",
    definition: "Cap keaslian yang dihitung dari isi pesan memakai kunci rahasia (HMAC) atau kunci privat (signature). Isi berubah sedikit saja, cap tidak cocok.",
    analogy: "Seperti tanda tangan di atas materai: dokumen yang diubah setelah ditandatangani langsung ketahuan tidak sah." },
];

/* ---------- Studi kasus ---------- */
export type CaseStudy = {
  slug: string; title: string; short: string; accent: string; minutes: number;
  related: { label: string; href: string }[];
  steps: Step[]; latar: string[]; flow: [string, string, string][]; pelajaran: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "wifi-kafe-https",
    title: "Wi-Fi Kafe & HTTPS: Kenapa Penyadap Hanya Melihat Ciphertext",
    short: "Kamu login m-banking dari Wi-Fi kafe. Siapa saja bisa ikut jaringan yang sama — apa yang sebenarnya mereka lihat?",
    accent: "#7DD3FC", minutes: 6,
    related: [{ label: "Bab 6 · HTTPS & JWT", href: "/bab/6-web-security-fundamentals" }, { label: "Bab 5 · AES-GCM & ECC", href: "/bab/5-enkripsi-aes-dan-kunci" }],
    steps: [
      { title: "Bergabung ke Wi-Fi terbuka", body: "Jaringan kafe tanpa kata sandi berarti gelombang radio yang sama dipakai semua pengunjung. Paket data bisa ditangkap siapa pun di ruangan.", input: "Wi-Fi terbuka", process: "udara bersama", output: "paket tertangkap" },
      { title: "Browser meminta sertifikat", body: "Sebelum mengirim apa pun, browser meminta sertifikat server dan memeriksa tanda tangan Certificate Authority yang dipercayainya.", input: "halo, server?", process: "verifikasi CA", output: "identitas asli" },
      { title: "Handshake TLS 1.3", body: "Browser dan server menyepakati rahasia bersama lewat X25519 tanpa pernah mengirim rahasia itu sendiri di jaringan.", input: "kunci publik X25519", process: "kesepakatan ECC", output: "kunci sesi" },
      { title: "Data mengalir terenkripsi", body: "Seluruh isi halaman, kata sandi, dan saldo dienkripsi AES-GCM atau ChaCha20-Poly1305 dengan kunci sesi tadi.", input: "kata sandi + saldo", process: "AES-GCM", output: "ciphertext" },
      { title: "Yang dilihat penyadap", body: "Penyadap tahu kamu terhubung ke server bank, tetapi isi komunikasinya hanya deretan byte acak yang tidak bisa dibaca atau diubah tanpa ketahuan.", input: "tangkapan paket", process: "tanpa kunci sesi", output: "byte acak" },
    ],
    latar: [
      "Wi-Fi terbuka tidak mengenkripsi lalu lintas antar-pengguna di jaringan yang sama. Di era HTTP biasa, alat penyadap sederhana bisa menampilkan kata sandi dan isi halaman orang lain di kafe yang sama.",
      "HTTPS mengubah persamaan itu: keamanan tidak lagi bergantung pada jaringan, melainkan pada enkripsi ujung-ke-ujung antara browser dan server. Jaringan kafe hanya menjadi pipa pengantar ciphertext.",
    ],
    flow: [
      ["Browser", "Minta sertifikat + verifikasi CA", "Server terbukti asli"],
      ["Kunci publik X25519", "Kesepakatan rahasia bersama", "Kunci sesi AES-GCM"],
      ["Kata sandi & saldo", "Enkripsi + auth tag", "Ciphertext di Wi-Fi"],
    ],
    pelajaran: [
      "Ikon gembok berarti dua hal sekaligus: terenkripsi dan servernya terverifikasi asli.",
      "Peringatan sertifikat di browser jangan pernah diabaikan — itu tanda identitas server gagal dibuktikan.",
      "HTTPS melindungi isi, bukan metadata: penyedia jaringan tetap tahu server mana yang kamu hubungi.",
    ],
  },
  {
    slug: "chat-end-to-end",
    title: "Chat End-to-End: Server Hanya Mengantar Amplop Terkunci",
    short: "Pesanmu terkunci di HP-mu dan hanya terbuka di HP lawan bicara. Bahkan penyedia aplikasi tidak memegang kuncinya.",
    accent: "#CBE5B5", minutes: 7,
    related: [{ label: "Bab 3 · XOR", href: "/bab/3-gerbang-logika-xor" }, { label: "Bab 5 · AES-GCM & ECC", href: "/bab/5-enkripsi-aes-dan-kunci" }],
    steps: [
      { title: "Setiap HP punya pasangan kunci", body: "Saat aplikasi dipasang, perangkatmu membuat kunci privat yang tidak pernah keluar, dan kunci publik yang didaftarkan ke server.", input: "instal aplikasi", process: "buat pasangan ECC", output: "publik terdaftar" },
      { title: "Mengambil kunci publik lawan", body: "Saat mulai chat, HP-mu mengambil kunci publik lawan bicara dari server untuk menyepakati rahasia bersama.", input: "kunci publik lawan", process: "X25519 + privatmu", output: "rahasia bersama" },
      { title: "Pesan dikunci di perangkat", body: "Pesan dienkripsi di HP-mu dengan kunci turunan rahasia bersama sebelum meninggalkan perangkat.", input: "'sampai jumpa!'", process: "enkripsi simetris", output: "ciphertext" },
      { title: "Server mengantar amplop", body: "Server hanya meneruskan ciphertext. Ia tidak punya kunci privat siapa pun, jadi tidak bisa membaca isinya.", input: "ciphertext", process: "relay server", output: "ciphertext sama" },
      { title: "Hanya HP lawan yang membuka", body: "HP lawan memakai kunci privatnya untuk tiba di rahasia bersama yang sama, lalu mendekripsi pesan menjadi teks asli.", input: "ciphertext + privat", process: "dekripsi", output: "'sampai jumpa!'" },
    ],
    latar: [
      "Enkripsi end-to-end (E2EE) seperti protokol Signal yang dipakai WhatsApp memindahkan kepercayaan dari server ke perangkat. Server yang diretas hanya membocorkan ciphertext dan metadata, bukan isi percakapan.",
      "Kunci sesi terus berganti (ratcheting): membobol satu kunci pesan tidak membuka pesan-pesan sebelumnya maupun sesudahnya. Inilah yang disebut forward secrecy.",
    ],
    flow: [
      ["Pesan di HP pengirim", "Enkripsi kunci sesi", "Ciphertext"],
      ["Ciphertext", "Diantar server tanpa kunci", "Ciphertext utuh"],
      ["Ciphertext di HP penerima", "Dekripsi kunci privat", "Pesan asli"],
    ],
    pelajaran: [
      "E2EE melindungi isi pesan, tetapi metadata (siapa chat dengan siapa, kapan) tetap terlihat server.",
      "Cadangan chat di cloud bisa menjadi titik lemah jika tidak ikut terenkripsi end-to-end.",
      "Verifikasi nomor keamanan (safety number) memastikan kunci publik lawan benar-benar miliknya.",
    ],
  },
  {
    slug: "login-password-salt",
    title: "Login & Salt: Kenapa Database Bocor Tidak Langsung Membocorkan Kata Sandi",
    short: "Server yang benar tidak pernah menyimpan kata sandimu. Ia menyimpan hash lambat plus salt unik untuk setiap pengguna.",
    accent: "#FDE68A", minutes: 6,
    related: [{ label: "Bab 4 · SHA-256", href: "/bab/4-hashing-sha256" }, { label: "Kamus · Salt & Argon2id", href: "/kamus" }],
    steps: [
      { title: "Kamu mendaftar", body: "Kata sandi dikirim lewat HTTPS ke server. Server tidak menyimpannya apa adanya — itu akan jadi bencana saat database bocor.", input: "kata sandi", process: "HTTPS", output: "tiba di server" },
      { title: "Salt acak dibuat", body: "Server membuat salt acak unik khusus untuk akunmu, lalu mencampurkannya ke kata sandi sebelum di-hash.", input: "kata sandi + salt", process: "campur salt", output: "bahan hash unik" },
      { title: "Argon2id yang sengaja lambat", body: "Campuran itu di-hash dengan Argon2id: lambat dan rakus memori, nyaman untuk satu kali login, menyiksa untuk jutaan tebakan.", input: "bahan hash", process: "Argon2id", output: "hash + salt disimpan" },
      { title: "Login berikutnya", body: "Kamu memasukkan kata sandi lagi; server mengulang proses dengan salt yang tersimpan dan membandingkan hash-nya.", input: "kata sandi + salt lama", process: "Argon2id ulang", output: "cocok = masuk" },
      { title: "Jika database bocor", body: "Penyerang hanya mendapat hash dan salt. Kata sandi yang sama milik dua pengguna menghasilkan hash berbeda, dan tiap tebakan harus membayar biaya Argon2id.", input: "database bocor", process: "tebak satu-satu, lambat", output: "kata sandi kuat bertahan" },
    ],
    latar: [
      "Kebocoran database adalah kejadian rutin, bukan pengecualian. Pertanyaannya bukan apakah, melainkan apa yang didapat penyerang. Hash cepat seperti SHA-256 polos bisa ditebak miliaran kali per detik dengan GPU.",
      "Salt menghancurkan tabel tebakan siap pakai (rainbow table) karena setiap pengguna harus diserang satu per satu. Argon2id menambah biaya waktu dan memori pada setiap tebakan.",
    ],
    flow: [
      ["Kata sandi daftar", "Salt unik + Argon2id", "Hash tersimpan"],
      ["Kata sandi login", "Salt sama + Argon2id", "Hash dibandingkan"],
      ["Database bocor", "Hash + salt saja", "Tebakan lambat & mahal"],
    ],
    pelajaran: [
      "Kata sandi unik per situs tetap penting: yang bocor dari satu situs dicoba penyerang di situs lain (credential stuffing).",
      "SHA-256 cepat itu bagus untuk sidik jari file, buruk untuk kata sandi — pakai Argon2id/bcrypt.",
      "Aktifkan autentikasi dua faktor: kata sandi yang berhasil ditebak pun tidak cukup untuk masuk.",
    ],
  },
  {
    slug: "notifikasi-pembayaran-hmac",
    title: "Notifikasi Pembayaran & HMAC: Membuktikan Webhook Benar dari Bank",
    short: "Servermu menerima kabar 'pembayaran lunas'. Bagaimana memastikan kabar itu bukan kiriman penipu yang berpura-pura jadi bank?",
    accent: "#FCA5A5", minutes: 6,
    related: [{ label: "Bab 6 · HTTPS & JWT", href: "/bab/6-web-security-fundamentals" }, { label: "Kamus · Signature / HMAC", href: "/kamus" }],
    steps: [
      { title: "Pembayaran selesai di bank", body: "Pelanggan membayar lewat gerbang pembayaran. Bank perlu memberi tahu server tokomu agar pesanan diproses.", input: "pembayaran lunas", process: "bank mencatat", output: "perlu notifikasi" },
      { title: "Bank menyusun webhook", body: "Bank mengirim POST berisi nomor pesanan, jumlah, dan status ke URL webhook servermu.", input: "order + jumlah + status", process: "susun JSON", output: "isi webhook" },
      { title: "Isi ditandatangani HMAC", body: "Bank menghitung HMAC-SHA256 dari isi webhook memakai secret bersama yang hanya diketahui bank dan servermu, lalu melampirkannya sebagai header.", input: "isi + secret bersama", process: "HMAC-SHA256", output: "signature" },
      { title: "Servermu memverifikasi", body: "Servermu menghitung ulang HMAC dari isi yang diterima dengan secret yang sama dan membandingkannya. Sama persis berarti asli dan tidak diubah.", input: "isi diterima + secret", process: "hitung ulang HMAC", output: "signature cocok" },
      { title: "Webhook palsu ditolak", body: "Penipu bisa mengirim JSON yang sama persis, tetapi tanpa secret ia tidak bisa membuat signature yang cocok. Jumlah yang diubah pun membatalkan signature.", input: "webhook palsu", process: "signature tidak cocok", output: "ditolak 401" },
    ],
    latar: [
      "Webhook adalah pintu masuk yang terbuka ke internet: siapa pun bisa POST ke URL-nya. Tanpa verifikasi, penipu cukup menebak format JSON untuk membuat pesanan seolah sudah dibayar.",
      "HMAC menyelesaikan dua pertanyaan sekaligus: pengirim benar-benar memegang secret bersama (autentikasi), dan isi tidak diubah di perjalanan (integritas). Pola yang sama dipakai gerbang pembayaran dan platform seperti GitHub untuk webhook-nya.",
    ],
    flow: [
      ["Isi webhook + secret", "HMAC-SHA256 di bank", "Signature terlampir"],
      ["Isi diterima + secret", "HMAC dihitung ulang", "Dibandingkan"],
      ["Signature cocok", "Proses pesanan", "Lunas terverifikasi"],
    ],
    pelajaran: [
      "Jangan pernah memproses webhook pembayaran tanpa memverifikasi signature-nya terlebih dahulu.",
      "Secret webhook adalah kredensial: simpan di environment variable, jangan di kode atau chat.",
      "Tambahkan perlindungan replay: tolak notifikasi lama atau nomor transaksi yang sudah diproses.",
    ],
  },
  {
    slug: "post-breach-defense",
    title: "Post-Breach Defense: Mencabut Semua Sesi & Mengenkripsi Kolom Database",
    short: "Token JWT dan dump database bocor. Bagaimana membuat token curian langsung tidak berharga dan isi database tetap tidak terbaca?",
    accent: "#FDBA74", minutes: 7,
    related: [{ label: "Bab 6 · HTTPS & JWT", href: "/bab/6-web-security-fundamentals" }, { label: "Bab 5 · AES-GCM & ECC", href: "/bab/5-enkripsi-aes-dan-kunci" }, { label: "ASCII Generator", href: "/tools/ascii" }],
    steps: [
      { title: "Breach: token & database bocor", body: "Penyerang mendapatkan token JWT pengguna yang masih berlaku dan dump tabel database. Token itu bisa dipakai menyamar sampai kedaluwarsa — kecuali server bertindak.", input: "token JWT + dump DB", process: "penyerang menyalin", output: "sesi bisa dibajak" },
      { title: "Revoke All Sessions", body: "Server menaikkan tokenVersion pengguna (+1) dan merotasi secret penandatangan JWT. Semua token lama — termasuk yang curian — tiba-tiba yatim: versinya basi dan tanda tangannya tidak lagi cocok.", input: "perintah revoke massal", process: "tokenVersion +1 · rotasi secret", output: "token lama yatim" },
      { title: "Token curian ditolak 401", body: "Penyerang mencoba token curian. Middleware memeriksa tokenVersion dan signature: keduanya gagal, server menjawab 401 SESSION_REVOKED dan memaksa login ulang.", input: "token curian", process: "cek versi + signature gagal", output: "401 SESSION_REVOKED" },
      { title: "Kolom sensitif terenkripsi AES-256-GCM", body: "Kolom sensitif tidak disimpan polos, melainkan sebagai v2:iv:tag:ciphertext hasil AES-256-GCM. Dump database hanya membocorkan ciphertext; tanpa kunci di KMS, isinya tidak terbaca dan perubahan apa pun ketahuan dari tag.", input: "dump database", process: "AES-256-GCM · kunci di KMS", output: "v2:iv:tag:ciphertext" },
    ],
    latar: [
      "JWT bersifat stateless: server tidak menyimpan daftar sesi, jadi token yang bocor secara bawaan berlaku sampai masa kedaluwarsanya habis. Pola tokenVersion mengembalikan kendali ke server — setiap token membawa nomor versi, dan menaikkan versi di database mencabut semua token lama sekaligus, tanpa daftar hitam per token.",
      "Rotasi secret JWT adalah lapis kedua: token yang ditandatangani secret lama gagal verifikasi signature, termasuk token palsu yang mungkin dibuat penyerang jika secret ikut bocor. Untuk data, enkripsi kolom AES-256-GCM memastikan dump database saja tidak cukup — penyerang juga butuh kunci yang disimpan terpisah, misalnya di KMS.",
    ],
    flow: [
      ["Token + dump DB bocor", "Deteksi breach", "Insiden dinyatakan"],
      ["Revoke All Sessions", "tokenVersion +1 · rotasi secret JWT", "Token lama yatim"],
      ["Token curian dipakai", "Cek versi + signature gagal", "401 SESSION_REVOKED"],
      ["Kolom sensitif di DB", "AES-256-GCM · kunci di KMS", "v2:iv:tag:ciphertext"],
    ],
    pelajaran: [
      "Siapkan tombol revoke sebelum breach terjadi: tokenVersion per pengguna membuat pencabutan massal jadi satu update database.",
      "Rotasi secret JWT mencabut segalanya sekaligus — rencanakan agar pengguna cukup login ulang, bukan terkunci permanen.",
      "Enkripsi kolom sensitif (AES-256-GCM, format v2:iv:tag:ciphertext) membuat dump database tidak otomatis berarti data terbaca; pisahkan kunci di KMS.",
      "Jawaban 401 SESSION_REVOKED yang jelas membantu klien membedakan sesi dicabut dari token kedaluwarsa biasa.",
    ],
  },
];

export const caseBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
