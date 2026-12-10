# Al-Muslim — Pendamping Ibadah Harian (`al-muslim-web`)

Platform Ibadah Harian Terpadu berbasis Web (PWA) yang ringan, bebas iklan, dan dapat langsung digunakan tanpa registrasi (*zero-auth friction*).

## Fitur Utama (MVP v1.0)

- **Beranda, Jadwal Sholat & Pengingat Adzan (`/`)**
  - Pemilihan kabupaten/kota seluruh Indonesia (MyQuran API v3) serta deteksi lokasi otomatis via Browser Geolocation API.
  - 8 jadwal waktu harian lengkap (Imsak, Subuh, Terbit, Dhuha, Dzuhur, Ashar, Maghrib, Isya) + konversi tanggal Hijriah.
  - Hitung mundur (*countdown*) real-time menuju waktu sholat wajib berikutnya.
  - Toggle pengingat adzan (Web Notification API) & tombol **Tes Suara Adzan**.
  - Pintasan **Lanjutkan Membaca** dari `localStorage`.
- **Al-Qur'an Digital 30 Juz (`/quran`, `/quran/:nomor`)**
  - Daftar 114 surat dengan pencarian instan dan filter Makkiyah/Madaniyah/Bookmark.
  - Teks Arab RTL (`Amiri` / `Scheherazade New`), transliterasi Latin (dapat disembunyikan), dan terjemahan Kemenag RI.
  - Kustomisasi ukuran huruf Arab (22px, 28px, 34px, 40px) dan **Mode Fokus Baca**.
  - Pemutar audio murottal per ayat maupun surat penuh dengan pilihan Qari internasional dan *sticky mini-player*.
  - Modal **Tafsir Kemenag RI**, **Tandai Terakhir Baca**, dan **Bookmark** ayat.
- **Kumpulan Doa, Dzikir & Tasbih Digital (`/doa`)**
  - Katalog doa harian & dzikir terkategori dengan pencarian kata kunci dan tombol **Salin Bacaan**.
  - **Tasbih Digital** interaktif dengan pilihan target (`33`, `99`, `100`, `∞`), pilihan lafaz dzikir, umpan balik getar (`navigator.vibrate`), dan konfirmasi reset.
- **Alat Bantu Ibadah (`/alat`)**
  - **Kompas Kiblat**: Kalkulasi sudut azimuth menuju Ka'bah (`21.4225° LU, 39.8262° BT`) menggunakan rumus *Great-Circle Bearing* dan dukungan sensor orientasi perangkat (`DeviceOrientationEvent`).
  - **Kalkulator Zakat**: Mode **Zakat Penghasilan** (bulanan) dan **Zakat Maal** (tabungan/deposito/emas) mengacu pada nisab 85 gram emas dan kadar 2,5%.

## Arsitektur & Tech Stack

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS + Lucide React Icons
- **State & Caching**: TanStack Query v5 + Browser `localStorage` (`al_muslim_prefs`, `al_muslim_last_read`, `al_muslim_tasbih`, `al_muslim_bookmarks`)
- **PWA**: `vite-plugin-pwa` (Manifest & Service Worker)

## Menjalankan Proyek Secara Lokal

> Catatan: Pastikan perangkat terhubung ke internet saat instalasi dependensi pertama kali.

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
npm run preview
```
