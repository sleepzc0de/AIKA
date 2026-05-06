// Mock data for the AIKA prototype

const REGULATIONS = [
  { id: "pp-28-2020", type: "PP", number: "28/2020", title: "Pengelolaan Barang Milik Negara/Daerah", date: "2020-06-09", status: "Berlaku", layer: 1, tags: ["BMN", "induk"], summary: "Peraturan induk yang mengatur pengelolaan BMN/D meliputi perencanaan, pengadaan, penggunaan, pemanfaatan, pengamanan, pemeliharaan, penilaian, pemindahtanganan, pemusnahan, dan penghapusan." },
  { id: "pmk-83-2021", type: "PMK", number: "83/PMK.06/2021", title: "Tata Cara Penghapusan Barang Milik Negara", date: "2021-07-12", status: "Berlaku", layer: 1, tags: ["penghapusan", "BMN"], summary: "Mengatur tata cara penghapusan BMN dari Daftar Barang termasuk akibat sebab kahar (force majeure) seperti bencana alam." },
  { id: "pmk-115-2020", type: "PMK", number: "115/PMK.06/2020", title: "Pemanfaatan Barang Milik Negara", date: "2020-08-21", status: "Berlaku", layer: 1, tags: ["pemanfaatan"], summary: "Mengatur sewa, kerja sama pemanfaatan, bangun guna serah, dan pinjam pakai BMN." },
  { id: "se-12-djkn-2023", type: "SE", number: "SE-12/KN/2023", title: "Penegasan Prosedur Penghapusan BMN Akibat Force Majeure", date: "2023-04-03", status: "Berlaku", layer: 1, tags: ["penghapusan", "force majeure"], summary: "Penegasan dokumen pendukung dan tahapan persetujuan penghapusan BMN akibat bencana alam." },
  { id: "perpres-16-2018", type: "Perpres", number: "16/2018", title: "Pengadaan Barang/Jasa Pemerintah", date: "2018-03-16", status: "Diubah", layer: 1, tags: ["pengadaan"], summary: "Pengaturan pengadaan barang/jasa pemerintah; diubah dengan Perpres 12/2021." },
  { id: "pmk-181-2016", type: "PMK", number: "181/PMK.06/2016", title: "Penatausahaan BMN", date: "2016-11-29", status: "Berlaku", layer: 1, tags: ["penatausahaan"], summary: "Pedoman penatausahaan BMN bagi Pengguna dan Pengelola Barang." },
];

const CASE_STUDIES = [
  { id: "cs-001", title: "Penghapusan kendaraan dinas hilang akibat banjir bandang Sentani", unit: "KPPN Jayapura", year: 2023, status: "Disetujui", verified: true, summary: "Mobil dinas Toyota Innova hanyut akibat banjir bandang. Proses dari kejadian hingga persetujuan DJKN: 4 bulan.", tags: ["penghapusan", "force majeure"], contributor: "Andi P." },
  { id: "cs-002", title: "Pemindahtanganan tanah eks-rumah dinas via lelang", unit: "Kanwil DJP Jatim I", year: 2024, status: "Disetujui", verified: true, summary: "Lelang tanah seluas 1.250m² eks-rumah dinas yang sudah tidak digunakan operasional.", tags: ["pemindahtanganan", "lelang"], contributor: "Sari W." },
  { id: "cs-003", title: "Hibah peralatan komputer ke Pemkab", unit: "KPP Pratama Sleman", year: 2024, status: "Disetujui", verified: true, summary: "Hibah 24 unit komputer yang sudah masuk masa penghapusan kepada Pemkab Sleman untuk sekolah dasar.", tags: ["hibah"], contributor: "Bayu R." },
  { id: "cs-004", title: "Penghapusan ATK akibat kebakaran arsip", unit: "KPPBC Tanjung Priok", year: 2022, status: "Disetujui", verified: true, summary: "Kebakaran ruang arsip menghanguskan ATK dan inventaris kantor; proses penghapusan dengan BAP kepolisian.", tags: ["penghapusan", "force majeure"], contributor: "Dewi A." },
];

const TEMPLATES = [
  { id: "t-001", code: "FRM-PHP-01", title: "Surat Permohonan Persetujuan Penghapusan BMN", category: "Penghapusan", version: "v3.2", updated: "2025-08-14", downloads: 1284, fields: 14 },
  { id: "t-002", code: "FRM-BAP-02", title: "Berita Acara Pemeriksaan BMN Force Majeure", category: "Penghapusan", version: "v2.1", updated: "2025-06-02", downloads: 642, fields: 11 },
  { id: "t-003", code: "FRM-LAP-01", title: "Laporan BMN Semester I", category: "Pelaporan", version: "v4.0", updated: "2026-01-10", downloads: 3120, fields: 22 },
  { id: "t-004", code: "FRM-PMT-01", title: "Surat Permohonan Pemindahtanganan", category: "Pemindahtanganan", version: "v2.5", updated: "2025-11-20", downloads: 487, fields: 16 },
  { id: "t-005", code: "FRM-PMF-01", title: "Permohonan Pemanfaatan (Sewa/KSP)", category: "Pemanfaatan", version: "v1.8", updated: "2025-09-30", downloads: 312, fields: 13 },
  { id: "t-006", code: "FRM-HBH-01", title: "Surat Permohonan Hibah BMN", category: "Pemindahtanganan", version: "v2.0", updated: "2025-07-18", downloads: 198, fields: 12 },
  { id: "t-007", code: "FRM-STK-01", title: "Berita Acara Stock Opname", category: "Penatausahaan", version: "v3.0", updated: "2025-10-05", downloads: 2104, fields: 18 },
  { id: "t-008", code: "FRM-SRT-01", title: "Berita Acara Serah Terima BMN", category: "Penatausahaan", version: "v2.2", updated: "2025-05-22", downloads: 1542, fields: 15 },
];

// Anchor case for the demo
const DEMO_CASE = {
  title: "Penghapusan Toyota Innova Reborn (B 1234 ABC) — banjir bandang",
  unit: "KPPN Wamena · UAKPB 015.01.0801",
  date: "2026-04-12",
  asset: { type: "Kendaraan Dinas Roda 4", merk: "Toyota Innova Reborn 2.0 G", nup: "0007", thn: 2019, harga: "Rp 348.500.000", lokasi: "KPPN Wamena" },
  cause: "Banjir bandang Sungai Baliem, kendaraan terbawa arus saat parkir di rumah dinas operator.",
};

const BROSET_DEMO_QA = [
  { role: "user", text: "Saya operator BMN di KPPN Wamena. Mobil dinas Innova hanyut karena banjir bandang. Bagaimana prosedur penghapusannya?" },
  {
    role: "assistant",
    intro: "Untuk penghapusan BMN akibat sebab kahar (force majeure) seperti banjir bandang, berikut prosedur dan dokumen yang diperlukan:",
    sections: [
      {
        heading: "Dasar hukum",
        items: [
          { text: "PMK 83/PMK.06/2021 tentang Tata Cara Penghapusan BMN, khususnya Pasal 14–17 mengenai penghapusan akibat sebab-sebab lain di luar kemampuan Pengguna Barang.", cite: "pmk-83-2021" },
          { text: "SE-12/KN/2023 yang menegaskan dokumen pendukung untuk kasus force majeure.", cite: "se-12-djkn-2023" },
        ],
      },
      {
        heading: "Tahapan",
        items: [
          { text: "1. Buat Berita Acara Pemeriksaan (BAP) BMN dengan Tim Internal segera setelah kejadian.", cite: "t-002" },
          { text: "2. Lengkapi dokumen pendukung: BAP Kepolisian, Surat Keterangan Bencana dari BPBD, dokumentasi visual.", cite: "se-12-djkn-2023" },
          { text: "3. Susun Surat Permohonan Persetujuan Penghapusan ke KPKNL setempat melalui UAKPB → UAPPB-W → UAPPB-E1.", cite: "t-001" },
          { text: "4. Setelah persetujuan KPKNL, terbitkan Keputusan Penghapusan dan lakukan penghapusan dari SIMAK-BMN/SAKTI.", cite: "pmk-83-2021" },
        ],
      },
      {
        heading: "Estimasi timeline",
        items: [{ text: "Rata-rata 3–4 bulan dari kejadian sampai persetujuan KPKNL, berdasarkan 4 kasus serupa di repository.", cite: "cs-001" }],
      },
    ],
    refs: [
      { id: "pmk-83-2021", label: "PMK 83/PMK.06/2021", kind: "Regulasi", snippet: "Pasal 14: Penghapusan BMN dapat dilakukan karena sebab-sebab lain yang secara normal dapat diperkirakan wajar menjadi penyebab penghapusan…" },
      { id: "se-12-djkn-2023", label: "SE-12/KN/2023", kind: "Surat Edaran", snippet: "Dokumen pendukung wajib untuk force majeure: BAP Internal, BAP Kepolisian, Surat BPBD, dokumentasi…" },
      { id: "cs-001", label: "Kasus serupa: Banjir Sentani 2023", kind: "Studi Kasus", snippet: "KPPN Jayapura — Toyota Innova hanyut, persetujuan diperoleh dalam 4 bulan." },
      { id: "t-001", label: "FRM-PHP-01 (Template)", kind: "Template", snippet: "Surat Permohonan Persetujuan Penghapusan BMN versi 3.2." },
    ],
    confidence: 0.92,
  },
];

const ROLES = [
  { id: "operator", label: "Operator BMN", unit: "KPPN Wamena · UAKPB", icon: "user", color: "var(--brand)" },
  { id: "biro", label: "Biro BMN & Pengadaan", unit: "Setjen Kemenkeu", icon: "building", color: "#0a8a5c" },
  { id: "pimpinan", label: "Pimpinan", unit: "Kepala Biro / Sekretaris E1", icon: "award", color: "#b25e00" },
];

const NAV = [
  { id: "dashboard", label: "Beranda", icon: "home" },
  { id: "broset", label: "Broset", icon: "chat", badge: "AI", isAI: true },
  { id: "repository", label: "Repository", icon: "book" },
  { id: "documents", label: "Dokumen", icon: "doc" },
  { id: "knowledge", label: "Kontribusi", icon: "users" },
  { id: "learning", label: "Pembelajaran", icon: "grad" },
  { id: "analytics", label: "Analitik", icon: "chart" },
];

window.AIKA_DATA = { REGULATIONS, CASE_STUDIES, TEMPLATES, DEMO_CASE, BROSET_DEMO_QA, ROLES, NAV };
