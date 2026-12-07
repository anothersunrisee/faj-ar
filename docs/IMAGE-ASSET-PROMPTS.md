# Image Asset Generation Guide & Prompts (Final 6-Card Set)

> **Status: READY FOR GENERATION (v2 — Sesuai Daftar 6 Kartu & 3-Archetype Visual)**  
> Dokumen ini terpisah khusus untuk Anda men-generate dan mengkurasi ilustrasi 2D di luar layout tipografi.  
> **Ukuran Cetak Target Kartu:** `8.0 cm × 12.0 cm` (300 DPI = `945 × 1417 px`).

---

## 1. Aturan Penting Sebelum Generate Gambar

1. **Tanpa Teks di Dalam Ilustrasi (`no text, no letters, no watermark`)**  
   Jangan biarkan AI menuliskan nama komponen atau angka spesifikasi di dalam gambar, karena tipografi + **Nama & NIM** akan dipasang presisi di Figma/Canva.
2. **Pertahankan Tekstur Mikro (Wajib untuk Kualitas Designer & Stabilitas AR Tracking)**  
   Jangan hasilkan gambar flat polos tanpa tekstur. Gunakan gaya *ink crosshatching*, *risograph stipple grain*, atau *gouache texture* agar kaya detail—selain estetis seperti referensi Anda, tekstur ini menjadi **feature points** yang mengunci kamera MindAR dengan stabil.
3. **Aspect Ratio & Padding**  
   - **Untuk `CARD-01` (Full PC Hero)** & **Kartu Seri Hardware**: Generate di rasio **`1:1`** (minimal `1024×1024 px`) dengan jarak aman *padding* 12–15% di semua sisi agar tidak terpotong saat disusun di frame `8 × 12 cm`.
4. **Folder Penyimpanan**:
   - `CARD-01` → `assets/2d-illustrations/full-pc/`
   - `CARD-02` s.d. `CARD-06` → `assets/2d-illustrations/hardware/`
   - Tekstur & Ikon pendukung → `assets/2d-illustrations/badges-textures/`

---

## 2. Style Lock Reference (3 Archetype Anti-Monoton dari `refrence/`)

Tempelkan blok **Style Lock** yang sesuai ke ujung prompt saat generate:

### Style Lock A — "Dark Collector Hero TCG" *(Untuk `CARD-01`: Full PC Setup)*
*Terinspirasi dari `345229127703581709.jfif` (Storm Breakers) & `1072841942463098333.jfif`:*
```text
stylized collectible trading card hero illustration, bold clean dark ink outlines, vibrant cel-shaded highlights with subtle halftone print grain, dynamic angled isometric composition, electric cyan and warm amber energy splash aura behind subject, isolated on solid dark charcoal background (#18181B), crisp graphic clarity, no text, no UI bars, no card frame
```

### Style Lock B — "Editorial Tech Field-Guide / Riso Gouache" *(Untuk `CARD-02`, `CARD-04`, `CARD-06`: Motherboard, RAM, Storage)*
*Terinspirasi dari `@testacc_zmn...` (Aesop/Riso Split) & `Philippine native flora...`:*
```text
editorial risograph and matte gouache illustration style, rich stippled paper grain texture, clean architectural three-quarter isometric angle, tactile printed zine aesthetic, warm mid-century technical field-guide charm, distinct high-contrast hardware component details, isolated on solid flat color background, centered composition with generous margin, no text, no numbers, no mockup frame
```

### Style Lock C — "Sticker-Ink Sketch Pop" *(Untuk `CARD-03`, `CARD-05`: CPU, GPU)*
*Terinspirasi dari `sticker book 1...` (kartu Computer), `Instagram.jfif` & `629026272976891581.jfif`:*
```text
hand-drawn ink sketch illustration with expressive black pen crosshatching and subtle dry-brush texture, layered over a flat matte risograph color block, thick subtle off-white die-cut sticker contour around object, charming indie illustrated card game art style, centered composition with generous padding, no text, no letters, no mockup frame
```

---

## 3. Prompt Per Kartu (6 Kartu Final)

| ID | Kartu | Archetype & Style Lock | Target Simpan | Warna Background | Pasangan 3D Blender (`.glb`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `CARD-01` | **Full PC Setup** | Archetype A (Dark Collector Hero) | `assets/2d-illustrations/full-pc/CARD-01_full-pc.png` | Dark Charcoal `#18181B` | Gabungan 6 alat: Monitor, PC Case, Keyboard, Mouse, Speaker, Webcam |
| `CARD-02` | **Motherboard** | Archetype B (Editorial Field-Guide) | `assets/2d-illustrations/hardware/CARD-02_motherboard.png` | Forest PCB Green `#2E5E4E` | ATX Motherboard (`Socket`, `RAM Slots`, `PCIe`, `VRM`, `CMOS`, `I/O`) |
| `CARD-03` | **CPU (Processor)** | Archetype C (Sticker-Ink Pop) | `assets/2d-illustrations/hardware/CARD-03_cpu.png` | Cobalt Blue `#2B59C3` | Processor (`IHS Cap`, `Die`, `Substrate`, `Gold Pads`) |
| `CARD-04` | **RAM (Memory)** | Archetype B (Editorial Field-Guide) | `assets/2d-illustrations/hardware/CARD-04_ram.png` | Burnt Ochre `#C97A2B` | Dual RAM Sticks (`Heatsink`, `DRAM Chips`, `PCB`, `Gold Notch`) |
| `CARD-05` | **GPU (Graphics Card)** | Archetype C (Sticker-Ink Pop) | `assets/2d-illustrations/hardware/CARD-05_gpu.png` | Terracotta Crimson `#C4493F` | Dual-Fan GPU (`Fans`, `Shroud`, `Copper Heatpipes`, `PCB`) |
| `CARD-06` | **Storage (SSD + HDD)** | Archetype B (Editorial Field-Guide) | `assets/2d-illustrations/hardware/CARD-06_storage.png` | Slate Teal `#356E78` | Gabungan M.2 NVMe SSD + Cutaway 3.5" HDD (`Platter`, `Arm`, `NAND`) |

---

### `CARD-01` — Full PC Setup (Gabungan Semua Perangkat)
- **Target File**: `assets/2d-illustrations/full-pc/CARD-01_full-pc.png`
- **Prompt**:
  > An isometric hero diorama illustration of a complete desktop PC workstation setup arranged harmoniously together: a sleek slim monitor displaying abstract geometric waves, a transparent-side-panel PC tower showing glowing motherboard and fans inside, a compact colorful mechanical keyboard, a wireless ergonomic mouse, twin desktop stereo speakers, and a clip-on webcam perched atop the monitor, subtle dotted connection arcs tying them together, [Style Lock A], no text.

---

### `CARD-02` — Motherboard
- **Target File**: `assets/2d-illustrations/hardware/CARD-02_motherboard.png`
- **Prompt**:
  > A stylized computer ATX motherboard seen from a neat 35-degree isometric top-down angle, clearly showing the central square CPU socket, four vertical RAM memory slots, long horizontal PCIe graphics card slot, round silver CMOS battery, sculpted VRM heatsink blocks, rear I/O ports, and delicate gold copper circuit traces, [Style Lock B], flat muted forest green (#2E5E4E) background, no text, no serial numbers.

---

### `CARD-03` — CPU (Processor)
- **Target File**: `assets/2d-illustrations/hardware/CARD-03_cpu.png`
- **Prompt**:
  > A computer CPU processor microchip angled dramatically in three-quarter perspective to showcase both the brushed metallic square integrated heat spreader (IHS) on top and a clear peek of the intricate golden contact pad grid and tiny surface capacitors underneath along its green PCB edge, [Style Lock C], flat cobalt blue (#2B59C3) square color block backdrop on warm cream border, no text, no brand words.

---

### `CARD-04` — RAM (Memory)
- **Target File**: `assets/2d-illustrations/hardware/CARD-04_ram.png`
- **Prompt**:
  > Two sleek desktop RAM memory modules standing side-by-side at a slight dynamic parallel isometric angle, geometric anodized dark slate heat spreaders with visible black memory IC chips peeking along the lower edge and crisp golden connector pins with an offset notch along the bottom, [Style Lock B], flat burnt ochre (#C97A2B) background, no text, no numbers.

---

### `CARD-05` — GPU (Graphics Card)
- **Target File**: `assets/2d-illustrations/hardware/CARD-05_gpu.png`
- **Prompt**:
  > A modern dual-fan desktop graphics card (GPU) in bold three-quarter isometric view, showing twin sculpted cooling fan blades, angular matte shroud, copper heatpipes curving out of metal heatsink fins on the side, and a gold PCIe edge connector along the bottom, [Style Lock C], flat terracotta crimson (#C4493F) square color block backdrop, no text, no brand logos.

---

### `CARD-06` — Storage (SSD & HDD Combined)
- **Target File**: `assets/2d-illustrations/hardware/CARD-06_storage.png`
- **Prompt**:
  > A balanced two-object educational composition showing computer storage evolution side-by-side in three-quarter isometric view: in the foreground a sleek compact M.2 NVMe SSD stick showing its square controller chip, twin NAND flash chips, and gold M-key pins; right beside it a stylized 3.5-inch HDD hard drive with a semi-cutaway top casing revealing the gleaming circular silver magnetic platter disk and pivoted read-write actuator arm, [Style Lock B], flat slate teal (#356E78) background, no text.

---

## 4. Aset Pendukung (Tekstur Kertas, Frame & Ikon Kategori)

### `TEX-01` — Tekstur Kertas & Risograph Overlay (Untuk Figma/Canva)
- **Target File**: `assets/2d-illustrations/badges-textures/TEX-01_paper-riso-grain.png`
- **Prompt**:
  > Seamless subtle warm off-white cotton card stock paper texture with very fine tactile risograph print grain and micro-fibers, flat top-down uniform lighting, neutral cream tone (#F5EFE6), no shadows, no text, no objects.

### `TEX-02` — Pola Frame Organik / Circuit Motif (Terinspirasi `Philippine native flora...`)
- **Target File**: `assets/2d-illustrations/badges-textures/TEX-02_circuit-pattern-frame.png`
- **Prompt**:
  > Seamless minimalist flat decorative pattern of tiny hand-drawn microchips, circuit traces, geometric brackets, and little stars in muted sage, terracotta, mustard, and slate blue on warm cream background (#F5EFE6), playful risograph zine border motif, flat 2D top-down, no text.

### `ICO-01` — Paket Ikon Kategori Stiker (`System`, `Logic`, `Memory`, `Graphics`, `Storage`)
- **Target File**: `assets/2d-illustrations/badges-textures/ICO-01_category-stickers.png`
- **Prompt**:
  > A clean spaced grid of 6 minimalist hand-drawn indie tabletop card game badge icons on pure solid white background: a desktop monitor, a motherboard trace grid, a CPU chip, a RAM stick, a spinning GPU fan, and a disk platter, bold uniform dark ink outlines with muted pastel fills, no text.

---

## 5. Checklist Kurasi Visual (Sebelum Masuk Figma & Blender)

Setelah Anda generate dan menaruh gambar di folder masing-masing, beri tahu saya untuk review bersama:
- [ ] Proporsi detail tiap komponen komputer akurat (tidak ada jumlah pin/kipas/arm yang aneh dari AI)
- [ ] Tidak ada artefak teks/angka acak
- [ ] Kontras & tekstur cukup padat untuk stabilitas tracking MindAR
- [ ] Siap masuk layout `8.0 cm × 12.0 cm` (300 DPI + Nama & NIM) di Figma/Canva
