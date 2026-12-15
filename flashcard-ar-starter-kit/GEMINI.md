---
description: First-time setup & Flashcard AR Studio pipeline orchestrator when opening this starter kit workspace.
---

# Flashcard AR Studio — Workspace Rule

Ketika user membuka workspace ini untuk pertama kali atau memulai proyek baru:

1. **Aktifkan Skill Utama:** Baca [SKILL.md](./.agents/skills/flashcard-ar-studio/SKILL.md) beserta referensi *taste* di [taste-and-design-bible.md](./.agents/skills/flashcard-ar-studio/references/taste-and-design-bible.md) sebelum mengambil keputusan desain atau kode.
2. **Jangan Langsung Generate:** Pada sesi awal, WAJIB jalankan **Tahap 0 (Cek Kesiapan Laptop & Tools)** dan **Tahap 1 (Scan Folder `referensi/` + Interview Brief Proyek)** sebelum membuat desain Figma, 3D, atau mengedit `webar/`.
3. **Laporkan dengan Jujur:** Setelah mengecek spesifikasi laptop via `scripts/check_laptop_readiness.py`, rekomendasikan apakah user sebaiknya memakai **Jalur A (Blender Lokal/MCP)** atau **Jalur B (Ringan: Prompt GLB via Gemini Website / AI-3D + Validasi Lokal)**, lalu minta konfirmasi user.
4. **Standar Estetika & Hosting Wajib:**
   - **WebAR Mandiri + Hosting Sendiri (Vercel):** Wajib bangun di folder `webar/` (*MindAR 1.2.5 + Three.js 0.149.0*) dan deploy ke **Vercel** (atau *static hosting HTTPS* lain seperti Netlify/Cloudflare Pages) agar punya *custom vanity URL*, *Exploded View*, dan *tap-part* tanpa *watermark*. **DILARANG menyarankan atau memakai platform eksternal seperti Assemblr Edu / Assemblr Studio.**
   - **Anti Full-SVG & Anti Full-Image Card:** DILARANG merender 1 kartu utuh menjadi 1 `<svg>` besar atau menempel gambar AI satu kartu penuh. Wajib pecah menjadi: Hero Cutout PNG transparan (`upload_assets`) + Latar & Splash Vektor modular (`GROUP`) + Primitif & `TextNode` native Figma yang bisa diedit terpisah.
   - **Anti-Slop & Layout Pokémon EX Breakout:** Gunakan tata letak seragam statis (*Art Window* berbingkai emas-hitam dengan *hero cutout* & *splash* menembus border tanpa menutup teks), materi edukatif faktual (tanpa *stat bar* game fiktif seperti `PWR/ATK`), dan **pure `GROUP`** di dalam kartu (`nestedFrameCount = 0`, tanpa `Shift+A` / Auto Layout).
   - Sisi belakang kartu berpasangan 1-on-1 per kartu dengan QR Code + tautan pendek (`domain-kamu.vercel.app/slug`) yang langsung menuju mode Scan AR.
   - **Cetak Presisi A3+ Bolak-Balik (`31,5 × 47,0 cm`):** Wajib gunakan `scripts/impose_a3_duplex.py` agar posisi kartu halaman depan (`Page 1`) dan halaman belakang termirror (`Page 2`) simetris presisi lengkap dengan *crop marks* untuk pemotongan satu kali jalan (*guillotine*).
