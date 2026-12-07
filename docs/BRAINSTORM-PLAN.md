# Brainstorming & Production Plan — Flashcard AR Pembelajaran Komputer

Dokumen ini merangkum hasil riset platform AR, strategi visual anti-monoton berdasarkan 11 referensi di `refrence/`, spesifikasi fisik kartu untuk UAS Grafika Komputer, serta pipeline **Designer + AI Agent (Figma/Canva MCP + Blender MCP + Custom WebAR)**.

---

## 1. Evaluasi Platform AR & Pilihan Final

### Mengapa Assemblr EDU Akun Free Terbatas untuk Flashcard?
1. **Custom AR Marker hanya 1 slot**: Akun Free hanya memberi **1 gambar kustom** sebagai AR trigger. Kartu ke-2 dst. dipaksa memakai QR marker bawaan sistem.
2. **Storage Cloud ~30 MB** dan aset Pro Library terkunci.
3. **Syarat "Tanpa Install Apapun" & Fitur Interaktif**: Assemblr cenderung mengarahkan pengguna ke app/player tersendiri dan tidak mendukung **Tap-Part Highlight + Tooltip kustom** serta **Exploded View terprogram** pada sub-mesh Blender kita.

### Jalur Terpilih: Custom WebAR (`MindAR` + `Three.js`)
- **100% Gratis, Tanpa Install Aplikasi, 1 Link untuk Semua 6 Kartu** (langsung jalan di browser HP via HTTPS).
- **Unlimited Custom Image Markers** (sisi depan ilustrasi tiap kartu langsung menjadi trigger AR yang estetik).
- **Kontrol Grafika Komputer Penuh**:
  - `THREE.Raycaster` untuk **Tap bagian 3D -> Highlight emissive + Tooltip penjelasan fungsi**.
  - **Animasi Exploded View** (memisahkan sub-komponen PC / Motherboard / GPU / SSD+HDD di ruang 3D).
  - Pipeline nyata UAS Grafika Komputer: **Blender Modeling/PBR -> `.glb` -> WebGL/Three.js + Computer Vision Tracking**.
*(Cadangan no-code jika sewaktu-waktu dibutuhkan: `Web-AR.Studio` Free maks 10 proyek / 200 MB storage, namun tanpa fitur raycast tap-part & exploded view interaktif).*

---

## 2. Daftar Final 6 Kartu & Spesifikasi Ukuran Cetak

Sesuai kesepakatan ruang lingkup UAS (target 3–6 kartu yang fokus, padat, dan berkualitas tinggi):

| Kode | Nama Kartu | Isi Model 3D (`.glb`) | Target Sub-Mesh untuk Tap Tooltip & Exploded View |
| :--- | :--- | :--- | :--- |
| `CARD-01` | **Full PC Setup** | Gabungan 1 set PC lengkap | Monitor, PC Case (Tower), Keyboard, Mouse, Speaker, Webcam |
| `CARD-02` | **Motherboard** | Papan sirkuit utama ATX | CPU Socket, RAM (DIMM) Slots, PCIe x16 Slot, VRM Heatsink, CMOS Battery, Rear I/O Panel |
| `CARD-03` | **CPU (Processor)** | Prosesor desktop | Integrated Heat Spreader (IHS), Die/Core Cutaway (saat Exploded), Substrate PCB, Gold Contact Pads |
| `CARD-04` | **RAM (Memory)** | Modul memori DDR | Aluminum Heat Spreader, DRAM Chips, PCB Strip, Gold Pin Notch |
| `CARD-05` | **GPU (Graphics Card)** | Kartu grafis | Cooling Fans, Top Shroud, Copper Heatpipes & Fin Heatsink, GPU PCB + PCIe Connector |
| `CARD-06` | **Storage (SSD & HDD)** | Gabungan M.2 NVMe SSD + 3.5" HDD | NVMe Controller, NAND Flash, M-Key Pins + HDD Top Cover, Magnetic Platter, Actuator Arm, Spindle |

### Ukuran Fisik & Cetak Rekomendasi
Memenuhi syarat brief: *"Ukurannya jangan terlalu kecil, setengah hp ngga papa yang penting lebar se hp"* & *"Dicetak, dengan kualitas yang sepantasnya"*:
- **Ukuran Bersih Kartu**: **`8.0 cm × 12.0 cm`** (rasio `2:3` — lebar pas se-lebar HP rata-rata ~7.2–7.8 cm, tinggi ideal di genggaman & sangat mudah dikunci kamera AR).
  - *Opsi lebih pendek bila ingin benar-benar ringkas*: `8.0 cm × 10.0 cm` (rasio `4:5`), namun `8.0 × 12.0 cm` memberi ruang paling lega untuk ilustrasi + judul + badge + info + **Nama & NIM**.
- **Ukuran Canvas Figma**:
  - Artboard kerja `1×`: **`315 × 472 px`** → Ekspor **3×** = **`945 × 1416 px`** (tepat `8.0 × 12.0 cm` @ **300 DPI**).
  - Tambah **Bleed Cetak 3 mm** di sisi luar (`8.6 × 12.6 cm` = `1016 × 1488 px` @ 300 DPI) + sudut rounded `R 5 mm`.
- **Tata Letak Kertas Cetak**: 1 lembar **A4 (`21 × 29.7 cm`)** muat **4 kartu** (2×2), jadi 6 kartu cukup 2 lembar A4 bolak-balik (atau muat **semua 6 kartu dalam 1 lembar A3+**).
- **Bahan Cetak Wajib untuk AR**: **Art Carton 310 gsm + Laminasi Matte/Doff** (WAJIB matte/doff agar kamera HP tidak silau pantulan lampu).
- **Identitas Wajib**: Slot **Nama & NIM** tercetak jelas di footer sisi belakang (atau micro-badge tepi sisi depan) seluruh kartu.

---

## 3. Strategi Visual Anti-Monoton (Sintesis 11 Referensi di `refrence/`)

Agar **6 kartu terlihat seperti 1 deck koleksi premium namun TIDAK seragam membosankan**, kita membagi gaya visualnya ke dalam **3 Archetype** yang saling melengkapi:

| Kartu | Archetype Visual | Referensi Utama di `refrence/` | Ciri Khas Komposisi |
| :--- | :--- | :--- | :--- |
| `CARD-01` **Full PC Setup** | **Dark Collector Hero Card** | `345229127703581709.jfif` (*Storm Breakers*) + `1072841942463098333.jfif` (*Stackle*) | Frame dark charcoal (`#18181B`), burst gradient neon di belakang ilustrasi PC isometrik, judul miring bold, 4-kolom mini spec bar di bawah (`Input \| Output \| Process \| Storage`). |
| `CARD-02`, `04`, `06` (**Motherboard, RAM, Storage**) | **Editorial Tech Field-Guide** | `@testacc_zmn...` (Aesop Split) + `Philippine native flora...` | Split atas-bawah: atas ilustrasi bertekstur risograph/gouache di atas blok warna solid + badge nomor (`02`, `04`, `06`), bawah kartu putih hangat dengan tabel spesifikasi 2-kolom ber-hairline. |
| `CARD-03`, `05` (**CPU, GPU**) | **Sticker-Ink & Pop Zine** | `sticker book 1...` (kartu *Computer*) + `Instagram.jfif` (*Coffee Today*) + `629026272976891581.jfif` (*Alicia*) | Kertas krem hangat (`#F5EFE6`), sketsa tinta detail + kontur stiker di atas blok warna berani, variasi tipografi judul **vertikal di tepi samping** atau pop badge + bar kategori di bawah. |
| **Sisi Belakang Semua Kartu** | **Did You Know? + Scan Hub** | `Did You Know...` + `629026272976891581.jfif` + `折页.jfif` | Border garis sudut tipis melingkar, fakta unik ("Tahukah Kamu?"), mini diagram fungsi, **QR Code tunggal menuju WebAR**, serta **Nama & NIM**. |

*(Catatan Computer Vision: Semua archetype sengaja mempertahankan tekstur ink-crosshatch, risograph grain, dan detail sirkuit non-repetitif agar kamera MindAR cepat mengunci target tanpa jitter.)*

---

## 4. Pipeline Kerja & Pembagian MCP

1. **Image Asset Generation (`docs/IMAGE-ASSET-PROMPTS.md`)** → Anda generate & kurasi ilustrasi 2D sesuai selera desain Anda, lalu simpan di `assets/2d-illustrations/`.
2. **Card Layout (Figma MCP / Canva MCP)** → Saya bantu susun frame master `8 × 12 cm` (`315×472 px` / 300 DPI) untuk variasi 3-Archetype tersebut, lalu Anda refine langsung di Figma/Canva.
3. **3D Modeling & Export (Blender MCP)** → Membangun 6 file `.blend` dengan sub-mesh bernama (agar bisa *Exploded View* & *Tap Tooltip*), ekspor ke `.glb` (`<= 3 MB`).
4. **WebAR Viewer (`webar/`)** → Bangun MindAR + Three.js app (tap highlight + tooltip + exploded view), deploy HTTPS, cetak QR final, test fisik di HP.
