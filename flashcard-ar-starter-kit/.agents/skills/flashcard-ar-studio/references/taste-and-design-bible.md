# Taste & Design Bible — Standar Estetika, Anti-Slop & Anti Full-SVG

Dokumen ini merangkum **seluruh selera desain & hukum kualitas visual** agar setiap deck flashcard terlihat seperti *collectible TCG studio-grade*, 100% bisa diedit desainer di Figma, serta bebas dari penyakit umum desain AI.

---

## 0. Doktrin Utama: Anti-Slop, Anti Full-SVG, & Anti Full-Image

### A. ANTI FULL-SVG (Wajib Hybrid Komponen Native Figma!)
**DILARANG KERAS** membuat atau mengimpor satu kartu penuh sebagai satu node `<svg>` tunggal (`createNodeFromSvg(entireCard)`), maupun mengubah teks menjadi `<path>` SVG mati. Setiap kartu **wajib dipecah** menjadi 4 jenis layer berbeda:
1. **Figma Native Primitives** (`Rectangle`, `Ellipse`, `Polygon`) — untuk pelat border holo, bodi foil, panel bawah, divider, dan pita `AR rule`.
2. **Native Editable `TextNode`** (`await figma.loadFontAsync(...)`) — untuk judul, nomor kartu, ringkasan materi, daftar `PART 3D`, link pendek, dan kredit mahasiswa agar bisa diganti 1 klik di Figma.
3. **Hero Cutout PNG Transparan** (`upload_assets` + `scaleMode: "FIT"`) — untuk ilustrasi utama agar detail *shading* & garis komiknya kaya, sekaligus bebas menembus border tanpa menarik background.
4. **Vector `GROUP` Modular (`svgToGroup`)** — *khusus* untuk sinar latar bermasker (`isMask = true`), QR vector (`29×29` `<path>`), dan elemen *splash/breakout* satuan yang masing-masing petir/bintang/ikonnya bisa diklik, digeser, diputar, atau dihapus bebas.

### B. ANTI FULL-IMAGE AI & ANTI ARTEFAK AI
**DILARANG KERAS** menempel hasil *image generator* langsung satu kartu penuh (`full bleed AI JPG/PNG`), karena teks bawaan AI rusak/buram, batas kartu tidak seragam, dan desainer tidak bisa mengedit komponen di Figma.
- **Aturan Prompt Ilustrasi 2D:** Minta model *image generator* menggambar objek utama secara *full-body/isometrik 3/4* dengan garis kontur komik tegas di atas **latar polos rata kontras** — **tanpa bingkai kartu, tanpa teks/label, tanpa stiker/ikon mengambang**.
- **Pembersihan Wajib:** Potong latar memakai `scripts/extract_cutout.py`, lalu **periksa visualnya (`read_file`)**. Jika masih tersisa artefak acak khas AI (*pixel heart*, emotikon chip, sinar terpotong patah, atau pinggiran berbayang), bersihkan sebelum masuk Figma dan ganti efek energinya dengan **vektor Figma bersih**.

### C. CHECKLIST ANTI DESIGN-SLOP
- **Anti `Frame`-Mania & `Shift+A`:** Nol `FRAME` bersarang (`nestedFrameCount = 0`) dan nol *Auto Layout* (`autoLayoutCount = 0`) di dalam kartu. Semua rakitan layer memakai **pure Figma `GROUP`**.
- **Anti Teks Tertimpa Visual:** Efek *break-out* objek utama dan *splash* hanya boleh menembus batas bingkai *Art Window* serta tepi samping/sudut luar kartu — **dilarang memotong atau menutupi huruf apa pun** pada Header, Panel Bawah, QR, maupun Footer.
- **Anti Stat Bar Game Palsu:** Hapus metrik khayalan ala kartu game (`PWR 990`, `ATK`, `PERFORMA 5/5`, `LATENSI`). Ganti seluruh ruang bawah dengan **ringkasan materi faktual + poin cara kerja + daftar `PART 3D YANG DIAMATI`**.
- **Anti Neon-Rainbow Soup & Tembok Teks:** Batasi palet maksimal 1 warna aksen utama per kartu + 2 warna komik kontras di *Art Window*; jaga teks ringkasan max 2 baris (~85–95 karakter), pita footer selalu gelap kontras tinggi (`#0F172A`), dan pakai **3 hirarki huruf jelas** (*Display Title*, *Mono Code/Label*, *Sans Body*).
- **Standar QR & Cetak:** Rasio kartu presisi `2:3` (`315×472 @ 1×` / `8.0 × 12.0 cm`), dengan *quiet zone* putih minimal **4 modul penuh** di sekeliling QR agar kamera HP langsung mengunci tanpa macet.

---

## 1. Anatomi Layout Statis "Pokémon EX Window-Breakout"

Seluruh kartu depan wajib memakai **koordinat teks yang seragam & statis** pada ukuran dasar `315 × 472 px` (`8.0 × 12.0 cm` rasio 2:3), sehingga satu deck terasa menyatu walau setiap kartu punya palet warna berbeda:

1. **Outer Holographic Foil Rim (`0, 0, 315, 472, rx=16`):**
   - Bingkai luar *gradient* perak-pelangi pastel (`#CBD5E1 -> #FEF08A -> #BAE6FD -> #FBCFE8 -> #E2E8F0`), bukan putih polos datar atau garis neon norak.
2. **Foil Textured Body (`9, 9, 297, 454, rx=11`):**
   - Pelat bodi bernuansa pastel-metalik sesuai tema kartu, diberi kilau garis diagonal tipis (`#FFFFFF` ~16–22% opacity) agar terasa seperti kartu fisik bercetak foil.
3. **Top Header Pill (`14, 13, 287, 32, rx=8`) — Z-Index di atas hardware:**
   - Kiri paling luar: *Badge* kotak nomor kartu (`01`..`06`, `w=25, h=19, rx=4`) berwarna aksen kartu.
   - Sebelahnya: Nama komponen dengan huruf kapital tegas (`Space Grotesk Bold 13.5pt`, putih bersih), disisakan ruang napas lega di kanan.
   - Kanan atas: Menggantikan label game fiktif (`PWR`/`HP`), gunakan indikator faktual **`PART 0N`** (`PART` mini + angka emas besar + *orb* bercahaya) yang mencerminkan jumlah bagian 3D interaktif sesungguhnya.
4. **Framed Art Window (`38, 56, 239, 178, rx=7`) + Pemisah Hitam-Emas:**
   - Terdapat **jarak foil `11px` (`y=45..56`)** antara bagian bawah Header dan bingkai atas *Art Window*! Tujuannya agar bagian atas objek utama (*hero*) terlihat menembus batas atas bingkai *Art Window* tanpa menutup satu huruf pun pada Header.
   - Di bawah *Art Window* (`y=236..242`), pasang garis pemisah tebal **Obsidian + Emas** (`#0F172A` + `#FDE047`) ciri khas kartu *Pokémon EX*.
   - Latar di dalam jendela wajib penuh energi komik/TCG: sinar *sunburst* radial kontras, *blast aura* putih krem di balik subjek, titik *halftone* komik di dua sudut berlawanan, dan cincin orbit energi belakang.
5. **Main Visual Break-Out (`Hero_Cutout_Group` + `Splash_Front`):**
   - **Objek PNG transparan berada di tengah dan sengaja dibuat lebih besar dari kotak *Art Window*** agar sisi atas, kiri/kanan, dan bawahnya menembus batas bingkai jendela & melintasi garis hitam-emas (`y=238..278`), memberi efek 3D menyembul!
   - **Garis keras keterbacaan:** Efek *break-out*, pita energi, petir komik ber-*outline* tinta hitam (`#0F172A`, `1.8–2.2px`), ikon pendamping (mis. mikrochip, jam pasir, kubus data, prisma shader), maupun kilatan tidak pernah menutup teks Header (`y<=45`), Panel Bawah (`y>=280`), atau Footer.
   - **Anti Artefak AI:** Sebelum masuk Figma, hapus komponen acak khas hasil *image generator* (ikon hati/emotikon piksel, sinar terpancung, teks mengambang acak) lalu bangun kembali elemen pendukung (*splash*) memakai **vektor SVG bersih ber-*outline* tegas** agar gaya visual terasa menyatu bukan hasil tempelan mentah.
6. **Panel Bawah Edukatif Bebas Stat Bar Fiktif (`18, 280, 279, 122, rx=9`):**
   - **JANGAN pakai bar game sewenang-wenang** (`PERFORMA ■■■■■`, `LATENSI`, `ATTACK`, dll.) pada flashcard akademik/komputer.
   - Alihkan 100% ruang panel ke materi pembelajaran terstruktur:
     - Baris 1: *Role Pill* warna aksen + *Concept Tag* kanan atas (mis. `FETCH • DECODE • EXECUTE`).
     - Ringkasan definisi **2 baris** padat (`~85–95 karakter`).
     - Divider tipis, diikuti **2 Poin Penjelasan Teknis** dengan bilah aksen vertikal:
       - **Poin 1:** Prinsip kerja / mekanisme inti materi.
       - **Poin 2 (`PART 3D YANG DIAMATI`):** Daftar persis komponen yang bisa disentuh/meledak (*explode*) saat discan WebAR.
   - Di bawah panel (`y=408..434`), pasang banner **`AR rule`** miring warna emas-krem (`Ketuk part 1–N di WebAR`).
7. **Footer Gelap Kontras Tinggi (`18, 441, 279, 17`):**
   - Pita gelap `#0F172A` 94% dengan teks brand di kiri (`#E2E8F0`) dan indeks kartu (`01/06 ★ AR`) berwarna aksen cerah di kanan.

---

## 2. Standar Kartu Belakang (Back Deck 1-on-1 dengan Front)

- Setiap kartu depan harus punya **pasangan kartu belakang masing-masing** (`BACK-01` tepat di bawah `CARD-01`, dst.) memakai warna aksen yang sama agar tidak tertukar saat pencetakan dua sisi (*duplex*).
- Pakai border *holo* seragam + kanvas *Midnight Obsidian* dengan motif garis *cyber-grid* halus sesuai warna kartu.
- **QR + Link Pendek Spesifik (`domain.vercel.app/<slug>`):**
  - QR diarahkan ke alamat pendek spesifik kartu (mis. `/pcfullsetup`, `/cpu`, `/ram`) — bukan URL query panjang yang sulit diketik manual.
  - Beri *quiet zone* putih minimal **4 modul penuh** di sekeliling matriks QR di dalam kotak perangko putih.
  - Cantumkan alamat pendek tersebut persis di bawah QR dengan kontras tinggi (`#0F172A`) agar bisa diketik ulang bila kamera belum tersedia.
- Panduan 3 langkah cepat mencerminkan alur langsung scan AR + cantumkan kotak kredit pembuat (`Nama`, `NIM`, `Mata Kuliah`).

---

## 3. Standar Model 3D Edukatif (Anti-Bentuk Asal/Generik Terlalu Kartun)

- Fokus pada **bentuk realistis & proporsional** sesuai benda nyata (misal: PCB motherboard punya alur tembaga, soket, VRM, MOSFET, SMD; RAM standar JEDEC bersih tanpa lampu RGB berlebihan jika temanya komponen umum).
- Beri **penomoran atau struktur `Part_*` terpisah** (bukan satu *mesh* tunggal tergabung) agar tiap bagian bisa:
  1. Disorot (*emissive highlight*) ketika disentuh user di HP,
  2. Terpisah mulus saat mode **Exploded View**,
  3. Dipetakan langsung pada daftar `PART 3D YANG DIAMATI` di kartu fisik.
