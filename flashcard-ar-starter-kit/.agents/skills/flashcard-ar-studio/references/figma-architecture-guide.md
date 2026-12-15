# Panduan Teknis Arsitektur Figma (`use_figma`)

Dokumen ini memastikan kartu yang dihasilkan agent **100% nyaman diedit desainer manusia di Figma** sekaligus aman dari *bug* klasik Plugin API.

---

## 1. Aturan Wajib: Pure `GROUP`, Zero Nested `FRAME`, Zero `Shift+A`

Kesalahan umum agent saat membuat desain lewat skrip adalah membungkus setiap blok kecil di dalam `FrameNode` dan mengaktifkan Auto Layout (`layoutMode: "HORIZONTAL" | "VERTICAL"`). Akibatnya desainer tidak bisa menyeret, memutar, atau menumpuk bebas elemen *splash* keluar border.

### Struktur Wajib per Kartu
- **Top-Level Card (`CARD-01`..`N`, `BACK-01`..`N`):** `FRAME` berukuran `315 × 472`, **`layoutMode = "NONE"`**, **`clipsContent = false`**.
- **Semua Lapisan di Dalam Kartu:** Wajib **`GROUP`** (`figma.group(...)`) atau node primitif (`RECTANGLE`, `ELLIPSE`, `VECTOR`, `TEXT`), meliputi:
  - `01_Card_Base_Group` (`GROUP`)
  - `02_Art_Window_Backdrop` (`GROUP` memakai node pertama `Art_Window_Mask` dengan **`isMask = true`** — tidak perlu `Frame` untuk *clipping*!)
  - `03_Hero_Cutout_Group` (`GROUP` di luar masker sehingga *cutout* bisa keluar batas *Art Window*)
  - `04_Splash_Front_And_Breakout` (`GROUP` — berisi sub-grup vektor yang tiap petir/ikon/bintangnya dapat diklik terpisah!)
  - `05_Top_Header_Group` (`GROUP`)
  - `06_Bottom_Card_Body_UI` (`GROUP`)
  - `07_Footer_Group` (`GROUP`)
  - `08_Outer_Rim_Breakout_Sparks` (`GROUP`)

---

## 2. Pola Teknis Penting Figma Plugin API

### A. Mengurai Hasil `figma.createNodeFromSvg()` Agar Tidak Jadi `FRAME`
`figma.createNodeFromSvg(svgStr)` selalu mengembalikan `FrameNode`. Segera pindahkan semua anaknya lalu hapus *frame* sementara tersebut:

```js
function svgToGroup(parent, svgStr, groupName, ox = -20, oy = -20) {
  const f = figma.createNodeFromSvg(svgStr);
  const children = [...f.children];
  for (const ch of children) {
    parent.appendChild(ch);
    ch.x += ox;
    ch.y += oy;
  }
  f.remove();
  if (children.length === 1 && children[0].type === "GROUP") {
    children[0].name = groupName;
    return children[0];
  }
  const g = figma.group(children, parent);
  g.name = groupName;
  return g;
}
```

### B. Trik SVG Breakout Tanpa Terpotong (`viewBox="-20 -20 355 512"`)
Agar elemen *splash* bisa keluar melewati tepi kiri/atas/kanan/bawah kartu (`x < 0` atau `x > 315`):
- Set atribut SVG: `<svg width="355" height="512" viewBox="-20 -20 355 512">`
- Setelah memindahkan anak ke dalam kartu, geser semua anak dengan offset **`ox = -20, oy = -20`** sehingga koordinat `(0, 0)` SVG tepat jatuh di `(0, 0)` kartu dan objek di `x = -8` tetap utuh.

### C. Tipe Paint yang Valid
- Gunakan **`GRADIENT_RADIAL`** dan **`GRADIENT_LINEAR`** (bukan `RADIAL_GRADIENT`).
- Selalu jalankan `await figma.loadFontAsync(...)` sebelum mengubah `.characters` atau `.fontSize`. Gunakan nama style persis (mis. `"Bold"`, `"Medium"`, `"Semi Bold"` bukan `"SemiBold"`).
- **Dilarang** memakai `loadAllPagesAsync`, `setPluginData`, atau `createImageAsync`. Untuk menempelkan PNG lokal transparan:
  1. Buat `RectangleNode` slot di Figma, catat ID-nya.
  2. Panggil tool `upload_assets` dengan `scaleMode: "FIT"` & `currentPageId`.
  3. Unggah berkas PNG via `curl.exe -f -F "file=@path.png;type=image/png" "<submitUrl>"`.

### D. Verifikasi Otomatis Wajib Setelah Build
Jalankan audit cepat di `use_figma` dan pastikan hasilnya **wajib nol**:
- `nestedFrameCount === 0`
- `autoLayoutCount === 0` (`layoutMode !== "NONE"`)
- `missingFonts === 0` (`textNodes.filter(n => n.hasMissingFont).length === 0`)
Lalu ambil `get_screenshot`, unduh, dan lihat visualnya dengan `read_file`.
