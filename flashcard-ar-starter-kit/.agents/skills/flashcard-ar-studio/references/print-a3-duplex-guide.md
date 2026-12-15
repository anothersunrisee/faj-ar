# Panduan Cetak Presisi A3+ Bolak-Balik (31,5 × 47 cm)

Standar teknis agar lembaran sisi **Depan (Halaman 1)** dan **Belakang (Halaman 2)** sejajar sempurna ketika dipotong *guillotine* dalam satu tarikan.

---

## 1. Spesifikasi Ukuran Baku Percetakan Indonesia (A3+)
- **Ukuran Kertas A3+:** **`31.5 × 47.0 cm`** (`315 × 470 mm`)
- **Resolusi Cetak:** **`300 DPI`** (`3720 × 5551 px` pada kanvas A3+)
- **Ukuran Kartu Jadi:** **`8.0 × 12.0 cm`** (`945 × 1417 px` pada 300 DPI)
- **Bahan Cetak Disarankan:** Art Carton **310 gsm** + **Laminasi Doff / Matte 2 Sisi** *(wajib doff/matte agar tidak memantulkan lampu ruangan saat kamera AR memindai kartu!)*.

---

## 2. Matematika Posisi Bolak-Balik Presisi (*Long-Edge Duplex Flip*)

Agar sisi belakang tidak meleset saat kertas dibalik di mesin cetak digital A3+:

1. **Grid Terpusat Simetris Sempurna di Tengah Kertas (`W/2`, `H/2`):**
   - Margin Kiri **harus persis sama** dengan Margin Kanan.
   - Margin Atas **harus persis sama** dengan Margin Bawah.
   - Tata letak **3 kolom × 2 baris** (`6 kartu/lembar` = 1 set lengkap):
     - Lebar total grid (`3 × 8.0 cm + 2 × 0.6 cm gutter` = `25.2 cm`) -> Margin kiri & kanan sama-sama `3.15 cm` (jauh dari batas jepit mesin).
     - Tinggi total grid (`2 × 12.0 cm + 1 × 0.6 cm gutter` = `24.6 cm`) -> Margin atas & bawah sama-sama `11.20 cm`.
   - Tata letak **3 kolom × 3 baris** (`9 slot/lembar`, pakai `--rows 3` untuk cetak 6 kartu + 3 duplikat hemat kertas):
     - Tinggi total grid (`3 × 12.0 cm + 2 × 0.6 cm` = `37.2 cm`) -> Margin atas & bawah sama-sama `4.90 cm`.

2. **Pencerminan Horizontal (*Mirror*) Kolom Halaman 2 (Flip Sisi Panjang / Buku):**
   Saat mencetak bolak-balik standar *Long-Edge Flip* (kertas dibalik horizontal kiri-ke-kanan):
   - `col_belakang = (jumlah_kolom - 1) - col_depan`
   - `row_belakang = row_depan`
   Contoh pada grid **3 kolom**:
   - **Halaman 1 (Depan):** `[K1]  [K2]  [K3]`
   - **Halaman 2 (Belakang):** `[B3]  [B2]  [B1]`
   *(Posisi kartu tengah `K2`/`B2` tetap di tengah `W/2`; kartu kiri `K1` pindah ke kanan `B1`; kartu kanan `K3` pindah ke kiri `B3` -> saat kertas dibalik, `K1` tepat membelakangi `B1` dengan deviasi `0.0 mm`!)*

3. **Tanda Potong (*Crop Marks*) & Crosshair Registrasi (`+`):**
   - Gunakan `scripts/impose_a3_duplex.py` agar otomatis menambahkan **garis potong *hairline* sudut** pada *gutter* `6 mm` dan **2 titik silang registrasi (`+`) simetris** di tepi luar atas-bawah supaya operator percetakan dapat menerawang/mengecek ketepatan depan-belakang sebelum memotong.

---

## 3. Cara Menjalankan Skrip Otomatis

```bash
python .agents/skills/flashcard-ar-studio/scripts/impose_a3_duplex.py \
  --front designs/print-cards/front \
  --back  designs/print-cards/back \
  --out   designs/print-ready/flashcard-A3plus-duplex.pdf \
  --cols 3 --rows 2 --gutter-mm 6 --flip long
```

*(Opsi percetakan tertentu memakai balik sisi pendek / tumble? Gunakan `--flip short`, skrip otomatis membalik urutan baris dan memutar kartu belakang 180°).*
