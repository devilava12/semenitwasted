# Standar Diagram Editorial SVG & Annotated UI Mockup (`semenitwasted`)

Gunakan panduan ini sebagai **standar utama visual inline** di dalam artikel teknis, UI/UX, *design systems*, *frontend*, dan *product support* agar pembaca langsung menangkap inti perbandingan atau alur kerja dalam 2–3 detik.

---

## 1. Kapan Memilih Format Ini

- **Perbandingan *Before vs After* atau *Do vs Don't*:** Tampilkan perbedaan kualitas UI/UX secara langsung (misalnya dialog *cookie* timpang vs setara, layar penuh pop-up vs ruang fokus tenang).
- **Alur sistem atau arsitektur:** Tampilkan arah data/proses (*Main Thread vs Compositor*, *Client -> Server*, alur validasi) dengan kotak, panah, dan label singkat bahasa Indonesia.
- **Anatomi komponen:** Sorot bagian tombol, *padding*, *hit target*, atau hierarki kontras dengan panah anotasi.

---

## 2. Aturan Kontras Ekstrem (*Squint Test* 0,5 Detik)

Dua kartu monokrom dengan kerangka identik akan terlihat sama saat dipindai cepat. Terapkan **empat pembeda ekstrem** pada setiap diagram *Before vs After*:

1. **Kepadatan vs Ruang Kosong (*Density Contrast*):**
   - Panel **Before** dibuat terasa sesak, tergelapkan *overlay* (`opacity="0.14"`), penuh elemen bertumpuk, atau timpang secara proporsi (misalnya tombol dominan raksasa melawan teks mikroskopis `9.5px`).
   - Panel **After** wajib menyisakan **50–65% ruang kosong lega** dengan 1 titik fokus jernih atau dua elemen kembar simetris 50/50.
2. **Penanda Semantik Tegas (`✕` vs `✓`):**
   - Panel **Before:** Bingkai garis putus-putus (`stroke="#C23B3B" stroke-dasharray="6 4"`), *badge* pil merah editorial `#C23B3B` bertuliskan `✕ BEFORE: ...`, dan teks kesimpulan bawah berwarna `#C23B3B`.
   - Panel **After:** Bingkai garis utuh (`stroke="var(--color-shadow, #450D50)" stroke-width="2"`), *badge* pil `var(--color-shadow, #450D50)` bertuliskan `✓ AFTER: ...`, dan teks kesimpulan bawah berwarna `var(--color-shadow, #450D50)`.
3. **Jarak Pemisah Bersih (*Clean Gutter*, Tanpa Panah Tengah):** Pisahkan panel **Before** (`x="10" width="414"`) dan **After** (`x="456" width="414"`) dengan ruang kosong bersih selebar `32px` tanpa lingkaran atau ikon panah di tengah. Gunakan panah hanya di dalam alur langkah vertikal/proses (`1 → 2 → 3`), bukan sebagai pemisah antar-panel perbandingan.
4. **Ringkasan Akibat di Dasar Panel:** Tulis 1 baris judul tebal + 1 baris akibat nyata bagi pengguna di bagian bawah masing-masing panel (maksimal ~8 kata per baris, 0 em dash).

---

## 3. Token Warna Wajib (Otomatis Mendukung Light & Dark Mode)

Selalu gunakan CSS custom properties dari `blog.css` dengan nilai *fallback* agar diagram otomatis beradaptasi saat pengunjung berpindah ke `[data-theme="dark"]`:

| Peran Visual | Nilai CSS Variable Wajib |
| :--- | :--- |
| Latar bingkai luar & kartu bersih | `var(--surface, #FCFAFD)` |
| Latar panel lunak / area sekunder | `var(--surface-soft, #F5F0F8)` |
| Garis batas netral & elemen pasif | `var(--border, #E4DCE9)` |
| Teks utama & tombol solid dominan | `var(--text-primary, #211B28)` |
| Teks penjelas sekunder | `var(--text-secondary, #756A7D)` |
| Teks samar / opsi tersembunyi | `var(--text-muted, #9E93A6)` |
| Aksen fokus, `✓ AFTER`, panah alur internal, simbol `=` | `var(--color-shadow, #450D50)` |
| Penanda masalah `✕ BEFORE` & sorotan cacat | `#C23B3B` (teks di atasnya `#FFFFFF`) |
| Font diagram | `var(--font-sans, Rubik, system-ui, sans-serif)` |

> **Kontras teks di atas tombol gelap (`var(--text-primary)`):** Selalu isi teks tombol dengan `fill="var(--surface, #FCFAFD)"` agar tetap terbaca baik di Light Mode maupun Dark Mode.

---

## 4. Kerangka HTML/SVG Siap Pakai

```html
<figure class="post-inline-figure" style="margin: 32px 0;">
  <div style="background: var(--surface, #FCFAFD); border: 1px solid var(--border, #E4DCE9); border-radius: 12px; padding: 16px; box-shadow: var(--shadow-depth, 4px 4px 4px rgb(69 13 80 / 12%));">
    <svg viewBox="0 0 880 410" role="img" aria-labelledby="svg-[id]-title svg-[id]-desc"
      style="width: 100%; height: auto; display: block; font-family: var(--font-sans, Rubik, system-ui, sans-serif);">
      <title id="svg-[id]-title">[Judul singkat diagram]</title>
      <desc id="svg-[id]-desc">[Deskripsi aksesibilitas perbandingan Before vs After]</desc>

      <!-- PANEL KIRI: BEFORE (stroke="#C23B3B" stroke-dasharray="6 4") -->
      <rect x="10" y="10" width="414" height="390" rx="12" fill="var(--surface-soft, #F5F0F8)" stroke="#C23B3B" stroke-width="1.6" stroke-dasharray="6 4"/>
      <rect x="28" y="26" width="224" height="26" rx="13" fill="#C23B3B"/>
      <text x="140" y="43" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="0.04em" fill="#FFFFFF">&#x2715; BEFORE: [LABEL]</text>
      <!-- Area mockup sesak / timpang: x=28..406, y=64..316 -->

      <!-- PANEL KANAN: AFTER (stroke="var(--color-shadow, #450D50)") -->
      <rect x="456" y="10" width="414" height="390" rx="12" fill="var(--surface, #FCFAFD)" stroke="var(--color-shadow, #450D50)" stroke-width="2"/>
      <rect x="474" y="26" width="224" height="26" rx="13" fill="var(--color-shadow, #450D50)"/>
      <text x="586" y="43" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="0.04em" fill="var(--surface, #FCFAFD)">&#x2713; AFTER: [LABEL]</text>
      <!-- Area mockup lapang / simetris: x=474..852, y=64..316 -->
    </svg>
  </div>
  <figcaption class="post-figure-caption">[Caption editorial 1–2 kalimat, 0 em dash]</figcaption>
</figure>
```

---

## 5. Checklist Kelulusan Diagram

- [ ] **Lolos *Squint Test*:** Sisi *Before* dan *After* tampak berbeda ekstrem secara kepadatan/proporsi dalam 0,5 detik.
- [ ] **Otomatis Dark Mode:** Seluruh latar, garis, dan teks memakai CSS variable (`var(--...)`) kecuali aksen merah `#C23B3B` & teks putihnya `#FFFFFF`.
- [ ] **Aksesibel & Responsif:** Memakai `viewBox` (tanpa ukuran piksel kaku), `role="img"`, `aria-labelledby`, `<title>`, `<desc>`, dan `<figcaption>`.
- [ ] **Tanpa Panah Pemisah Tengah:** Panel *Before* dan *After* dipisahkan oleh ruang kosong simetris (`32px`) tanpa lingkaran/ikon panah di tengah.
- [ ] **Teks Ringkas & Bebas Em Dash:** Seluruh label singkat dalam bahasa Indonesia alami, tidak saling tumpang tindih, dan 0 em dash (`—`).
- [ ] **Batas Lebar Teks & Ruang Napas Margin (`>= 16px`):** Hitung perkiraan lebar tiap teks label/subjudul (`jumlahKarakter * fontSize * 0.58`) terhadap tepi dalam kartu atau pil status di sisi kanan; pastikan selalu tersisa ruang bebas minimal `16px` tanpa *overflow*, serta cocokkan jumlah objek yang disebut di `<desc>` dengan elemen nyata di SVG.
