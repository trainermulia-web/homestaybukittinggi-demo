# Homestay Bukittinggi — Demo Realistis

Bahasa visual: **UI kit v2 · Casual premium** (gaya pertama: forest green
`#135c49`, sage, mint, krem, oranye lembut `#d98753`, kartu membulat lembut)
diterapkan ke layout website booking penuh.

Prototipe UI/UX mobile-first + web desktop untuk homestaybukittinggi.com.
**Seluruh data adalah contoh (demo):** 10 properti fiktif di kawasan Bukittinggi
(Jam Gadang, Ngarai Sianok, Mandiangin, Guguk Panjang, Aur Kuning, Panorama),
harga, rating, ulasan, kalender ketersediaan, dan nomor WhatsApp
(+62 812-0000-0000) bukan data bisnis nyata. Tidak terhubung ke backend,
pembayaran, atau domain produksi.

## Fitur demo
- Beranda produk nyata: hero pencarian (kawasan, tanggal, tamu), chips kawasan,
  homestay unggulan, promo harga coret, destinasi sekitar, testimoni, keunggulan
- Katalog 10 homestay: badge, rating + jumlah ulasan, jarak ke Jam Gadang,
  kapasitas, fasilitas, harga promo
- Filter/sortir nyata: teks, kawasan, harga maks, rating, tamu, fasilitas + empty state
- Detail kaya: galeri, fasilitas, peta ilustrasi jarak landmark, kalender
  ketersediaan demo, aturan rumah, ulasan, rincian harga transparan
  (malam × harga + layanan 5% + pajak 10%), CTA Pesan + Chat WhatsApp (demo)
- Alur booking simulasi: detail → tanggal/tamu → ringkasan → pembayaran →
  kode `HB-DEMO-…` status "Menunggu konfirmasi" → bisa dibatalkan
- Favorit, pesanan, dan akun demo tersimpan di `localStorage` (persisten setelah reload)
- Responsif: layout web penuh di desktop, tab bar bawah di mobile,
  `prefers-reduced-motion`, fokus keyboard terlihat, target sentuh ≥44px, OG meta

## Menjalankan
Buka `index.html` langsung, atau serve statis:
`python3 -m http.server 8000` lalu buka http://127.0.0.1:8000

## Test
`node --check app.js && node test-demo.cjs`

## Rilis / cache
GitHub Pages mengirim `Cache-Control: max-age=600` dan HP bisa menyimpan
`styles.css`/`app.js` lama, jadi `index.html` mereferensikan keduanya dengan
query versi (`styles.css?v=...`, `app.js?v=...`). **Naikkan `?v=` yang sama
di kedua referensi setiap rilis** yang mengubah CSS/JS, supaya pengunjung
langsung dapat file baru tanpa hard-refresh.

## Foto
Foto yang sudah ada di repo (`assets/ngarai.webp`, `marapi.webp`, `kayu.webp`,
`pagi.webp`, ilustrasi Unsplash dari versi sebelumnya) dipakai ulang.
Properti tambahan memakai ilustrasi SVG buatan sendiri
(`assets/stay-05.svg` … `stay-12.svg`) karena jalur push connector hanya
mendukung file teks UTF-8. Foto stok Unsplash sempat diunduh dan dikompres
lokal, tapi tidak bisa dipush sebagai biner lewat connector.
Wajib diganti foto asli berizin sebelum publikasi sebagai bisnis nyata.

## Langkah ke data nyata
1. Daftar homestay asli + foto berizin + harga/kamar nyata
2. Nomor WhatsApp bisnis + booking engine / channel manager satu stok dengan OTA
3. Backend ketersediaan & pembayaran (QRIS/VA), akun sungguhan
