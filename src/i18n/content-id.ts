import type { SkillGroupId } from "@/lib/content";

/**
 * Indonesian overrides for the content in `src/lib/content.ts` and
 * `src/lib/gallery.ts`. Only display copy is translated: slugs, tags, stack
 * names, ids and the `S.Tr.Kom.` period stay untouched so filtering, pill ids
 * and the credential icon keep working in both languages.
 */

export const profileId = {
  title: "Engineer Informatika Terapan & Data Scientist Bersertifikat BNSP",
  resumeTitle: "Quality Assurance & Fullstack Developer",
  qaTitle:
    "QA Manual Tester | Pengujian Fungsional & Regresi | Dokumentasi Defect",
  availability: "Terbuka untuk peran QA Manual Testing & Front-End",
  headline:
    "Mengubah Alur Kerja & Data yang Rumit menjadi Antarmuka yang Mulus",
  bio: "Hai, saya Firli Satriya Putri, S.Tr.Kom. Lulusan Informatika Terapan Universitas Airlangga dan Data Scientist Bersertifikat BNSP. Berpengalaman merombak antarmuka HRIS enterprise serta mengirim fitur baru di BASARNAS, juga berkontribusi pada desain UI/UX dan operasi kualitas data di Telkom Indonesia.",
  summary:
    "Lulusan Teknik Informatika Universitas Airlangga (S.Tr.Kom, IPK 3,43/4,00) dengan pengalaman langsung di desain UI/UX, pengembangan web front-end, operasi data AI, dan koordinasi program lapangan berskala besar. Rekam jejak dalam membangun design system Figma terstandar, mengembangkan aplikasi web responsif (React.js, TypeScript, Tailwind CSS, WebRTC), menjalankan anotasi ground truth dan penjaminan kualitas model, serta memimpin operasi digital lintas pemangku kepentingan.",
  qaSummary:
    "Lulusan Informatika Terapan Universitas Airlangga (S.Tr.Kom, IPK 3,43/4,00) dengan pengalaman kerja kualitas pada aplikasi web dan sistem AI. Menempuh mata kuliah Pengujian Perangkat Lunak yang mencakup SDLC/STLC, perancangan skenario dan test case, serta pelaporan defect; memvalidasi keluaran model OCR dan CCTV terhadap benchmark manual di Telkom Indonesia; serta memverifikasi fitur absensi QR dan pengajuan cuti secara manual sebelum handoff di BASARNAS. Mendokumentasikan defect yang dapat direproduksi lengkap dengan severity dan priority, melakukan retest atas perbaikan, lalu menjalankan ulang suite regresi sebelum menyatakan build selesai.",
  degree: "Sarjana Terapan Teknik Informatika",
  coursework:
    "Pengujian Perangkat Lunak (manual testing — perancangan skenario & test case, STLC, pelaporan defect) · Rekayasa Perangkat Lunak · Sistem Basis Data · Interaksi Manusia dan Komputer",
  languages: [
    "Bahasa Indonesia (Penutur asli)",
    "Inggris (Menengah — Mahir dalam konteks kerja)",
  ],
} as const;

export const navLabelsId: Record<string, string> = {
  "/#works": "Karya",
  "/#systems": "Sistem",
  "/#skills": "Keahlian",
  "/gallery": "Galeri",
  "/#contact": "Kontak",
};

type ProjectCopy = {
  title: string;
  org: string;
  tagline: string;
  summary: string;
  role: string;
  metrics: { label: string; value: string }[];
  coverAlt: string;
  /** Résumé copy: period plus scannable outcome lines. */
  resume: { period: string; bullets: string[] };
};

export const projectCopyId: Record<string, ProjectCopy> = {
  "telkom-internship": {
    title: "Desain UI/UX & Operasi Data AI — Magang",
    org: "Telkom Indonesia · BigBox",
    tagline: "Dashboard eksekutif, ground truth beranotasi, dan QA model",
    summary:
      "Berkontribusi pada desain antarmuka produk sekaligus penjaminan kualitas sistem AI di berbagai inisiatif enterprise dan sektor publik. Merancang dashboard eksekutif high-fidelity di Figma dengan design system terstandar, mengkurasi dataset ground truth melalui anotasi bounding box manual di Roboflow, dan memvalidasi akurasi model computer vision berbasis OCR serta CCTV terhadap benchmark manual.",
    role: "Desain UI/UX & Operasi Data AI",
    metrics: [
      { label: "Periode", value: "Sept–Des" },
      { label: "Disiplin", value: "UI/UX · AI" },
      { label: "Organisasi", value: "BigBox" },
    ],
    coverAlt:
      "Karya sampul untuk magang Telkom Indonesia BigBox: logo Telkom dan BigBox berdampingan, sketsa dashboard eksekutif, dan frame CCTV dengan anotasi bounding box.",
    resume: {
      period: "Sep – Des 2025",
      bullets: [
        "Merancang dashboard eksekutif high-fidelity di Figma dengan design system terstandar.",
        "Mengkurasi dataset ground truth lewat anotasi bounding box manual di Roboflow.",
        "Memvalidasi model computer vision OCR dan CCTV terhadap benchmark manual untuk mengukur akurasi nyata.",
      ],
    },
  },
  "dss-mlbb": {
    title: "Sistem Pendukung Keputusan — Pemilihan Hero MLBB",
    org: "Riset Terapan",
    tagline: "Mesin rekomendasi AHP + SAW untuk 132 hero",
    summary:
      "Platform pengambilan keputusan multi-kriteria yang menilai dan memeringkat seluruh 132 hero Mobile Legends berdasarkan kriteria pemain berbobot. Lapisan AHP menurunkan bobot kriteria dari perbandingan berpasangan, SAW menormalisasi dan mengagregasi matriks, lalu API Flask mengalirkan rekomendasi berperingkat langsung ke antarmuka responsif yang dirancang untuk kecepatan saat pertandingan.",
    role: "Full-Stack · Perancangan Algoritma",
    metrics: [
      { label: "Hero dinilai", value: "132" },
      { label: "Kriteria", value: "7" },
      { label: "Algoritma", value: "AHP · SAW" },
    ],
    coverAlt:
      "Pratinjau tangkapan layar sistem pendukung keputusan pemilihan hero MLBB beserta antarmuka peringkatnya.",
    resume: {
      period: "2025",
      bullets: [
        "Membangun mesin rekomendasi AHP + SAW yang menilai dan memeringkat seluruh 132 hero Mobile Legends.",
        "Menurunkan bobot kriteria dari perbandingan berpasangan dan memeriksanya dengan consistency ratio.",
        "Mengalirkan hasil peringkat dari API Flask ke antarmuka responsif yang cepat dipakai saat bertanding.",
      ],
    },
  },
  maccessoris: {
    title: "MAccessoris",
    org: "Toko Online",
    tagline: "Katalog toko rapi dengan penemuan terfilter dan checkout cepat",
    summary:
      "Toko online yang sengaja dibuat tenang: filter katalog tetap responsif seiring pertumbuhan inventaris, dan alur checkout dipangkas seminimal mungkin sehingga menjelajah berubah menjadi membeli tanpa friksi.",
    role: "Front-End & UI/UX",
    metrics: [
      { label: "Langkah checkout", value: "3" },
      { label: "Fokus", value: "Kecepatan" },
      { label: "Tipe", value: "Toko" },
    ],
    coverAlt:
      "Pratinjau tangkapan layar etalase MAccessoris yang menampilkan katalog produknya.",
    resume: {
      period: "2023",
      bullets: [
        "Membangun katalog dengan filter yang tetap responsif seiring pertumbuhan inventaris.",
        "Memangkas checkout jadi tiga langkah agar menjelajah berubah jadi membeli tanpa friksi.",
      ],
    },
  },
  firelle: {
    title: "FIRELLE — Sistem Point of Sale",
    org: "FIRELLE",
    tagline: "Sistem point-of-sale butik dengan login demo langsung",
    summary:
      "FIRELLE adalah sistem point-of-sale berbasis web untuk ritel butik: manajemen produk, checkout, dan catatan transaksi dalam satu tempat. Demo langsung tertaut dari kartu ini, dan sistemnya dilengkapi mode demo yang berjalan dengan data contoh di browser, jadi seluruh alur bisa dijelajahi tanpa akun.",
    role: "Pengembang Sistem",
    metrics: [
      { label: "Produk", value: "FIRELLE" },
      { label: "Tipe", value: "POS" },
      { label: "Demo", value: "Langsung" },
    ],
    coverAlt:
      "Pratinjau tangkapan layar halaman login point-of-sale FIRELLE.",
    resume: {
      period: "2026",
      bullets: [
        "Membangun point-of-sale butik yang menyatukan manajemen produk, checkout, dan catatan transaksi.",
        "Menyertakan mode demo di browser agar seluruh alur bisa dicoba tanpa akun.",
      ],
    },
  },
  "photobooth-remote": {
    title: "Photobooth Remote — Photo Booth WebRTC",
    org: "Proyek Pribadi",
    tagline: "Strip photobooth virtual untuk 2–4 orang di kota berbeda",
    summary:
      "Ruang photobooth di browser yang bisa dimasuki lewat tautan dan kode 6 digit — tanpa instalasi, tanpa login. Setiap tamu menyalurkan kameranya, hitung mundur tersinkron memicu semua rana di frame yang sama, dan strip dikomposisi secara lokal di GPU sebelum tersimpan sebagai PNG resolusi tinggi, MP4 boomerang, atau serah-terima QR ke ponsel.",
    role: "Front-End & Web Real-Time",
    metrics: [
      { label: "Peserta", value: "2–4" },
      { label: "Sinkron capture", value: "< 50 ms" },
      { label: "Frame", value: "10" },
    ],
    coverAlt:
      "Pratinjau tangkapan layar landing page Photobooth Remote untuk photo booth WebRTC-nya.",
    resume: {
      period: "2026",
      bullets: [
        "Membangun ruang photobooth WebRTC yang bisa dimasuki lewat tautan dan kode 6 digit, tanpa instalasi atau login.",
        "Memicu semua rana di frame yang sama lewat hitung mundur terkalibrasi jam, lalu mengomposisi strip di GPU menjadi PNG atau MP4 boomerang.",
      ],
    },
  },
  "basarnas-bhris": {
    title: "BHRIS — Absensi QR & Pengajuan Cuti",
    org: "BASARNAS Surabaya · Juanda",
    tagline:
      "Dua fitur HRIS internal, dirancang di Figma lalu dikirim sebagai kode",
    summary:
      "Merancang dan mengembangkan dua fitur inti baru untuk situs BHRIS di BASARNAS Surabaya — Absensi Rapat berbasis QR Code dan Sistem Pengajuan Cuti — untuk memangkas langkah manual dalam administrasi staf internal. Kedua fitur dimulai sebagai prototipe Figma interaktif end-to-end, lalu menjadi komponen web responsif yang rapi dan konsisten di berbagai perangkat.",
    role: "Desain UI/UX & Front-End",
    metrics: [
      { label: "Fitur dikirim", value: "2" },
      { label: "Lokasi", value: "Juanda" },
      { label: "Organisasi", value: "BASARNAS" },
    ],
    coverAlt:
      "Karya sampul untuk magang BHRIS BASARNAS Surabaya: lambang BASARNAS di samping panel absensi QR dan formulir pengajuan cuti.",
    resume: {
      period: "Mar – Jul 2026",
      bullets: [
        "Merancang dan mengembangkan dua fitur inti BHRIS — Absensi Rapat QR Code dan Sistem Pengajuan Cuti — untuk memangkas langkah manual administrasi staf internal.",
        "Keduanya dimulai sebagai prototipe Figma interaktif end-to-end, lalu dikirim sebagai komponen web responsif yang konsisten di berbagai perangkat.",
        "Menggantikan tanda tangan kertas dan pengajuan cuti lewat utas email dengan alur satu ketukan yang dapat diaudit.",
      ],
    },
  },
  "qa-manual-testing": {
    title: "QA Manual Testing — FIRELLE POS",
    org: "Portofolio QA Mandiri",
    tagline: "Test plan, 54 test case, dan 9 defect atas POS yang live",
    summary:
      "Project QA manual testing yang dibangun di atas FIRELLE, sistem point-of-sale butik yang saya kembangkan sendiri dan demo live-nya masih berjalan. Requirement dipecah menjadi skenario pengujian, dieksekusi kasus per kasus di Chrome, Firefox, dan Edge, lalu setiap kegagalan dicatat dengan langkah reproduksi, severity, dan priority sebelum di-retest setelah perbaikan dan disapu ulang dalam pass regresi.",
    role: "QA Manual Tester",
    metrics: [
      { label: "Test case", value: "54" },
      { label: "Defect dicatat", value: "9" },
      { label: "Pass rate", value: "87%" },
    ],
    coverAlt:
      "Karya sampul project QA manual testing: lembar test case berdampingan dengan kartu defect dan bilah pass rate.",
    resume: {
      period: "2026",
      bullets: [
        "Menyusun test plan dan 54 test case manual di 6 area fungsional sebuah sistem point-of-sale yang live.",
        "Mencatat 9 defect dengan langkah reproduksi, severity, dan priority, lalu me-retest setiap perbaikan dan menjalankan suite regresi sebelum sign-off.",
        "Melaporkan ringkasan berisi pass rate, defect density, dan catatan risiko terbuka per rilis.",
      ],
    },
  },
};

/** Keyed by the system icon, which is unique per entry. */
export const systemCopyId: Record<string, { title: string; detail: string }> = {
  defect: {
    title: "Loop defect yang dapat diaudit",
    detail:
      "Setiap defect membawa langkah reproduksi, ekspektasi versus aktual, severity, dan priority. Perbaikan baru ditutup setelah retest, dan seluruh suite 54 kasus disapu ulang sebelum build dinyatakan selesai.",
  },
  testcase: {
    title: "Test case sebelum test run",
    detail:
      "Requirement dipecah menjadi skenario lebih dulu, lalu menjadi kasus dengan precondition yang eksplisit. Kasus batas dan kasus negatif ditulis berdampingan dengan happy path, sehingga run yang lulus benar-benar bermakna.",
  },
  algorithm: {
    title: "Peringkat AHP → SAW yang dapat diaudit",
    detail:
      "Matriks perbandingan berpasangan, pemeriksaan consistency ratio, lalu peringkat weighted-sum. Setiap bobot bisa dilacak ke penilaian yang dinyatakan, sehingga DSS di balik pemilih hero MLBB dapat mempertanggungjawabkan keluarannya.",
  },
  flow: {
    title: "Checkout tanpa friksi",
    detail:
      "Filter katalog yang tetap responsif seiring pertumbuhan inventaris, dan alur pembelian yang dipangkas jadi tiga langkah — pola yang sama dibawa dari etalase MAccessoris ke POS FIRELLE.",
  },
  store: {
    title: "Operasi toko & POS",
    detail:
      "Produk, checkout, dan catatan transaksi tersimpan di satu tempat alih-alih tersebar di spreadsheet, dengan mode demo di sisi browser agar sistem bisa dicoba sebelum ada data yang disimpan.",
  },
  scan: {
    title: "Loop kualitas ground truth",
    detail:
      "Anotasi bounding box di Roboflow, lalu keluaran model OCR dan CCTV diperiksa terhadap benchmark manual — akurasi diukur pada rekaman nyata, bukan diasumsikan dari validation split.",
  },
  capture: {
    title: "Pipeline capture real-time",
    detail:
      "Ruang peer-to-peer WebRTC dengan hitung mundur terkalibrasi jam, sehingga setiap rana memicu di frame yang sama — lalu strip dikomposisi di GPU menjadi PNG atau MP4 boomerang.",
  },
  qr: {
    title: "Alur admin scan-to-verify",
    detail:
      "Absensi rapat QR yang menggantikan tanda tangan kertas dengan satu ketukan dan timestamp yang dapat diaudit, plus alur pengajuan cuti yang melewati persetujuan alih-alih utas email — keduanya diprototipekan end-to-end di Figma sebelum dikirim sebagai komponen responsif.",
  },
};

export const skillGroupCopyId: Record<
  SkillGroupId,
  { label: string; blurb: string }
> = {
  qa: {
    label: "QA & Testing",
    blurb: "Pengujian manual yang berakhir pada jejak defect yang dapat diaudit",
  },
  frontend: {
    label: "Front-End",
    blurb: "Antarmuka yang tetap cepat dengan data nyata",
  },
  uiux: {
    label: "UI/UX",
    blurb: "Design system yang bertahan saat handoff",
  },
  data: {
    label: "Data & AI",
    blurb: "Algoritma yang bisa mempertanggungjawabkan peringkatnya",
  },
  database: {
    label: "Basis Data & Tools",
    blurb: "Pilihan skema yang menjaga query tetap jujur",
  },
  cert: {
    label: "Sertifikasi",
    blurb: "Terverifikasi oleh badan standar nasional",
  },
};

/** Positional: matches the order in `certifications`. */
export const certificationCopyId = [
  {
    name: "BNSP Certified Associate Data Scientist",
    issuer: "Badan Nasional Sertifikasi Profesi",
  },
  {
    name: "Sarjana Terapan Teknik Informatika",
    issuer: "Universitas Airlangga",
  },
];

/** Positional: matches the order in `committees`. */
export const committeesId = [
  {
    title: "Operasi Lapangan & Registrasi Digital",
    org: "Badan Gizi Nasional · Surabaya",
    detail:
      "Mengelola operasi lapangan, mengawasi registrasi digital lewat situs web, dan mengoordinasikan alur konsultasi untuk kelompok peserta berskala besar dalam program penyuluhan gizi Badan Gizi Nasional, melibatkan pemangku kepentingan di tingkat daerah dan desa.",
  },
  {
    title: "Pelatihan Associate Data Scientist",
    org: "Kementerian Komunikasi Digital · Surabaya",
    detail:
      "Menyelesaikan program Associate Data Scientist yang berfokus pada infrastruktur digital, literasi media, dan transformasi digital nasional; meraih Sertifikat Kompetensi Data Science (BNSP Certified Associate Data Scientist, 2025–2028) yang mencakup analisis data, machine learning, dan pemecahan masalah berbasis data.",
  },
  {
    title: "Program Pertukaran Mahasiswa",
    org: "Universiti Teknologi MARA (UiTM) Kedah, Malaysia",
    detail:
      "Terpilih sebagai perwakilan mahasiswa dalam program pertukaran dua pekan di UiTM Kedah, mempelajari IoT, perpustakaan digital, dan sistem cerdas sekaligus memperkuat komunikasi lintas budaya dan adaptabilitas.",
  },
  {
    title: "Staf Publikasi & Dokumentasi",
    org: "Airlangga E-Sports Championships x PIMNAS",
    detail:
      "Membuat konten visual, branding acara, dan materi promosi untuk meningkatkan keterlibatan audiens sambil menjaga identitas visual yang koheren di seluruh platform media.",
  },
  {
    title: "Koordinator Hubungan Masyarakat",
    org: "PUBG Mobile Campus Cup",
    detail:
      "Mengelola komunikasi antara acara dan audiensnya, menangani outreach media, dan menjalankan kampanye promosi.",
  },
  {
    title: "Presenter Riset",
    org: "Konferensi Nasional Vokasi",
    detail:
      "Mempresentasikan riset berjudul “Pendekatan Nutrisi untuk Pemulihan Hipertensi melalui Rekomendasi Konsumsi Makanan dengan Metode K-Means Clustering dan Decision Tree”.",
  },
  {
    title: "Staf Hubungan Masyarakat",
    org: "Airlangga E-Sports League x GoPay",
    detail:
      "Mengelola komunikasi acara, berkoordinasi dengan mitra dan peserta, serta mendorong promosi acara di berbagai kanal media.",
  },
  {
    title: "Staf Hubungan Masyarakat & Pengelolaan Web",
    org: "UKM E-Sports UNAIR",
    detail:
      "Mengawasi strategi komunikasi, mengelola kemitraan, dan mempromosikan acara komunitas; merawat situs resmi UNAIR Esports agar kontennya mutakhir, koheren secara visual, dan mudah ditemukan.",
  },
  {
    title: "Jaringan IT — Sistem Operasi",
    org: "Cisco Networking Academy",
    detail:
      "Menyelesaikan program Cisco Networking Academy di bidang Jaringan IT dan meraih sertifikat atas penyelesaian kursus Sistem Operasi dalam lima bulan.",
  },
  {
    title: "Staf Sekretariat",
    org: "HIMTI GOIN 2023",
    detail:
      "Menangani tugas administrasi, mengoordinasikan dokumentasi acara, dan mendukung kelancaran eksekusi logistik di seluruh tim acara.",
  },
  {
    title: "Staf Acara — Master of Ceremonies",
    org: "Inisialisasi 2023",
    detail:
      "Memandu jalannya acara, menjaga keterlibatan audiens, dan memastikan program berjalan lancar lewat public speaking serta adaptasi real-time.",
  },
];

export const pipelineStepsId = [
  "berpasangan",
  "konsistensi",
  "bobot",
  "peringkat SAW",
];

export const galleryCopyId: Record<
  string,
  { title: string; kind: string; note: string; alt: string }
> = {
  "aec-lanyard": {
    title: "Lanyard AEC",
    kind: "Identitas acara",
    note: "Karya tali lanyard untuk PIMNAS × Airlangga E-Sports Championship. Logo partner, lockup acara, dan pita neon yang tetap terbaca saat dikenakan.",
    alt: "Dua tali lanyard di atas latar neon buram, membawa logo PUBG Mobile, PIMNAS 37, Mobile Legends, dan AEC di sekitar judul acara.",
  },
  "aec-open-recruitment": {
    title: "Rekrutmen Terbuka",
    kind: "Poster kampanye",
    note: "Perpanjangan rekrutmen staf AEC: linimasa, daftar divisi, dan serah-terima QR dalam satu bingkai potret sehingga tidak perlu slide kedua.",
    alt: "Poster rekrutmen potret dengan segitiga neon, linimasa tiga langkah, dan daftar divisi dua kolom.",
  },
  "aec-certificate": {
    title: "Sertifikat AEC",
    kind: "Cetak",
    note: "Sertifikat peserta dan kepanitiaan, dibingkai warna navy dan emas acara dengan strip partner yang tetap terbaca di ukuran cetak.",
    alt: "Sertifikat lanskap dengan sudut geometris emas, strip logo partner, dan nama penerima dalam huruf tebal.",
  },
  "aec-winner-mlbb": {
    title: "Papan Juara — MLBB",
    kind: "Visual penghargaan",
    note: "Papan juara pertama untuk bracket Mobile Legends: satu baris teks yang cukup besar untuk dibaca dari belakang venue.",
    alt: "Papan juara geometris ungu dan biru bertuliskan Juara 1, kategori Mobile Legends Bang Bang.",
  },
  "aec-winner-pubg": {
    title: "Papan Juara — PUBG",
    kind: "Visual penghargaan",
    note: "Padanan untuk PUBG Mobile. Lockup dan skala huruf sama, tanda cahaya berbeda, sehingga kedua panggung tetap terasa satu acara.",
    alt: "Papan juara biru dan magenta bertuliskan Juara 1, kategori PUBG Mobile.",
  },
  "hero-ranking": {
    title: "Studi Peringkat Hero",
    kind: "Visual data",
    note: "Skor berbobot dari satu jalur AHP → SAW, digambar sebagai tangga menurun agar rekomendasi terbaca sebelum angka-angka.",
    alt: "Poster bergaya cetak dengan grafik batang menurun dan diagram orbit.",
  },
  "scan-station": {
    title: "Stasiun Pindai",
    kind: "Antarmuka",
    note: "Pass absensi QR untuk BHRIS. Satu target, satu ketukan, satu timestamp yang dapat diaudit, menggantikan tanda tangan kertas.",
    alt: "Panel terbalik dengan kode QR bergaya, garis pindai, dan lencana check-in terverifikasi.",
  },
  "token-sheet": {
    title: "Lembar Token",
    kind: "Design system",
    note: "Swatch, skala huruf, dan langkah spacing didokumentasikan sekali, sehingga handoff berhenti melenceng antara Figma dan kode.",
    alt: "Lembar token desain dengan kisi swatch abu-abu, spesimen Aa besar, dan baris langkah spacing.",
  },
  "city-grid": {
    title: "Kisi Kota",
    kind: "Monitoring",
    note: "Draf dashboard pengawasan: grafik skyline dan strip node untuk pemantauan operasional langsung.",
    alt: "Studi dashboard terbalik dengan menara grafik batang, garis sinyal, dan strip aktivitas.",
  },
  "storefront-draft": {
    title: "Draf Etalase",
    kind: "Toko",
    note: "Tile katalog dan checkout tiga langkah, dipangkas sampai hanya alur membeli yang tersisa.",
    alt: "Studi tata letak etalase dengan dua kolom tile produk dan bilah checkout solid.",
  },
  "ring-study": {
    title: "Studi Cincin",
    kind: "Katalog",
    note: "Chip filter di atas satu produk. Kontras tenang agar inventaris yang berbicara.",
    alt: "Studi filter katalog dengan chip pil, ilustrasi cincin besar di panel berarsir, dan dua kartu hasil.",
  },
  consistency: {
    title: "Rasio Konsistensi",
    kind: "Visual data",
    note: "Matriks berpasangan di balik setiap bobot AHP, bersanding dengan rasio yang membuktikan perbandingannya konsisten.",
    alt: "Grafik matriks persegi dengan diagonal disorot dan consistency ratio 0,042 berukuran besar.",
  },
  "approval-flow": {
    title: "Alur Persetujuan",
    kind: "Alur kerja",
    note: "Pengajuan cuti digambar sebagai state, bukan kertas: ajukan, tinjau, setujui, atau kembalikan untuk revisi.",
    alt: "Diagram alur persetujuan horizontal dengan empat node dan cabang penolakan yang jatuh ke bawah.",
  },
  "zero-g-orbit": {
    title: "Orbit Zero-G",
    kind: "Eksperimen",
    note: "Studi gravitasi mati untuk arena keahlian. Semuanya melayang, tidak ada yang menetap.",
    alt: "Cincin orbit konsentris di sekitar inti solid dengan titik partikel tersebar.",
  },
  "type-and-grid": {
    title: "Tipografi & Kisi",
    kind: "Poster",
    note: "Spesimen yang memainkan ketebalan huruf melawan kisi dua belas kolom, digambar untuk cetak, bukan untuk feed.",
    alt: "Poster tipografi terbalik dengan huruf FK besar, garis aturan, dan batang teks bertumpuk.",
  },
};

/**
 * Indonesian copy for the manual QA testing project at /qa. Keyed by id so the
 * page and the source data can never fall out of order.
 */
type QaScenarioCopyId = {
  label?: string;
  detail?: string;
};

type QaCaseCopyId = {
  title?: string;
  preconditions?: string;
  steps?: string[];
  expected?: string;
  actual?: string;
};

export const qaCopyId = {
  metrics: {
    "Test cases executed": {
      label: "Test case dieksekusi",
      hint: "6 area fungsional",
    },
    "Passed on first run": {
      label: "Lulus pada run pertama",
      hint: "Pass rate 87%",
    },
    "Defects logged": {
      label: "Defect dicatat",
      hint: "7 diperbaiki · 2 terbuka",
    },
    "Browsers covered": {
      label: "Browser tercakup",
      hint: "Chrome · Firefox · Edge",
    },
  } as Record<string, { label: string; hint: string }>,
  phases: {
    analysis: {
      label: "Analisis requirement",
      artefact: "requirement → kriteria yang dapat diuji",
    },
    scenario: { label: "Skenario pengujian", artefact: "TS-01 … TS-06" },
    case: {
      label: "Perancangan test case",
      artefact: "54 kasus dengan precondition",
    },
    execution: { label: "Eksekusi", artefact: "run log per build" },
    defect: { label: "Pelaporan defect", artefact: "DEF-01 … DEF-09" },
    retest: { label: "Retest", artefact: "perbaikan terverifikasi atau dibuka lagi" },
    regression: { label: "Regresi", artefact: "sapu ulang seluruh 54 kasus" },
    report: { label: "Laporan ringkasan", artefact: "pass rate · risiko terbuka" },
  } as Record<string, { label: string; artefact?: string }>,
  scenarios: {
    "TS-01": {
      label: "Autentikasi & sesi",
      detail:
        "Kredensial valid, tidak valid, dan kosong; akun demo terkunci; sesi kedaluwarsa setelah 30 menit menganggur; logout menghapus token tersimpan. Sesi kedaluwarsa sempat gagal tanpa pesan (DEF-07).",
    },
    "TS-02": {
      label: "Manajemen produk",
      detail:
        "Buat, ubah, dan arsipkan produk; field wajib; penolakan SKU duplikat; batas ukuran gambar; produk terarsip keluar dari katalog. Batas gambar awalnya tidak ditegakkan (DEF-05).",
    },
    "TS-03": {
      label: "Katalog & pencarian",
      detail:
        "Pencarian kata kunci, keadaan hasil kosong, batas filter harga. Pencarian masih menampilkan produk terhapus sampai halaman dimuat ulang (DEF-02).",
    },
    "TS-04": {
      label: "Keranjang & checkout",
      detail:
        "Tambah dan hapus item, batas kuantitas (0, 1, stok maksimum), penerapan diskon, alur tiga langkah, navigasi mundur mempertahankan keranjang. DEF-01 diperbaiki, DEF-03 masih terbuka.",
    },
    "TS-05": {
      label: "Catatan transaksi",
      detail:
        "Checkout yang selesai muncul satu kali di daftar catatan dengan nominal yang benar-benar ditagih; batas filter tanggal di tengah malam. Filter tanggal melewatkan catatan hari ini (DEF-06).",
    },
    "TS-06": {
      label: "Validasi input",
      detail:
        "Field numerik menolak huruf dan nilai negatif; string melebihi panjang terpotong tanpa merusak tata letak; teks galat tampil di samping field.",
    },
  } as Record<string, QaScenarioCopyId>,
  cases: {
    "TC-04-02": {
      title: "Kuantitas tidak boleh turun ke nol",
      preconditions:
        "Sudah masuk ke akun demo dengan satu item di keranjang.",
      steps: [
        "Buka keranjang dan fokuskan field kuantitas item pertama.",
        "Kosongkan nilainya lalu ketik 0.",
        "Konfirmasi keranjang.",
      ],
      expected:
        "Field menolak 0 dan menampilkan “Kuantitas minimum 1”; keranjang tetap berisi satu unit.",
      actual:
        "Run pertama menerima 0 dan menyimpan transaksi bernilai nol (DEF-01). Setelah perbaikan, retest menolak 0 dan mempertahankan satu unit.",
    },
    "TC-03-05": {
      title: "Produk terarsip keluar dari hasil pencarian",
      preconditions:
        "Ada produk bernama “Tote Bag” yang terdaftar di pencarian.",
      steps: [
        "Arsipkan “Tote Bag” dari manajemen produk.",
        "Kembali ke katalog tanpa memuat ulang halaman.",
        "Cari “tote”.",
      ],
      expected: "Daftar hasil kosong dan keadaan kosong ditampilkan.",
      actual:
        "Produk terarsip tetap ada di daftar sampai halaman dimuat ulang (DEF-02).",
    },
    "TC-04-07": {
      title: "Diskon bertahan setelah kuantitas diubah",
      preconditions: "Diskon keranjang 10% sudah diterapkan pada dua item.",
      steps: [
        "Naikkan kuantitas item pertama menjadi 3.",
        "Baca total pesanan.",
        "Bandingkan dengan perhitungan manual.",
      ],
      expected: "Diskon dihitung ulang atas subtotal baru.",
      actual:
        "Total mengabaikan diskon setelah kuantitas diubah (DEF-03, masih terbuka).",
    },
    "TC-05-01": {
      title: "Checkout selesai muncul tepat satu kali",
      preconditions: "Daftar transaksi masih kosong.",
      steps: [
        "Selesaikan checkout untuk satu item.",
        "Buka catatan transaksi.",
        "Muat ulang halaman.",
      ],
      expected: "Satu catatan, dengan nominal yang ditagih.",
      actual: "Satu catatan, nominal benar, tidak ada duplikat setelah muat ulang.",
    },
    "TC-02-06": {
      title: "SKU duplikat ditolak dengan pesan yang terbaca",
      preconditions: "Sudah ada produk dengan SKU “TOTE-01”.",
      steps: [
        "Buka manajemen produk dan mulai produk baru.",
        "Isi semua field wajib, lalu setel SKU ke “TOTE-01”.",
        "Simpan dan baca galat yang muncul.",
      ],
      expected:
        "Penyimpanan ditolak dan pesan level-field menyebut SKU yang berkonflik.",
      actual:
        "Ditolak pada run pertama dengan pesan menempel di field SKU; tidak ada baris duplikat yang masuk katalog.",
    },
    "TC-01-05": {
      title: "Sesi menganggur kedaluwarsa dan kembali ke login",
      preconditions: "Sudah masuk ke akun demo pada build normal.",
      steps: [
        "Biarkan tab tanpa aktivitas selama 31 menit.",
        "Klik salah satu menu.",
        "Periksa alamat dan halaman yang tampil.",
      ],
      expected:
        "Aplikasi mengarahkan ke login dengan pemberitahuan “sesi berakhir”, bukan gagal diam-diam.",
      actual:
        "Run pertama tetap di halaman dan melempar galat generik (DEF-07). Setelah perbaikan, retest mengarahkan dengan pemberitahuan.",
    },
  } as Record<string, QaCaseCopyId>,
  defects: {
    "DEF-01": {
      title:
        "Checkout menerima kuantitas 0 dan menyimpan transaksi bernilai nol",
      steps: [
        "Tambahkan produk apa pun ke keranjang.",
        "Setel kuantitasnya menjadi 0 di field keranjang.",
        "Tekan “Konfirmasi pembayaran”.",
      ],
      expected: "Kuantitas ditolak sebelum transaksi ditulis.",
      actual:
        "Transaksi bertotal 0 tertulis di catatan; diperbaiki dengan membatasi input minimal 1 dan diverifikasi lewat run retest TS-04.",
    },
    "DEF-02": {
      title:
        "Produk terarsip masih muncul di pencarian sampai halaman dimuat ulang",
      steps: [
        "Arsipkan produk yang sedang tampil di katalog.",
        "Kembali ke katalog tanpa memuat ulang.",
        "Cari nama produk tersebut.",
      ],
      expected: "Produk terarsip langsung hilang dari hasil.",
      actual:
        "Cache daftar masih menyajikan item terarsip; diperbaiki dengan membatalkan cache katalog saat arsip, lalu di-retest.",
    },
    "DEF-03": {
      title: "Total keranjang mengabaikan diskon setelah kuantitas diubah",
      steps: [
        "Terapkan diskon keranjang 10%.",
        "Ubah kuantitas item mana pun.",
        "Bandingkan total dengan perhitungan manual.",
      ],
      expected: "Diskon diterapkan ulang pada subtotal baru.",
      actual:
        "Subtotal berdiskon dihitung sekali dan tidak dihitung ulang. Dilaporkan dengan perhitungannya, diteruskan ke developer, menunggu build untuk di-retest.",
    },
    "DEF-04": {
      title: "Kolom telepon menerima huruf di keyboard ponsel",
      steps: [
        "Buka checkout pada 390×844.",
        "Fokuskan field telepon.",
        "Ketik “abc123”.",
      ],
      expected: "Huruf ditolak atau dibuang sebelum disimpan.",
      actual:
        "Nilai tersimpan sebagai “abc123”; diperbaiki dengan input mask, diverifikasi di viewport ponsel Chrome dan Firefox.",
    },
    "DEF-05": {
      title:
        "Gambar produk melebihi batas ukuran tetap diterima dan merusak kartu",
      steps: [
        "Mulai produk baru dan lampirkan gambar 4 MB.",
        "Simpan produk.",
        "Buka katalog dan periksa kartunya.",
      ],
      expected:
        "Unggahan ditolak di atas 2 MB dengan pesan di samping field berkas.",
      actual:
        "Gambar diterima dan kartu meregang jadi tiga kali tingginya; diperbaiki dengan menegakkan batas di sisi klien dan di-retest di ketiga browser.",
    },
    "DEF-06": {
      title: "Transaksi hari ini hilang dari filter tanggal",
      steps: [
        "Selesaikan checkout hari ini.",
        "Buka catatan transaksi dan saring dari hari ini ke hari ini.",
        "Bandingkan daftarnya dengan yang tanpa filter.",
      ],
      expected: "Catatan hari ini ikut masuk hasil filter.",
      actual:
        "Filter membandingkan terhadap tengah malam, sehingga hari berjalan terbuang. Dicatat dengan daftar hasil ekspektasi dan aktual; masih terbuka.",
    },
  } as Record<string, QaCaseCopyId>,
  severity: {
    critical: {
      label: "Kritis",
      detail: "Alur inti terblokir atau data tersimpan dengan nilai salah.",
    },
    major: {
      label: "Mayor",
      detail:
        "Alur selesai tetapi hasilnya salah, atau sebuah fitur tidak dapat dijangkau.",
    },
    minor: {
      label: "Minor",
      detail: "Kosmetik, teks, atau kasus tepi yang punya jalan pintas jelas.",
    },
  } as Record<string, { label: string; detail: string }>,
};

/** Indonesian labels for the QA project's static furniture. */
export const qaCopyLabelsId = {
  environment:
    "Windows 11 · Chrome 128, Firefox 129, Edge 128. Pemeriksaan responsif memakai device toolbar Chrome DevTools pada 390×844, 768×1024, dan 1440×900.",
  scopeIn: [
    "Login, sesi kedaluwarsa, dan logout pada akun demo POS.",
    "Manajemen produk, pencarian katalog, dan checkout tiga langkah.",
    "Aritmetika keranjang: batas kuantitas, diskon, dan batas stok.",
    "Catatan transaksi dan nominal yang benar-benar ditagih.",
    "Validasi input dan teks galat di setiap formulir.",
  ],
  scopeOut: [
    "Pengujian beban, stres, dan performa — tidak ada alat uji dalam cakupan project ini.",
    "Pengujian penetrasi dan tinjauan keamanan apa pun.",
    "Kredensial payment gateway live; checkout hanya diuji dalam mode demo.",
    "Aplikasi native iOS dan Android; FIRELLE dikirim sebagai build web.",
  ],
  tools: [
    "Matriks test case (Google Sheets)",
    "Log defect di papan bergaya Jira",
    "Chrome DevTools",
    "Postman untuk smoke check API",
    "Rekaman layar per defect",
    "Catatan ringkasan rilis",
  ],
};
