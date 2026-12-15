/**
 * Template Konfigurasi Flashcard AR — Diisi otomatis oleh agent sesuai tema proyekmu.
 * Setiap entri memetakan gambar target MindAR (`targetIndex`) -> berkas model `.glb` -> daftar `parts` klik & explode.
 * Jalankan `python .agents/skills/flashcard-ar-studio/scripts/validate_glb.py <file.glb>` untuk memeriksa nama node `Part_*`.
 */
export const CARDS = [
  {
    id: "CARD-01",
    targetIndex: 0,
    code: "01",
    shortName: "Kartu 01",
    title: "Contoh Kartu 01",
    category: "Tema Proyek",
    accent: "#0891B2",
    emissive: "#22D3EE",
    glb: "./models/CARD-01.glb",
    markerImg: "./markers/CARD-01.png",
    previewScale: 1.45,
    arScale: 1.0,
    arRotX: Math.PI / 2,
    summary: "Deskripsi singkat kartu pertama akan diisi otomatis saat setup bersama agent.",
    parts: {
      Part_Utama: {
        title: "Bagian Utama (Contoh)",
        description: "Penjelasan komponen pertama saat diketuk pengguna di WebAR.",
        explode: [0.0, 0.25, 0.0]
      }
    }
  }
];
