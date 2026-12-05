# Veritasium Narrative Mode — Panduan Penulisan Pondasi Berbasis Drama Sejarah

Gunakan panduan ini saat artikel membahas **topik pondasi** (*"Apa itu..."*, konsep inti teknologi/desain) atau **asal-usul sebuah solusi rekayasa/UX** yang kekuatan utamanya terletak pada taruhan manusia (*human stakes*) di balik kelahirannya.

Tujuannya dua: membangun fondasi *topical authority* pada kueri dasar sekaligus menjaga alasan kuat bagi manusia untuk tetap mengklik dan membaca hingga tuntas di era *AI Overviews* (*zero-click search*).

---

## 1. Kapan Mode Ini Aktif (Branch Trigger)

Aktifkan **Veritasium Narrative Mode** ketika salah satu kondisi berikut terpenuhi:
- Topik menjawab pertanyaan pondasi dasar (*"Apa itu Internet"*, *"Apa itu DNS"*, *"Apa itu HTTPS"*, *"Apa itu UX"*, *"Apa itu Git"*, *"Apa itu CSS"*).
- Solusi teknis atau prinsip desain lahir dari krisis nyata, ketakutan kegagalan, penolakan institusi, atau dilema sejarah yang terdokumentasi.
- Pengguna secara eksplisit meminta pengemasan sejarah bernuansa ketegangan/drama ala Veritasium.

Biarkan artikel tetap pada **Standard Analytical Mode** (tanpa memaksa drama sejarah) untuk tutorial setup murni, komparasi *tools* terbaru (*X vs Y*), atau ulasan *troubleshooting* singkat.

---

## 2. Harmoni BLUF dan *Cold Open* (Anti-Bentrok SEO vs Drama)

Artikel pondasi harus melayani dua pembaca sekaligus: pembaca terburu-buru (plus *snippet*/AI) dan pembaca yang ingin menikmati alur cerita.

- **`.post-tldr-card` memegang BLUF instan:** Sajikan definisi tajam dan inti manfaat solusi dalam 2–3 poin padat di bagian atas halaman agar niat pencarian terjawab seketika tanpa *pogo-sticking*.
- **Paragraf pembuka tepat di bawah `<h1>` (atau tepat di awal `article.post-prose`) langsung masuk ke *Cold Open*:** Mulai dari satu momen krisis, tekanan, atau rasa takut nyata sang tokoh sebelum solusi ditemukan. Tanpa pengantar buku teks (*"Sejak dahulu kala..."*, *"Di era digital..."*), lalu tutup paragraf pembuka dengan **janji pertanyaan inti** yang mengikat cerita ke mekanisme teknisnya.

---

## 3. Arsitektur 4 Babak (*The Veritasium Arc*)

Petakan struktur `H2`/`H3` pada **TABLE 7 Blueprint** mengikuti empat babak ini (gunakan judul editorial alami, bebas label buku paket seperti *Sejarah X*, *Pengertian X*, atau *Fungsi X*):

1. **Babak 1 — *The Cold Open & Human Stakes* (Krisis & Ketakutan Nyata)**
   - Hadirkan situasi genting sebelum solusi ada. Apa yang terancam rusak, hilang, bocor, atau gagal total jika masalah dibiarkan?
   - Tunjukkan manusia di balik layar: apa beban yang mereka pikul dan kenapa persoalan itu mendesak pada masanya.
2. **Babak 2 — *The Dead Ends & Pushback* (Jalan Buntu & Penolakan)**
   - Uraikan solusi lama atau pendekatan paling masuk akal saat itu, lalu perlihatkan di mana letak kegagalannya.
   - Angkat gesekan nyata: penolakan atasan, cemoohan industri, atau keterbatasan fisik/perangkat keras yang membuat pembaca ikut merasakan jalan buntu (*tension*).
3. **Babak 3 — *The Breakthrough & Mechanism* (Klimaks Teknis + ELI5 + Diagram SVG)**
   - Sajikan lahirnya konsep inti (*"Apa itu X sebenarnya?"*) sebagai **resolusi atas ketegangan Babak 1–2**.
   - Bedah cara kerja mekanismenya dengan bahasa jernih (`eli5`), analogi konkret beserta batas analoginya, dan minimal satu diagram SVG *Before vs After* (`references/svg-annotated-diagrams.md`) yang membandingkan dunia lama yang rapuh dengan mekanisme baru.
4. **Babak 4 — *The Modern Echo & Negative Knowledge* (Gema Hari Ini & Batasan Baru)**
   - Tarik garis lurus dari keputusan sejarah itu ke pengalaman web, produk, atau pengguna hari ini.
   - Penuhi pilar *Information Gain*: jelaskan **kompromi tersembunyi** (*trade-offs*) dan masalah baru yang justru muncul dari solusi tersebut, lalu tutup dengan kerangka keputusan atau cek mandiri 15 menit pada `H2` penutup aplikatif.

---

## 4. Pagar Mutlak: *Documented Stakes*, Nol Drama Fiktif

Kekuatan narasi ala Veritasium lahir karena ketegangannya **sungguh pernah terjadi**, bukan karena prosa dramatis yang dikarang.

- **Wajib berbasis sumber primer:** Setiap ketakutan, frustrasi, perdebatan, atau tekanan waktu tokoh wajib merujuk pada arsip yang bisa diverifikasi: wawancara sejarah lisan (mis. Computer History Museum, IEEE), memoar, surat/RFC asli, makalah awal, atau liputan kontemporer.
- **Tulis ulang alih-alih mengarang batin tokoh:** Jika sumber primer tidak mencatat apa yang dirasakan tokoh secara pribadi, gambarkan **taruhan objektif dan konsekuensi nyatanya** (*"Jika satu simpul pusat itu putus, seluruh jalur komunikasi militer ikut lumpuh"*). Jangan mengarang monolog batin, ekspresi wajah, atau latar sinematik fiktif (*"di tengah hujan malam ia menatap layar dengan jantung berdegup kencang"*).
- **Tandai celah sumber:** Jika satu simpul sejarah penting belum memiliki rujukan primer saat penyusunan, tandai `[PERLU RUJUKAN: ...]` agar diselesaikan pada Stage 3A.

---

## 5. Pola Judul, Ritme, dan Pacing Naratif

- **Pola `H1` (*Historical Stakes / Origin Tension*):**
  - **Kalibrasi emosi & urgensi (relate, bukan clickbait):** Samakan suhu emosi pada frasa pembuka `H1` dan `<title>` dengan tingkat kegentingan ancaman yang *sungguh dirasakan* pada masanya (mis. *"Kiamat Internet 2012, Frekuensi Radio Hampir Habis..."* jauh lebih menggugah daripada pembuka datar *"Saat Frekuensi Radio Hampir Habis..."*). Batas tegas anti-clickbait: setiap klaim genting di judul wajib dibayar tuntas dengan bukti, angka, atau krisis terdokumentasi di badan artikel—bukan janji kosong yang dilebih-lebihkan.
  - `Kiamat Internet 2012, Frekuensi Radio Hampir Habis, Apa Itu Spectrum Crunch dan Bagaimana Nasibnya Kini`
  - `Kenapa Satu File Teks Manual Nyaris Melumpuhkan Internet, dan Bagaimana DNS Menyelamatkannya`
  - `Ketakutan Perang Dingin yang Melahirkan Internet dan Cara Kerja Packet Switching`
  - `Sepuluh Hari Krisis Linux yang Memaksa Linus Torvalds Menciptakan Git`
- **Pacing & *Burstiness*:**
  - Pakai kalimat pendek dan tajam (4–8 kata) tepat di titik kegagalan atau titik balik cerita agar ketegangan terasa.
  - Beri napas analitis lewat paragraf sedang saat membongkar cara kerja teknisnya.
  - Hindari klise melodrama AI (*"takdir dunia berubah selamanya"*, *"sebuah terobosan yang mengguncang peradaban"*, *"sejarah pun mencatat"*). Biarkan kontras antara besarnya risiko dan sederhananya mekanisme solusi yang menciptakan rasa kagum.

---

## 6. Kriteria Selesai (*Narrative Mode Completion Check*)

Sebelum naskah masuk ke publikasi, pastikan seluruh syarat berikut terpenuhi:
- `.post-tldr-card` sudah menjawab definisi inti secara langsung (BLUF) bagi pembaca cepat.
- Pembuka langsung menghadirkan krisis/ketakutan terdokumentasi dan mengikatnya ke mekanisme topik utama.
- Keempat babak (*Stakes -> Dead Ends -> Breakthrough + ELI5/SVG -> Modern Echo + Negative Knowledge*) terasa utuh tanpa label bab buku paket.
- Setiap emosi, kutipan, penolakan, dan tahun kejadian memiliki rujukan primer yang tercantum di `<h2 id="referensi">Referensi</h2>` (nol monolog batin fiktif).
