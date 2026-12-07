# faj.ar — Flashcard AR Pembelajaran Komputer

Media pembelajaran interaktif berbasis **Custom WebAR (`MindAR 1.2.5` + `Three.js 0.149.0`)** dan pemodelan 3D **Blender** (`.glb`) untuk proyek **UAS Grafika Komputer**. Dirancang agar 6 flashcard berukuran `8.0 × 12.0 cm` dapat dipindai langsung dari browser HP tanpa menginstal aplikasi tambahan.

## Daftar Kartu (6 Target)

| Kode | Nama Kartu | Fitur Interaksi 3D | Berkas Model |
| :--- | :--- | :--- | :--- |
| `01` | Full PC Setup | Tap-part highlight + tooltip, Exploded View | `webar/models/CARD-01_full-pc.glb` |
| `02` | Motherboard | Tap-part highlight + tooltip, Exploded View | `webar/models/CARD-02_motherboard.glb` |
| `03` | Processor (CPU) | Tap-part highlight + tooltip, Exploded View | `webar/models/CARD-03_cpu.glb` |
| `04` | RAM Memory | Tap-part highlight + tooltip, Exploded View | `webar/models/CARD-04_ram.glb` |
| `05` | Graphics Card (GPU) | Rotasi kipas ganda real-time, Exploded View, Tap tooltip | `webar/models/CARD-05_gpu.glb` |
| `06` | Storage (SSD & HDD) | Piringan HDD berputar, Exploded View, Tap tooltip | `webar/models/CARD-06_storage.glb` |

## Struktur Direktori

```text
flashcard-AR/
├── assets/
│   ├── 3d-models/          # Source .blend, hasil export .glb, dan models-manifest.json
│   └── markers/            # Gambar marker 6 kartu (PNG) + compiled targets.mind
├── designs/
│   └── figma-exports/      # Preview deck v1/v2 dan template sisi belakang kartu
├── docs/                   # PRD, brainstorm plan, dan daftar prompt ilustrasi
└── webar/                  # Aplikasi web statis siap deploy (Root Directory Vercel)
    ├── index.html          # Viewer 3D interaktif + Mode Scan AR kamera
    ├── qr.html             # Generator QR Code siap cetak (PNG 600×600)
    ├── compiler.html       # Kompilator target gambar MindAR (.mind)
    ├── vercel.json         # Konfigurasi header kamera & caching statis Vercel
    ├── css/styles.css
    └── js/
        ├── app.js
        └── cards-config.js
```

## Menjalankan Secara Lokal

Karena browser membatasi ES Modules pada `file://`, jalankan server HTTP lokal di folder `webar/`:

```powershell
python -m http.server 8080 --directory webar
```

Buka `http://localhost:8080/index.html` untuk **Preview 3D** dan **Scan AR** (pada localhost atau HTTPS), `http://localhost:8080/qr.html` untuk **Generator QR**, dan `http://localhost:8080/compiler.html` untuk kompilasi ulang `targets.mind`.

## Deploy ke Vercel (Dari GitHub)

1. Push repository ini ke GitHub.
2. Di **Vercel Dashboard** → **Add New Project** → pilih repository ini.
3. Atur konfigurasi berikut:
   - **Root Directory**: `webar`
   - **Framework Preset**: `Other`
   - **Build Command**: *(kosongkan)*
   - **Output Directory**: *(kosongkan)*
4. Setelah deploy selesai dan memperoleh URL HTTPS produksi (mis. `https://faj-ar.vercel.app`), buka `/qr.html` pada domain tersebut untuk mengunduh **QR PNG (600×600)** siap tempel ke desain cetak kartu.
