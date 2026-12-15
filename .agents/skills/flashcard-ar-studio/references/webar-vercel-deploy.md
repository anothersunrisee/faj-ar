# Panduan Deploy WebAR Mandiri di Vercel (Tanpa Assemblr Edu)

Seluruh flashcard AR dalam kit ini memakai **aplikasi web milik sendiri (`webar/`)** berbasis **MindAR 1.2.5 + Three.js 0.149.0**. Kamu memegang kontrol penuh: **tanpa *watermark*, tanpa kuota akun pihak ketiga, mendukung *Exploded View*, *klik-part 3D*, dan *vanity URL* pendek (`/namakartu`)**.

---

## 1. Penyesuaian Web untuk Proyek Baru (`webar/`)

Sebelum deploy, pastikan 4 file ini sinkron dengan kartu proyek barumu:
1. **`webar/js/cards-config.js`:** Daftar `CARDS` (`id`, `targetIndex: 0..N-1`, `code`, `shortName`, `title`, `accent`, `glb`, `markerImg`, `parts`).
2. **`webar/js/app.js` (`CARD_ROUTE_SLUGS`):** Daftarkan *slug* pendek sesuai kartu, misal `jantung: 0`, `otak: 1`.
3. **`webar/vercel.json` (`rewrites`):** Daftarkan setiap `/{slug}` agar me-*rewrite* ke `/index.html` lengkap dengan header `Permissions-Policy: camera=(self)`. Pertahankan `"trailingSlash": false`.
4. **`webar/index.html` (`<base href="/" />`)**: Pastikan `<base href="/" />` tetap ada di dalam `<head>` agar aset (`./models/`, `./markers/`, `./css/`, `./js/`) tetap terbaca benar walau dibuka dari URL `https://domainmu.vercel.app/<slug>`.
5. **`webar/qr.html`:** Ubah daftar tombol `.preset-pill` dan placeholder domain ke nama domain proyekmu.

---

## 2. Mengapa Harus HTTPS / Vercel untuk Kamera HP?
Browser seluler (Android Chrome & iOS Safari) memblokir API kamera `getUserMedia()` pada alamat HTTP biasa (kecuali `localhost`). Deploy ke **Vercel** otomatis memberi sertifikat **HTTPS gratis** dan *CDN cache* cepat untuk file `.glb` & `.mind`.

---

## 3. Cara Deploy ke Vercel (Gratis)

### Opsi 1 — Lewat GitHub + Vercel Dashboard *(Paling Mudah)*
1. Push proyek ini ke repository GitHub (pastikan tidak meng-commit file rahasia seperti `.env.local`).
2. Buka **vercel.com** -> **Add New Project** -> pilih repo GitHub proyekmu.
3. Isi pengaturan project:
   - **Root Directory:** `webar`
   - **Framework Preset:** `Other`
   - **Build Command:** *(kosongkan)*
   - **Output Directory:** *(kosongkan)*
4. Klik **Deploy**. Dalam ~20 detik kamu mendapat alamat HTTPS produksi, misalnya `https://projekmu.vercel.app`.

### Opsi 2 — Langsung Lewat Vercel CLI dari Folder `webar/`
Jika Node.js tersedia dan kamu ingin *deploy* cepat tanpa push Git dulu:
```bash
cd webar
npx vercel --prod
```
*(Saat ditanya setup pertama kali, pastikan direktori project adalah `webar` dan skip build command).*

---

## 4. Kompilasi Marker & Uji HP Nyata
1. Taruh gambar kartu depan hasil export Figma di `webar/markers/`.
2. Buka `https://<domain-kamu>.vercel.app/compiler.html` (atau `http://localhost:8080/compiler.html`), tekan **Compile → targets.mind**, lalu simpan file unduhan sebagai `webar/markers/targets.mind` dan deploy ulang.
3. Tes ketik langsung `https://<domain-kamu>.vercel.app/<slug>` di browser HP atau scan QR dari kartu belakang: halaman wajib langsung membuka mode **Scan AR** dan mengaktifkan kamera belakang.
