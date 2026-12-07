# Product Requirements Document (PRD): Flashcard AR — Pembelajaran Komputer

**Versi:** 1.0  
**Mata Kuliah:** UAS Grafika Komputer  
**Target Pengumpulan:** 8 Desember (Sprint 2 Minggu)  
**Identitas Pembuat (Dicetak pada Kartu):** Nama: `TBD` | NIM: `TBD`  

---

### 1. Executive Summary

- **Problem Statement**: Pembelajaran komponen komputer (ekosistem Full PC maupun komponen internal hardware) lewat kartu cetak konvensional bersifat datar (2D statis) sehingga mahasiswa/pengguna sulit memahami struktur ruang 3D, susunan rakitan (*exploded architecture*), serta fungsi tiap bagian secara interaktif. Di sisi lain, platform AR no-code gratis (seperti Assemblr EDU Free) membatasi kuota Custom AR Marker (1 slot) dan belum mendukung interaksi spesifik seperti *raycast tap-to-highlight* per sub-komponen dengan kontrol grafika komputer penuh.
- **Proposed Solution**: Membangun set **6 Flashcard Fisik + WebAR Tanpa Instalasi** bertema **Pembelajaran Komputer** (*Full PC Setup*, *Motherboard*, *CPU*, *RAM*, *GPU*, dan *Storage SSD+HDD*). Kartu dirancang tidak monoton dengan sistem **3-Archetype Visual** (menggabungkan ilustrasi 2D hasil kurasi desainer + layout Figma/Canva berukuran `8 cm × 12 cm`), sedangkan pengalaman AR dibangun menggunakan **Blender (`.glb` teroptimasi)** dan **Custom WebAR (`MindAR` + `Three.js`)** yang mendukung **Tap-Part Highlight + Tooltip** dan **Exploded View** langsung dari browser HP.
- **Success Criteria**:
  1. **Zero-Install WebAR Access**: 100% dari 6 kartu dapat dipindai langsung lewat browser HP (Chrome Android / Safari iOS) dalam 1 tautan WebAR tanpa menginstal aplikasi pihak ketiga.
  2. **Tracking Stability & Latency**: Setiap target kartu terdeteksi oleh MindAR dalam `<= 1.5 detik` pada pencahayaan ruangan standar, dengan rating fitur tracking target `>= 3/5` bintang di compiler MindAR.
  3. **Interactive 3D Performance**: Setiap model `.glb` hasil Blender berukuran `<= 3 MB` (`<= 15.000` triangles per kartu standar, `<= 35.000` untuk Full PC gabungan) dan berjalan mulus pada `>= 30 FPS` di perangkat mobile menengah.
  4. **Exploded View & Raycast Accuracy**: Fitur *Exploded View* animasi halus (`~0.8s` transisi) dan *Tap-Part Highlight + Tooltip* bekerja pada minimal `4–6` sub-bagian berlabel (*named meshes*) di tiap kartu.
  5. **Print & Academic Compliance**: 6 kartu tercetak rapi berukuran fisik `8.0 cm × 12.0 cm` (300 DPI + bleed `3 mm`), menyertakan **Nama & NIM**, serta selesai sebelum **8 Desember**.

---

### 2. User Experience & Functionality

- **User Personas**:
  1. **Dosen Penguji UAS Grafika Komputer**: Menilai kualitas visual desain kartu, pemodelan & material 3D Blender, implementasi grafika interaktif WebGL/Three.js, dan kelancaran demo scan langsung tanpa hambatan instalasi.
  2. **Pembelajar / Mahasiswa Pemula TI**: Memegang kartu fisik berukuran nyaman digenggam (se-lebar HP), melihat ilustrasi & info ringkas di kartu, lalu memindai kartu untuk mengeksplorasi bagian dalam komponen komputer secara 3D.
  3. **Desainer / Pembuat Proyek (User)**: Mengontrol kualitas artistik ilustrasi 2D (`IMAGE-ASSET-PROMPTS.md`), layout anti-monoton di Figma/Canva, dan penyesuaian material/pencahayaan 3D.

- **User Stories**:
  1. *As a user*, I want to scan a QR code once to open the WebAR camera in my phone browser so that I don't have to install any app.
  2. *As a learner*, I want to point my phone camera at any of the 6 printed flashcards so that the matching 3D hardware model pops up directly on top of the card.
  3. *As a learner*, I want to tap a specific part on the 3D model (e.g., CPU Socket on the Motherboard or Scroll Wheel on the Mouse) so that the part highlights and displays an educational tooltip explaining its name and function.
  4. *As a learner*, I want to toggle an **Exploded View** button so that stacked/assembled parts (like Full PC peripherals, GPU cooler/PCB, or SSD+HDD housing) separate cleanly in 3D space for inspection.
  5. *As a designer/student*, I want each flashcard to feature distinct non-monotonous visual styling, crisp print resolution (`8 × 12 cm`), and visible Nama & NIM metadata so that the physical deck meets both design standards and UAS rubric requirements.

- **Acceptance Criteria**:
  - **Card Deck Scope (6 Kartu)**:
    - `CARD-01` — **Full PC Setup** (Gabungan `.glb`: Monitor, PC Case, Keyboard, Mouse, Speaker, Webcam)
    - `CARD-02` — **Motherboard** (CPU Socket, RAM Slots, PCIe Slot, VRM/Heatsink, CMOS Battery, Rear I/O)
    - `CARD-03` — **CPU (Processor)** (IHS Metal Cap, Substrate PCB, SMD Capacitors, Gold Contact Pads)
    - `CARD-04` — **RAM (Memory)** (Aluminum Heatsink, DRAM Chips, PCB Board, Gold Pin Notch)
    - `CARD-05` — **GPU (Graphics Card)** (Dual/Triple Fans, Shroud, Copper Heatpipes & Fin Stack, PCB + PCIe Connector)
    - `CARD-06` — **Storage (SSD & HDD Combined)** (M.2 NVMe SSD: Controller + NAND + M-Key; 3.5" HDD Cutaway: Platter, Actuator Arm, Spindle Motor, PCB)
  - **Physical Card Spec**: Ukuran bersih `8.0 cm × 12.0 cm` (se-lebar HP ~7.5–8 cm, tinggi ~75% HP agar gambar + info jelas dan marker AR mudah dikunci), rasio `2:3`, sudut rounded `5 mm`, front sebagai AR Image Target, back berisi ringkasan fungsi + *"Did You Know?"* + universal QR scan link + **Nama & NIM**.
  - **WebAR Controls (HUD Overlay)**:
    - Toggle **Exploded View** (Assemble <-> Explode animasi interpolasi posisi sub-mesh)
    - **Tap-to-Highlight + Tooltip Drawer** (saat mesh diklik/sentuh, material mendapat emissive highlight & panel bawah menampilkan nama bagian + deskripsi singkat Bahasa Indonesia)
    - Tombol **Reset View / Rotate / Pause Track** (opsional *inspect mode* jika kartu dilepas dari pandangan kamera setelah ter-lock).

- **Non-Goals**:
  - Tidak membangun backend database, akun login pengguna, atau sistem gamifikasi multiplayer.
  - Tidak membuat aplikasi native Android/iOS (`.apk`/`.ipa`).
  - Tidak menyertakan simulasi benchmark kelistrikan atau perakitan PC bebas dengan fisika kompleks (*rigid-body physics engine*).

---

### 3. AI System & Creative Pipeline Requirements

- **Tool Requirements**:
  - **2D Image Assets**: Panduan & prompt terkurasi di `docs/IMAGE-ASSET-PROMPTS.md` (di-generate & dipilih oleh user agar sesuai standar desain kritis).
  - **Card Layout & Print Tooling**: **Figma MCP** (`figma_figma`) dan/atau **Canva MCP** (`canva_canva`) untuk penyusunan grid, tipografi, variasi 3-Archetype, dan ekspor PNG 300 DPI + PDF siap cetak.
  - **3D Modeling & Optimization**: **Blender MCP** (`blender`) untuk membuat 6 model `.blend` dengan hirarki **sub-mesh terpisah dan ternamai rapi** (syarat mutlak untuk *Exploded View* & *Tap Tooltip*!) → ekspor `.glb` terkompresi.
  - **WebAR Runtime**: **MindAR (`mindar-image-three`)** + **Three.js** (`GLTFLoader`, `Raycaster`, `OrbitControls`/gesture, PBR/Studio Lighting) + hosting statis HTTPS (GitHub Pages / Vercel / Cloudflare Pages).

- **Evaluation Strategy**:
  1. **Marker Trackability Gate**: Sebelum dicetak massal, seluruh PNG depan dari 6 kartu diuji melalui MindAR Image Target Compiler (`>= 3` feature stars, tanpa pola berulang yang memicu *false tracking*).
  2. **GLB Mesh & Hierarchy Audit**: Memverifikasi setiap file `.glb` di `assets/3d-models/glb/` memiliki nama node spesifik (mis. `Part_CPU_Socket`, `Part_PCIe_Slot`), orientasi sumbu Y-up menghadap depan kartu, ukuran `<= 3 MB`, dan `ExplodeOffset` vector terdefinisi rapi.
  3. **Real-Device Camera QA**: Uji cetak prototipe kertas (HVS/Art Carton) lalu scan langsung dari kamera HP Android & iOS pada jarak 20–40 cm.

---

### 4. Technical Specifications

- **Architecture Overview**:
  1. **Physical Layer**: 6 Kartu cetak (`8 × 12 cm`, Art Carton 310gsm laminasi **matte/doff** — *penting: hindari laminasi glossy agar tidak memantulkan cahaya lampu saat di-scan kamera!*).
  2. **Tracking Layer**: `assets/markers/compiled/targets.mind` memuat 6 target gambar (`targetIndex: 0..5`).
  3. **3D Scene & Metadata Layer (`webar/src/cards-config.js`)**: Setiap `targetIndex` memetakan file `.glb` + kamus metadata per `mesh.name` (`title`, `role`, `description`, `explodeVector: [x, y, z]`).
  4. **Interaction Loop**:
     - `mindarThree.addAnchor(i)` melampirkan grup 3D ke kartu yang terdeteksi.
     - Pointer tap memicu `THREE.Raycaster` → menemukan sub-mesh → mengubah material clone dengan tint highlight + membuka tooltip UI.
     - Tombol *Exploded View* menginterpolasi (`lerp`) posisi tiap sub-mesh menuju `basePos + explodeVector`.

- **Integration Points**:
  - Blender MCP → `assets/3d-models/glb/*.glb`
  - Figma/Canva Export → `assets/markers/raw/*.png` & `designs/print-ready/*.pdf`
  - MindAR Compiler → `assets/markers/compiled/targets.mind`
  - Static Web Hosting (HTTPS wajib untuk akses kamera `getUserMedia`) → diakses lewat QR Code di kartu.

- **Security & Privacy**:
  - Pemrosesan kamera berjalan 100% lokal di browser klien (*client-side WebGL/WASM*); tidak ada rekaman video atau gambar kamera yang dikirim/disimpan ke server mana pun.

---

### 5. Risks & Roadmap (Sprint 2 Minggu — Target 8 Desember)

- **Phased Rollout**:
  - **Fase 1 — Planning, Asset Prompts & Card Sizing (Hari 1–2)**: Setup folder, PRD final, pemilihan style kartu, generate & kurasi ilustrasi 2D via `IMAGE-ASSET-PROMPTS.md`.
  - **Fase 2 — Layout Kartu Figma/Canva & Uji Marker Awal (Hari 3–5)**: Susun 6 kartu unik non-monoton (`8 × 12 cm`) + sisipkan Nama & NIM → test ekspor ke MindAR compiler → revisi desain bila ada kartu dengan fitur tracking rendah.
  - **Fase 3 — 3D Modeling & Rig/Hierarchy di Blender (Hari 6–9)**: Buat 6 model 3D komponen PC + sub-mesh bernama + material PBR + cek skala relatif & vector exploded view → ekspor `.glb`.
  - **Fase 4 — WebAR Development (MindAR + Three.js) (Hari 10–12)**: Implementasi multi-target tracking, studio lighting, Raycast Tap Highlight + Tooltip, animasi Exploded View, dan UI/HUD mobile responsif.
  - **Fase 5 — Uji Coba Print, Kamera HP & Finalisasi Pengumpulan (Hari 13–14 / Sebelum 8 Des)**: Print kartu (Art Carton 310gsm matte), test scan di berbagai HP, deploy HTTPS final, cetak QR final, siap kumpul 8 Desember.

- **Technical Risks & Mitigation**:
  - *Risiko 1 — Glare / pantulan kertas glossy merusak AR tracking*: **Mitigasi**: Wajib cetak dengan laminasi **Matte/Doff** (atau kertas linen/ivory tanpa laminasi kilap).
  - *Risiko 2 — Kartu Full PC (`CARD-01`) terlalu berat di HP karena berisi 6 perangkat sekaligus*: **Mitigasi**: Gunakan low-to-mid poly clean topology di Blender (`<= 35k` triangles total untuk Full PC), gabungkan tekstur atlas ringan (`1024px`), dan hindari modifier subdivisi berat saat export.
  - *Risiko 3 — Kartu SSD & HDD (`CARD-06`) menumpuk membingungkan saat discan*: **Mitigasi**: Posisikan SSD dan HDD berdampingan (*side-by-side diorama*) pada card anchor dengan jarak cukup, dan saat *Exploded View* aktif, casing atas HDD terbuka menampakkan *platter* & *actuator arm* sedangkan NVMe SSD terangkat memperlihatkan controller & chip NAND.
  - *Risiko 4 — Akses HTTPS untuk kamera HP saat demo*: **Mitigasi**: Deploy ke Vercel/GitHub Pages HTTPS dari awal (bukan sekadar `http://localhost`) agar saat demo atau discan dosen langsung jalan di semua HP.
