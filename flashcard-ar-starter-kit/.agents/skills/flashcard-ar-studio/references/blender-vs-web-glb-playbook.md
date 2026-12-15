# Playbook Jalur 3D: Blender Lokal vs Prompting Gemini Website

Pilih jalur pembuatan aset 3D `.glb` berdasarkan hasil skrip `check_laptop_readiness.py`:

---

## Jalur A — Blender Lokal / Blender MCP (`FULL_PIPELINE_BLENDER` atau `HYBRID_BLENDER_LIGHT`)

Cocok untuk laptop ber-RAM >= 8–16 GB dan punya Blender terpasang.

### Standar Modeling & Ekspor WebAR
1. **Hierarki Objek (`Part_*`):** Pisahkan komponen penting sebagai objek/mesh tersendiri dengan nama deskriptif berawalan `Part_` (misal `Part_CPU_Socket`, `Part_RAM_Slots`, `Part_IHS`) supaya fitur klik-part dan *Exploded View* bekerja di WebAR.
2. **Proporsi & Realisme:** Gunakan material `Principled BSDF` bersih dengan tekstur prosedural atau peta 1K–2K (hindari warna plastik datar tanpa variasi *roughness*/*metallic*).
3. **Skala & Pivot:** Terapkan transform (`Ctrl+A` Apply All Transforms), pusatkan objek di origin `(0, 0, 0)`, dengan bentang ukuran terpanjang sekitar `1.0 – 1.8 meter`.
4. **Pengaturan Ekspor glTF/GLB (`MindAR + Three.js 0.149.0`):**
   - Format: **glTF Binary (`.glb`)**
   - **`export_draco_mesh_compression_enable = False`** (**WAJIB OFF**, karena viewer WebAR bawaan tidak mengunduh decoder Draco eksternal agar tetap super ringan!)
   - **`export_image_format = 'WEBP'`** untuk memadatkan ukuran tekstur di bawah **1–2 MB** per kartu.
   - `export_apply = True` (terapkan modifier sebelum ekspor).
   - Simpan hasil di `webar/models/CARD-0X_nama.glb` lalu cek memakai `validate_glb.py`.

*(Catatan laptop kelas `HYBRID_BLENDER_LIGHT`: gunakan Viewport Solid/Material Preview atau Eevee, hindari render Cycles resolusi 4K, dan batasi poligon tiap model < 60.000 tris.)*

---

## Jalur B — Laptop Ringan / Tanpa Blender: Prompting `.glb` Lewat Gemini Website (`LITE_GEMINI_WEB_GLB`)

Jika laptop teman RAM-nya <= 8 GB, tidak ada GPU khusus, atau tidak ingin menginstal Blender, ada **2 cara ampuh** memakai **Gemini Website (`gemini.google.com`)**:

### Metode B1 — Gemini Canvas Web App (Three.js Prosedural + Tombol Ekspor `.glb` Langsung) *(Rekomendasi Utama untuk Multi-Part & Explode!)*
Di **Gemini Website** (aktifkan mode **Canvas**), tempel prompt ini dan sesuaikan bagian `[OBJEK]`:

```text
Buatkan aplikasi HTML tunggal interaktif dengan Three.js (r149 module CDN + OrbitControls + GLTFExporter) untuk membangun model 3D edukatif realistis dari "[NAMA OBJEK, mis. Sel Hewan / Jantung Manusia / CPU / Tata Surya]".

Syarat wajib teknis agar kompatibel dengan MindAR WebAR saya:
1. Pisahkan bagian-bagian komponen utamanya menjadi child Group bernama persis diawali "Part_", yaitu:
   - Part_[Komponen1]
   - Part_[Komponen2]
   - Part_[Komponen3]
   - Part_[Komponen4]
2. Gunakan bentuk geometri komposit yang detail, proporsional, tidak seperti kubus/bola mainan biasa. Buat tekstur detail (garis, label nomor, gradien material, kekasaran) lewat HTML5 CanvasTexture pada MeshStandardMaterial.
3. Letakkan titik pusat seluruh model tepat di (0, 0, 0) dengan ukuran maksimal panjang/lebar sekitar 1.4 unit.
4. Sediakan tombol "Simulasikan Exploded View" untuk uji coba, serta tombol utama "Download Model (.glb)" menggunakan Three.js GLTFExporter.parse(sceneGroup, { binary: true }) tanpa kompresi Draco.
5. Pastikan hasilnya langsung tampil di Canvas dengan pencahayaan studio terang.
```

**Alur setelah Gemini selesai:**
1. Putar & cek bentuk objek langsung di panel preview Canvas Gemini; minta revisi jika kurang realistis atau ada bagian yang belum pas.
2. Klik **`Download Model (.glb)`** yang ada di Canvas.
3. Pindahkan file `.glb` yang terunduh ke `webar/models/CARD-0X_nama.glb`.
4. Jalankan validator kita untuk melihat daftar otomatis nama `Part_*` di dalam GLB tersebut:
   ```bash
   python .agents/skills/flashcard-ar-studio/scripts/validate_glb.py webar/models/CARD-0X_nama.glb
   ```
5. Berikan output nama node tersebut kepada agent Antigravity untuk otomatis disambungkan ke `webar/js/cards-config.js`!

---

### Metode B2 — Gemini Image Turnaround + Konversi Image-to-3D Web (Tripo3D / Meshy / Hunyuan3D)
Cocok untuk bentuk organik sangat kompleks (mis. tengkorak, patung bersejarah, organisme) yang sulit dirakit memakai geometri prosedural Three.js:

1. **Prompt di Gemini Website (Buat Gambar Referensi 3D Bersih):**
   ```text
   Buatkan ilustrasi studio 3D render tampak 3/4 isometrik penuh dari "[OBJEK]" dengan bentuk realistis akurat. Latar belakang abu-abu muda polos bersih tanpa teks, tanpa efek asap, pencahayaan studio merata agar seluruh siluet dan detail permukaan terlihat tajam.
   ```
2. Unggah gambar bersih tersebut ke layanan web **Image-to-3D** (seperti Tripo Studio, Meshy, atau Tencent Hunyuan3D), lalu unduh hasil berformat **`.glb`** *(pilih opsi poligon rendah / "Low-poly / Game Ready" < 30k faces & tekstur 1024px)*.
3. Taruh hasilnya ke `webar/models/` lalu validasi dengan `validate_glb.py`. Jika file > 3 MB atau berformat satu mesh tunggal, minta agent Antigravity mengatur skala/rotasi di `webar/js/cards-config.js` (atau bila memakai Tripo/Meshy dengan kompresi Draco, matikan opsi Draco saat ekspor atau buka sebentar di `gltf.report` di browser lalu Export Non-Draco WebP GLB!).
