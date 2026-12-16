export type Step = { title: string; body: string; input: string; process: string; output: string };
export type Chapter = {
  slug: string; num: number; title: string; short: string; minutes: number; level: string;
  accent: string; steps: Step[];
  article: { sejarah: string[]; mekanisme: string[]; flow: [string, string, string][]; cases: [string, string][] };
};

export const chapters: Chapter[] = [
{
  slug: "1-bit-dan-biner", num: 1, title: "Bit, Byte, & Sistem Biner (0 dan 1)",
  short: "Sakelar terkecil komputer: bagaimana 0 dan 1 menyusun angka, huruf, dan semua data.",
  minutes: 8, level: "Pemula", accent: "#7DD3FC",
  steps: [
    { title: "Satu sakelar, dua keadaan", body: "Bit adalah unit data terkecil: mati (0) atau menyala (1). Transistor di dalam chip pada dasarnya sakelar listrik super kecil.", input: "0 / 1", process: "sakelar", output: "1 bit" },
    { title: "Nilai tempat berlipat dua", body: "Setiap posisi bit bernilai dua kali posisi di kanannya: 1, 2, 4, 8, 16, 32, 64, 128. Bit menyala berarti nilainya ikut dijumlahkan.", input: "01000001", process: "64 + 1", output: "65" },
    { title: "Delapan bit menjadi byte", body: "Satu byte terdiri dari 8 bit dan punya 256 kombinasi (2 pangkat 8). Cukup untuk satu karakter ASCII seperti huruf A.", input: "8 bit", process: "2^8 kombinasi", output: "256 nilai" },
    { title: "Dari angka menjadi huruf", body: "Komputer menyimpan huruf sebagai angka. Nilai 65 disepakati berarti huruf A dalam tabel ASCII, 97 berarti a.", input: "65", process: "tabel ASCII", output: "'A'" },
    { title: "Semua data adalah pola bit", body: "Foto, lagu, dan pesan chat pada akhirnya pola 0 dan 1 yang panjang. Yang membedakan hanyalah cara program menafsirkannya.", input: "pola bit", process: "ditafsirkan", output: "data" },
  ],
  article: {
    sejarah: [
      "Sistem biner modern dirumuskan Gottfried Wilhelm Leibniz pada 1703, terinspirasi pola heksagram kuno. Hampir dua setengah abad kemudian, Claude Shannon menunjukkan pada tesisnya tahun 1937 bahwa rangkaian sakelar listrik bisa melakukan logika Boolean — fondasi komputer digital.",
      "Masalahnya sederhana: sinyal listrik di dunia nyata tidak pernah sempurna. Dengan hanya dua keadaan (ada tegangan atau tidak), komputer jauh lebih tahan terhadap noise dibanding sistem sepuluh tingkat seperti desimal.",
    ],
    mekanisme: [
      "Bayangkan deretan 8 sakelar. Sakelar paling kanan bernilai 1, berikutnya 2, lalu 4, 8, 16, 32, 64, dan 128. Nilai byte adalah jumlah sakelar yang menyala.",
      "Untuk membaca biner, jumlahkan nilai tempat setiap bit 1. Untuk menulis angka ke biner, tanyakan dari nilai terbesar: apakah 128 muat? 64? Dan seterusnya sampai 1.",
    ],
    flow: [
      ["Huruf 'A'", "Kode ASCII 65", "65"],
      ["65", "64 + 1 menyala", "01000001"],
      ["01000001", "Dibaca sebagai byte", "1 byte data"],
    ],
    cases: [
      ["M-Banking", "Saldo dan PIN-mu disimpan dan dikirim sebagai pola bit yang kemudian dienkripsi."],
      ["Foto di HP", "Setiap piksel adalah angka kecerahan warna yang disimpan dalam byte-byte biner."],
      ["Kapasitas penyimpanan", "1 KB, 1 MB, 1 GB semuanya kelipatan byte — satuan dasar dari 8 bit ini."],
    ],
  },
},
{
  slug: "2-encoding-hex-base64", num: 2, title: "ASCII, Hexadecimal, & Base64 (Encoding)",
  short: "Cara yang sama untuk menulis data yang sama: huruf, hex yang ringkas, dan Base64 yang aman dikirim.",
  minutes: 10, level: "Pemula", accent: "#CBE5B5",
  steps: [
    { title: "Huruf menjadi byte", body: "ASCII memetakan huruf ke angka 0–127. 'H' adalah 72, 'i' adalah 105. Encoding adalah kesepakatan penulisan, bukan pengaman.", input: "'Hi'", process: "ASCII", output: "72, 105" },
    { title: "Hex: 4 bit per simbol", body: "Hexadecimal memakai 16 simbol (0–9, A–F). Setiap simbol hex mewakili tepat 4 bit, jadi satu byte cukup ditulis 2 simbol hex.", input: "01001000", process: "0100 1000", output: "48" },
    { title: "Base64: 6 bit per simbol", body: "Base64 mengelompokkan bit menjadi 6-bit, lalu menulisnya dengan 64 karakter aman (A–Z, a–z, 0–9, +, /). Tiga byte menjadi empat karakter.", input: "3 byte", process: "4 x 6 bit", output: "4 karakter" },
    { title: "Padding tanda sama dengan", body: "Jika byte tidak habis dibagi tiga, Base64 menambahkan '=' sebagai pengisi agar panjangnya kelipatan empat.", input: "'Hi'", process: "2 byte + pad", output: "'SGk='" },
    { title: "Encoding bukan enkripsi", body: "Siapa pun bisa membalik Base64 tanpa kunci. Ia hanya membuat data biner aman melewati sistem teks seperti email dan JSON.", input: "'SGk='", process: "decode bebas", output: "'Hi'" },
  ],
  article: {
    sejarah: [
      "ASCII distandarkan pada 1963 oleh komite yang dipimpin Robert Bemer, agar teletype dan komputer dari pabrikan berbeda bisa saling memahami huruf yang sama.",
      "Base64 lahir dari kebutuhan email era 1980-an: protokol MIME hanya aman untuk teks ASCII 7-bit, padahal lampiran adalah data biner. Solusinya menulis ulang biner dengan alfabet teks yang aman.",
    ],
    mekanisme: [
      "Hex dan Base64 tidak mengubah data, hanya cara menulisnya. Hex memotong bit per 4, Base64 per 6. Karena 4 dan 6 membagi 24 (3 byte) dengan rapi, keduanya efisien.",
      "Uji cepatnya: panjang Base64 selalu kelipatan 4 dan sering berakhir '='. Jika kamu melihatnya di token atau sertifikat, itu tanda data biner sedang dititipkan lewat teks.",
    ],
    flow: [
      ["'Hi'", "ASCII 72, 105", "01001000 01101001"],
      ["Byte 'H'", "Hex 4-bit x2", "48"],
      ["'Hi'", "Base64 6-bit + padding", "SGk="],
    ],
    cases: [
      ["Lampiran email", "Foto yang kamu kirim diubah ke Base64 oleh MIME agar selamat melewati server email teks."],
      ["Token & sertifikat", "JWT dan sertifikat TLS memakai varian Base64URL untuk membawa data biner dalam teks."],
      ["Warna di web", "Kode warna #7DD3FC adalah tiga byte hex: merah 7D, hijau D3, biru FC."],
    ],
  },
},
{
  slug: "3-gerbang-logika-xor", num: 3, title: "Gerbang Logika XOR & Prinsip Pengacakan",
  short: "Kembar jadi 0, beda jadi 1: operasi sederhana di jantung hampir semua enkripsi modern.",
  minutes: 9, level: "Pemula", accent: "#FDE68A",
  steps: [
    { title: "Aturan XOR", body: "XOR (exclusive or) menghasilkan 1 hanya jika kedua bit berbeda. 0 xor 0 = 0, 1 xor 1 = 0, sisanya 1.", input: "1 xor 0", process: "beda", output: "1" },
    { title: "Data bertemu kunci", body: "Enkripsi XOR menerapkan XOR antara bit data dan bit kunci. Hasilnya tampak acak bagi yang tidak tahu kuncinya.", input: "data xor kunci", process: "pengacakan", output: "ciphertext" },
    { title: "Operasi yang membalik dirinya", body: "Keajaiban XOR: menerapkan kunci yang sama sekali lagi mengembalikan data asli, karena bit yang dibalik dua kali kembali semula.", input: "cipher xor kunci", process: "dibalik lagi", output: "data asli" },
    { title: "Kunci sekali pakai sempurna", body: "Jika kunci benar-benar acak, sepanjang pesan, dan hanya dipakai sekali (one-time pad), ciphertext tidak membocorkan apa pun. Syaratnya yang sulit.", input: "kunci acak unik", process: "one-time pad", output: "aman mutlak" },
    { title: "Bahaya memakai ulang kunci", body: "Kunci yang sama untuk dua pesan membuat XOR kedua ciphertext membatalkan kunci dan membocorkan hubungan kedua pesan asli.", input: "kunci dipakai 2x", process: "kunci saling hapus", output: "bocor" },
  ],
  article: {
    sejarah: [
      "Gilbert Vernam mematenkan cipher teleprinter berbasis XOR pada 1917. Joseph Mauborgne kemudian menyempurnakannya menjadi one-time pad dengan kunci acak sekali pakai.",
      "Claude Shannon membuktikan pada 1949 bahwa one-time pad aman secara matematis — satu-satunya enkripsi dengan bukti keamanan sempurna, sekaligus yang paling tidak praktis dipakai massal.",
    ],
    mekanisme: [
      "XOR adalah penjumlahan tanpa carry: 1+1 menjadi 0. Karena itu ia cepat di hardware dan menjadi bahan baku AES, ChaCha, dan hampir semua cipher modern.",
      "Di playground, ubah bit data dan kunci lalu perhatikan: hasil berubah hanya di posisi kunci bernilai 1. Tekan tombol balik untuk melihat data kembali utuh.",
    ],
    flow: [
      ["Data 01000001", "XOR kunci 10101010", "11101011"],
      ["11101011", "XOR kunci sama", "01000001"],
      ["01000001", "ASCII", "'A' kembali"],
    ],
    cases: [
      ["WhatsApp E2EE", "Pesanmu di-XOR dengan aliran kunci (keystream) hasil kesepakatan kriptografi di perangkat."],
      ["RAID & checksum", "Paritas XOR dipakai memulihkan data disk yang hilang dari disk lain."],
      ["Game & grafis", "XOR dipakai menggambar kursor dan efek transparansi klasik dengan cepat."],
    ],
  },
},
{
  slug: "4-hashing-sha256", num: 4, title: "Fungsi Hash Satu Arah & Mekanisme SHA-256",
  short: "Sidik jari digital 256-bit: mudah dibuat, praktis mustahil dibalik, berubah total jika data berubah sedikit.",
  minutes: 11, level: "Menengah", accent: "#DDD6FE",
  steps: [
    { title: "Data masuk, sidik jari keluar", body: "Hash mengubah data sepanjang apa pun menjadi keluaran tetap. SHA-256 selalu menghasilkan 256 bit, ditulis 64 karakter hex.", input: "'halo'", process: "SHA-256", output: "64 hex" },
    { title: "Satu arah", body: "Dari hash, data asli tidak bisa dihitung balik. Satu-satunya jalan adalah menebak data, meng-hash, dan membandingkan.", input: "hash", process: "tidak ada invers", output: "jalan buntu" },
    { title: "Efek longsor (avalanche)", body: "Mengubah satu huruf saja mengubah sekitar separuh bit keluaran. 'halo' dan 'Halo' menghasilkan hash yang sama sekali berbeda.", input: "'Halo'", process: "1 huruf beda", output: "~50% bit beda" },
    { title: "Deterministik", body: "Data yang sama selalu menghasilkan hash yang sama, di komputer mana pun. Itulah yang membuatnya berguna sebagai sidik jari.", input: "'halo' lagi", process: "SHA-256", output: "hash sama" },
    { title: "Bukan enkripsi, bukan penyimpan kata sandi mentah", body: "Hash tidak memakai kunci dan tidak bisa dibuka. Untuk kata sandi dipakai fungsi lambat khusus seperti bcrypt atau Argon2 plus salt.", input: "kata sandi", process: "Argon2 + salt", output: "hash lambat" },
  ],
  article: {
    sejarah: [
      "SHA-256 diterbitkan NSA dan distandarkan NIST pada 2001 dalam keluarga SHA-2, menggantikan SHA-1 yang kemudian terbukti bisa ditabrakkan (collision) pada 2017 oleh tim Google dan CWI.",
      "Kebutuhan awalnya adalah tanda tangan digital dan verifikasi integritas: penerima harus yakin dokumen tidak diubah di perjalanan tanpa perlu membandingkan seluruh isinya.",
    ],
    mekanisme: [
      "SHA-256 memproses data dalam blok 512-bit melalui 64 putaran operasi bit: rotasi, XOR, penjumlahan modulo, dan fungsi pilihan/mayoritas. Setiap putaran mengaduk keadaan internal.",
      "Playground di atas memakai Web Crypto API asli di browsermu. Persentase bit berubah dihitung langsung dari dua hash nyata, bukan angka contoh.",
    ],
    flow: [
      ["'halo'", "SHA-256", "64 karakter hex"],
      ["'Halo'", "SHA-256", "hash lain total"],
      ["File unduhan", "Hash dibandingkan", "cocok = utuh"],
    ],
    cases: [
      ["Verifikasi unduhan", "Situs resmi mencantumkan hash file; cocok berarti file tidak rusak atau disusupi."],
      ["Git & blockchain", "Setiap commit dan blok Bitcoin diikat oleh hash isinya, membentuk rantai yang tamper-evident."],
      ["Login web", "Server menyimpan hash kata sandi (dengan salt dan fungsi lambat), bukan kata sandi aslinya."],
    ],
  },
},
{
  slug: "5-enkripsi-aes-dan-kunci", num: 5, title: "Enkripsi Simetris (AES-GCM) & Kunci Publik (ECC)",
  short: "Mengunci pesan dengan kunci rahasia, dan bertukar kunci dengan aman lewat matematika kurva eliptik.",
  minutes: 13, level: "Menengah", accent: "#FCA5A5",
  steps: [
    { title: "Pesan polos berbahaya di jaringan", body: "Tanpa enkripsi, siapa pun di jalur jaringan bisa membaca pesan. Enkripsi mengubahnya menjadi ciphertext yang tampak acak.", input: "pesan", process: "tanpa kunci", output: "terbaca semua" },
    { title: "AES mengacak blok 128-bit", body: "AES adalah cipher blok: data dipotong 128-bit lalu diaduk belasan putaran substitusi dan permutasi yang dikendalikan kunci.", input: "blok 128-bit", process: "putaran AES", output: "blok acak" },
    { title: "Mode GCM menambah segel keaslian", body: "AES-GCM memakai nonce unik tiap pesan dan menghasilkan auth tag. Jika satu bit ciphertext diubah, dekripsi menolak membuka.", input: "nonce unik", process: "AES-256-GCM", output: "cipher + tag" },
    { title: "Masalah bertukar kunci", body: "Kunci simetris harus sama di kedua pihak. Mengirimnya lewat jaringan yang sama tidak aman — di sinilah kunci publik masuk.", input: "kunci rahasia", process: "kirim bagaimana?", output: "masalah" },
    { title: "ECC: kesepakatan tanpa mengirim rahasia", body: "Dengan Diffie-Hellman kurva eliptik (X25519), dua pihak mencampur kunci privat masing-masing dengan kunci publik lawan dan tiba di rahasia bersama yang sama.", input: "privat + publik lawan", process: "X25519", output: "rahasia bersama" },
  ],
  article: {
    sejarah: [
      "AES dipilih lewat kompetisi terbuka NIST yang dimenangkan Joan Daemen dan Vincent Rijmen dari Belgia pada 2000, menggantikan DES yang kuncinya 56-bit sudah bisa dibobol paksa.",
      "Whitfield Diffie dan Martin Hellman memperkenalkan pertukaran kunci publik pada 1976. Varian kurva eliptiknya (ECC) memberi keamanan setara dengan kunci jauh lebih kecil dan cepat di HP.",
    ],
    mekanisme: [
      "Pola modern selalu hibrida: ECC menyepakati rahasia, rahasia itu menjadi kunci AES, lalu AES-GCM mengenkripsi data sebenarnya karena jauh lebih cepat.",
      "Playground memakai Web Crypto asli: kunci AES-256 dibuat di browsermu, nonce acak dibuat tiap enkripsi, dan auth tag diverifikasi saat dekripsi. Kunci demo tidak pernah meninggalkan perangkat.",
    ],
    flow: [
      ["Pesan + kunci AES", "Nonce + AES-GCM", "Ciphertext + tag"],
      ["Ciphertext diubah 1 bit", "Verifikasi tag", "Ditolak"],
      ["Kunci privat + publik lawan", "X25519", "Rahasia bersama"],
    ],
    cases: [
      ["M-Banking & HTTPS", "Sesi TLS memakai X25519 untuk kesepakatan kunci lalu AES-GCM untuk data."],
      ["WhatsApp E2EE", "Protokol Signal menggabungkan ECC untuk kesepakatan dan cipher simetris untuk pesan."],
      ["Enkripsi disk", "BitLocker dan FileVault mengenkripsi seluruh disk dengan AES memakai kunci perangkat."],
    ],
  },
},
{
  slug: "6-web-security-fundamentals", num: 6, title: "HTTPS/TLS, Token JWT, & Keamanan Web Dasar",
  short: "Bagaimana browser tahu server asli, dan bagaimana token login membuktikan siapa kamu tanpa kata sandi tiap klik.",
  minutes: 12, level: "Menengah", accent: "#7DD3FC",
  steps: [
    { title: "HTTP polos bisa disadap", body: "Di Wi-Fi publik, HTTP biasa terbaca siapa pun di jaringan. HTTPS membungkusnya dengan TLS agar terenkripsi dan terautentikasi.", input: "HTTP", process: "tanpa TLS", output: "tersadap" },
    { title: "Sertifikat membuktikan identitas", body: "Server menunjukkan sertifikat berisi kunci publiknya, ditandatangani Certificate Authority yang dipercaya browser.", input: "sertifikat", process: "verifikasi CA", output: "server asli" },
    { title: "Handshake menyepakati kunci sesi", body: "TLS 1.3 memakai X25519 untuk rahasia bersama, lalu semua data mengalir terenkripsi AES-GCM atau ChaCha20-Poly1305.", input: "ClientHello", process: "X25519 + AEAD", output: "kanal aman" },
    { title: "JWT: kartu identitas bertanda tangan", body: "Setelah login, server memberi JWT berisi header, payload (klaim seperti nama dan peran), dan signature. Browser membawanya di tiap permintaan.", input: "login sukses", process: "server menandatangani", output: "JWT" },
    { title: "Mengubah payload membatalkan tanda tangan", body: "Payload JWT hanya di-Base64, bukan dienkripsi — bisa dibaca siapa pun. Tetapi mengubah isinya membuat signature tidak cocok dan server menolak.", input: "role diubah admin", process: "cek signature", output: "ditolak" },
  ],
  article: {
    sejarah: [
      "SSL diciptakan Netscape pada 1994 untuk mengamankan belanja online; setelah beberapa generasi, ia distandarkan menjadi TLS, dan TLS 1.3 (2018) memangkas handshake menjadi satu putaran perjalanan.",
      "JWT distandarkan sebagai RFC 7519 pada 2015, lahir dari kebutuhan API dan aplikasi mobile yang tidak menyimpan sesi di server untuk setiap pengguna.",
    ],
    mekanisme: [
      "Dua pertanyaan berbeda dijawab dua mekanisme: TLS menjawab 'apakah aku bicara dengan server asli secara privat?', JWT menjawab 'siapa pengguna yang membawa permintaan ini?'.",
      "Di playground, payload bisa diubah menjadi admin. Signature demo dihitung ulang dari isi token; ketidakcocokan memicu penolakan — persis yang dilakukan server sungguhan dengan kunci rahasianya.",
    ],
    flow: [
      ["Browser", "TLS 1.3 handshake", "Kanal terenkripsi"],
      ["Login benar", "Server membuat JWT", "Header.Payload.Signature"],
      ["Payload diubah", "Signature tidak cocok", "401 ditolak"],
    ],
    cases: [
      ["Login web & aplikasi", "Token sesi membuatmu tetap login tanpa mengirim kata sandi di setiap halaman."],
      ["Wi-Fi kafe", "HTTPS membuat penyadap hanya melihat ciphertext, bukan isi halaman atau kata sandi."],
      ["API antar-layanan", "JWT membawa klaim peran dan masa berlaku yang diverifikasi tiap layanan."],
    ],
  },
},
];

export const bySlug = (slug: string) => chapters.find((c) => c.slug === slug);
