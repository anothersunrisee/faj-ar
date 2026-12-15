---
name: flashcard-ar-studio
description: >-
  End-to-end educational WebAR flashcard production pipeline and visual taste guide.
  Use when setting up a new flashcard AR project, checking user laptop hardware readiness
  (Blender vs Gemini Web GLB fallback), scanning the referensi/ folder, conducting the
  creative intake interview, producing Figma pure-Group Pokémon EX breakout cards with
  per-card vanity QR backs, building/validating 3D GLB assets, and configuring MindAR WebAR.
---

# Flashcard AR Studio Pipeline & Taste Agent

Skill ini memandu agent membangun deck **Flashcard Edukatif + WebAR Interaktif** dari nol sampai siap cetak & *deploy* dengan kualitas desain setara karya studio (*anti-slop*, terstruktur rapi, *editable* di Figma, dan ringan di browser HP).

## Referensi Wajib (Baca Sesuai Tahap)
- **Standar Rasa & Visual (`Tahap 2–3`):** [taste-and-design-bible.md](./references/taste-and-design-bible.md)
- **Aturan Struktur Figma (`Tahap 3`):** [figma-architecture-guide.md](./references/figma-architecture-guide.md)
- **Jalur 3D: Blender vs Gemini Website (`Tahap 4`):** [blender-vs-web-glb-playbook.md](./references/blender-vs-web-glb-playbook.md)
- **Deploy WebAR Mandiri ke Vercel (`Tahap 5`):** [webar-vercel-deploy.md](./references/webar-vercel-deploy.md)
- **Imposisi Cetak Presisi A3+ Bolak-Balik (`Tahap 6`):** [print-a3-duplex-guide.md](./references/print-a3-duplex-guide.md)
- **Contoh Pengisian Brief:** [intake-brief-example.md](./examples/intake-brief-example.md)

> **Prinsip Hosting:** Pipeline ini **selalu membangun WebAR milik sendiri** di folder `webar/` (MindAR 1.2.5 + Three.js r149 + Vercel HTTPS). **Jangan pernah menyarankan Assemblr Edu / platform AR ber-watermark pihak ketiga.**

---

## Alur Eksekusi Berurutan (6 Tahap)

### Tahap 0 — First-Time Preflight & Cek Kemampuan Laptop
Sebelum membuat aset berat atau menyarankan instalasi software, wajib cek lingkungan pengguna secara faktual:

1. Jalankan skrip diagnostik laptop:
   ```bash
   python .agents/skills/flashcard-ar-studio/scripts/check_laptop_readiness.py
   ```
2. Periksa isi folder `referensi/` (gambar inspirasi yang sudah ditaruh user) dan lihat apakah ada akun MCP **Figma** / **Blender** yang aktif.
3. Laporkan hasil cek laptop ke user dengan ringkas beserta **rekomendasi jalur 3D**:
   - **`FULL_PIPELINE_BLENDER`** (RAM >= 16 GB, GPU mumpuni / Apple Silicon, Blender tersedia): Bagus untuk modeling PBR realistis langsung lewat Blender / MCP.
   - **`HYBRID_BLENDER_LIGHT`** (RAM 8–15 GB atau iGPU): Blender tetap bisa untuk *low-medium poly* (pakai Material Preview/Eevee, jangan Cycles berat), atau gabung dengan GLB eksternal.
   - **`LITE_GEMINI_WEB_GLB`** (RAM < 8 GB / laptop tanpa GPU khusus / tanpa Blender): Sarankan user menghasilkan `.glb` lewat **Gemini Website** (*Canvas Three.js GLTFExporter* atau *image turnaround* -> *Tripo/Meshy*), lalu validasi dengan [validate_glb.py](./scripts/validate_glb.py).

### Tahap 1 — Scan `referensi/` & Wawancara Brief Proyek
Jika ada gambar di `referensi/`, inspeksi visual satu per satu (`read_file`) untuk menangkap arah warna, komposisi, dan selera user. Lalu tanyakan poin brief berikut (jangan mengarang data pribadi/kampus):

1. **Tema & Materi Flashcard:** Mata kuliah / topik apa, ditujukan untuk siapa (SD/SMP/SMA/Kuliah), dan berapa jumlah kartu (disarankan **4–6 kartu** agar MindAR tracking cepat & stabil)?
2. **Daftar Judul Kartu (01..N):** Nama masing-masing kartu, poin pembelajaran inti, serta perkiraan jumlah *part* 3D yang ingin disentuh.
3. **Arah Gaya Visual (`Art Direction`):**
   - Apakah ingin mengikuti gaya standar **Pokémon EX Window-Breakout** (border holo, jendela ilustrasi berbingkai emas-hitam, visual & splash *break-out*, konten edukatif bebas *stat bar* palsu), atau gaya lain sesuai gambar di `referensi/`?
4. **Identitas & Tautan WebAR Kartu Belakang:**
   - Nama / NIM / Kelas / Dosen / Brand untuk kartu belakang.
   - Domain tujuan *deploy* (mis. Vercel `https://nama-projek.vercel.app`) beserta preferensi *vanity slug* pendek per kartu (`/namaobjek`).
5. **Pilihan Jalur 3D (Konfirmasi dari Tahap 0):** Pakai Blender lokal, *prompting* GLB di Gemini Website, atau kombinasi.

### Tahap 2 — Persiapan Ilustrasi 2D & Cutout Bersih (Anti Full-Image / Anti Artefak AI)
1. Saat menghasilkan atau mengkurasi ilustrasi objek 2D:
   - Pastikan gambar utama berfokus pada subjeknya saja di atas latar polos/kontras tinggi **tanpa bingkai kartu & tanpa teks bawaan AI**.
   - Bersihkan latar serta artefak acak (*pixel heart*, sinar patah, teks nyasar) memakai [extract_cutout.py](./scripts/extract_cutout.py) menjadi PNG transparan ketat (`assets/2d-illustrations/cutouts/`).
2. **Inspeksi Visual Wajib:** Buka setiap hasil cutout PNG dengan `read_file` sebelum masuk Figma — jangan pernah memakai gambar penuh satu kartu atau cutout yang terpotong bolong.

### Tahap 3 — Membangun Kartu di Figma (Anti Full-SVG, Pure `GROUP`, Tanpa Nested `FRAME` / `Shift+A`)
Minta user membuat/membagikan link Figma file target (jika belum ada) dan pastikan MCP Figma terhubung. Bangun halaman dengan spesifikasi ketat di [figma-architecture-guide.md](./references/figma-architecture-guide.md) & [taste-and-design-bible.md](./references/taste-and-design-bible.md):
1. **Susunan Kanvas:** Kartu depan (`01`..`N`) di baris atas (`y=185`), kartu belakang pasangan (`BACK-01`..`BACK-N`) tepat di bawahnya (`y=715`).
2. **Hukum Anti Full-SVG & Struktur Figma:**
   - **Dilarang keras** mengimpor seluruh kartu sebagai satu `<svg>` tunggal. Pisahkan antara native Figma `Rectangle`/`TextNode`, Hero Cutout PNG (`upload_assets`), dan *splash* SVG modular (`svgToGroup`).
   - Hanya kontainer kartu terluar (`315×472 @ 1×`, `clipsContent=false`) yang boleh berjenis `FRAME`. Seluruh isi kartu WAJIB disusun sebagai **pure `GROUP`** (`nestedFrameCount === 0`, `autoLayoutCount === 0`). Gunakan Vector `isMask = true` untuk memotong backdrop *Art Window*.
3. **Layout Statis + Visual Break-Out:**
   - Header: Badge nomor (`01`) + Judul besar + Counter fakta (`PART 06` / jumlah komponen) + Orb.
   - Body bawah: *Role pill*, *concept tag*, definisi 2 baris, divider, 2 poin penjelasan edukatif nyata + `PART 3D YANG DIAMATI`, pita `AR rule`, footer.
   - *Hero cutout PNG* diunggah via `upload_assets` (`scaleMode: "FIT"`) dan diposisikan lebih besar dari *Art Window* agar sisi atas/kiri/kanan/bawah menembus border **tanpa menutup teks sedikit pun**.
4. **Kartu Belakang Unik ber-QR Vanity Slug:**
   - Generate *path* SVG QR code lewat [make_qr_vectors.py](./scripts/make_qr_vectors.py) yang otomatis memverifikasi dekode QR (`OpenCV`).
   - Tampilkan QR + alamat pendek (mis. `projek.vercel.app/cpu`) + panduan scan langsung AR + kotak identitas mahasiswa.
5. **Audit Akhir Figma:** Screenshot via `get_screenshot`, inspeksi visual, dan pastikan `missingFonts === 0`, `nestedFrameCount === 0`, `autoLayoutCount === 0`.

### Tahap 4 — Pembuatan / Pengumpulan Model 3D `.glb`
Jalankan sesuai jalur yang dipilih pada Tahap 0 & Tahap 1 menggunakan panduan rinci di [blender-vs-web-glb-playbook.md](./references/blender-vs-web-glb-playbook.md):
- **Jalur Blender:** Bangun model multi-part realistis berbahan PBR, beri nama mesh yang jelas (`Part_*`), ekspor ke **non-Draco `.glb` dengan tekstur WebP**, idealnya **< 2 MB** per model.
- **Jalur Gemini Website / AI-3D (Laptop Ringan):** Berikan prompt siap *copy-paste* dari playbook agar Gemini menghasilkan *Canvas Three.js GLTFExporter* ber-nama `Part_*` atau *orthographic sheet* untuk Image-to-3D.
- **Wajib Validasi Semua GLB** sebelum masuk ke WebAR:
  ```bash
  python .agents/skills/flashcard-ar-studio/scripts/validate_glb.py assets/3d-models/glb/CARD-01.glb
  ```
  Pastikan tidak terkompresi Draco (`KHR_draco_mesh_compression`) karena Three.js 0.149.0 MindAR di template `webar/` tidak memakai decoder eksternal agar ringan.

### Tahap 5 — Sinkronisasi WebAR Mandiri, Vanity Routing, & Deploy Vercel
1. Sesuaikan identitas brand, judul HTML, `webar/js/cards-config.js`, peta *slug* di `webar/js/app.js` (`CARD_ROUTE_SLUGS`), `webar/vercel.json` (`rewrites`), dan preset di `webar/qr.html` mengikuti [webar-vercel-deploy.md](./references/webar-vercel-deploy.md).
2. Export gambar kartu depan dari Figma (2× atau 300 DPI) -> taruh di `webar/markers/` -> kompilasi menjadi `webar/markers/targets.mind` melalui `/compiler.html` di browser.
3. Uji coba lokal menggunakan server vanity-aware:
   ```bash
   python .agents/skills/flashcard-ar-studio/scripts/serve_local.py
   ```
   Lalu verifikasi sintaks `node --check webar/js/app.js` dan cek `http://localhost:8080/`, `http://localhost:8080/<slug>`, Preview 3D, Exploded View, & part click.
4. **Deploy ke Web Sendiri (Vercel HTTPS):** Deploy folder `webar/` lewat Vercel Dashboard (`Root Directory: webar`, `Framework Preset: Other`) atau `npx vercel --prod` agar kamera HP (iOS Safari / Android Chrome) dapat berjalan lewat HTTPS di domain sendiri.

### Tahap 6 — Imposisi Cetak Presisi A3+ Bolak-Balik (`31,5 × 47 cm`)
1. Export seluruh kartu depan (`01..N`) dan kartu belakang (`BACK-01..N`) dari Figma pada **300 DPI** (skala `3x` untuk frame `315×472 px` → `945×1417 px` = `8,0 × 12,0 cm` tepat) ke folder print-ready tanpa kompresi pecah.
2. Jalankan skrip imposisi duplex presisi agar halaman depan (`Page 1`) dan halaman belakang (`Page 2`) saling simetris di atas kertas cetak komersial **A3+ (`31,5 × 47,0 cm` = `3720 × 5551 px @ 300 DPI`)**:
   ```bash
   python .agents/skills/flashcard-ar-studio/scripts/impose_a3_duplex.py `
     --front designs/print-cards/front `
     --back designs/print-cards/back `
     --out designs/print-ready/flashcard-A3plus-duplex.pdf `
     --cols 3 --rows 2 --gutter-mm 6 --flip long `
     --preview-dir designs/print-ready/previews
   ```
   *(Untuk 9 slot per lembar A3+, gunakan `--cols 3 --rows 3` sesuai aturan tata letak di [print-a3-duplex-guide.md](./references/print-a3-duplex-guide.md).)*
3. Inspeksi visual pratinjau PNG Halaman 1 (Depan) dan Halaman 2 (Belakang termirror horizontal) beserta tanda potong (*crop marks*) dan garis silang registrasi (*crosshairs*), lalu kirim PDF **100% Actual Size / No Scaling** ke percetakan (*Art Carton 310 gsm + Laminasi Doff / Matte, Duplex Flip on Long Edge*).
