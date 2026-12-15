# Flashcard AR Studio — Starter Kit

Paket lengkap *pipeline* & *taste agent* untuk membangun **Flashcard Edukatif Interaktif berbasis WebAR (MindAR + Three.js + Figma + Blender/Gemini 3D)**.

---

## Cara Pakai Cepat (Buat Pemula / Teman)

1. **Extract** seluruh isi ZIP ini ke folder proyekmu.
2. **Masukkan gambar referensi** (inspirasi kartu, *moodboard*, palet warna, foto objek/materi) ke dalam folder **`referensi/`**.
3. **Buka folder ini** di **Antigravity** (IDE / CLI).
4. Pastikan MCP **Figma** sudah login (wajib untuk *auto-build* kartu di Figma). *(Blender MCP opsional — kalau laptop ringan atau tidak ada Blender, agent akan pandu lewat jalur GLB di Gemini Website).*
5. **WebAR 100% Web Sendiri (Bukan Assemblr Edu):** Proyek ini memakai aplikasi web *custom* (`webar/` — MindAR + Three.js) siap *deploy* gratis ke **Vercel** sehingga kamu punya domain HTTPS sendiri, link pendek per kartu (`/namaobjek`), fitur *Explode 3D*, dan bebas *watermark*.
6. Ketik saja ke agent:
   > *"Halo, bantu setup project flashcard AR pertamaku dan cek apakah laptopku kuat untuk Blender."*

Agent otomatis akan:
- Mengecek spesifikasi CPU, RAM, GPU, Python, Node, dan ketersediaan Blender di laptopmu.
- Membaca gambar-gambar yang kamu taruh di `referensi/`.
- Menanyakan tema, jumlah kartu, gaya desain, nama pembuat, dan tautan domainmu.
- Membangun kartu depan & belakang ber-QR unik di Figma + menyiapkan model 3D + menyalakan WebAR siap *deploy* ke Vercel!
- Menyusun file siap cetak **A3+ bolak-balik (`31,5 × 47 cm @ 300 DPI`)** dengan posisi depan-belakang presisi 0 mm beserta *crop marks* agar tinggal dipotong di percetakan.

---

## Struktur Folder
- `.agents/skills/flashcard-ar-studio/` — Otak *skill*, standar estetika (*taste bible*), panduan Figma, panduan Blender vs Gemini GLB, & skrip bantu.
- `referensi/` — Taruh semua gambar inspirasi & foto materi di sini sebelum mulai.
- `assets/` — Tempat penyimpanan *cutout* PNG, model `.blend`/`.glb`, dan hasil compile marker `.mind`.
- `webar/` — Aplikasi WebAR siap jalan lengkap dengan *Viewer 3D*, *Scan AR Kamera*, *QR Generator*, *MindAR Target Compiler*, dan *vanity URL routing* (`/namakartu`).
