# Laporan Audit Operasional

Dashboard vanilla HTML, CSS, dan JavaScript untuk simulasi test coding monitoring laporan audit.

## Menjalankan Project

```bash
npm run dev
```

Buka `http://localhost:3000`.

Project ini tidak memiliki dependency eksternal, jadi `npm install` tidak wajib. `package.json` hanya dipakai untuk menyediakan command standar `npm run dev`.

## Tech Stack

- HTML
- CSS
- JavaScript vanilla
- Node.js built-in static server

## Fitur Utama

- Masthead compact berisi `Alfamart | building`, label `Test Interview`, tanggal pantau, dan total laporan.
- Summary card berisi audit hari ini, prioritas tinggi, menunggu bukti, dan selesai.
- Search bar pada tabel untuk mencari laporan audit.
- Warna utama memakai token Alfamart: merah, kuning, dan biru.
- Tabel lima laporan dummy dimuat dari file JSON.

## Struktur

- `index.html`: markup utama dashboard.
- `styles.css`: styling dashboard dan token warna Alfamart.
- `script.js`: fetch data, summary, render tabel, dan search.
- `public/data/audit-reports.json`: data dummy laporan.
- `public/Alfamart-Emblem-small.png` dan `public/Building-Logo.png`: asset header.
- `docs/report-dashboard.md`: dokumentasi fitur.

## Instruksi Singkat Kandidat

Dashboard ini diasumsikan sudah live production dan dipakai user internal setiap hari. Saat ini kondisinya bermasalah. Periksa aplikasinya, cari masalahnya, lalu perbaiki.

Clue dari keluhan user (urutannya acak):

- "Klik nomor audit malah lompat ke atas halaman."
- "Search tidak pernah menemukan apa-apa."
- "Laporan hari ini kosong semua, padahal jam 10 ada rapat."

Ketentuan:

- Waktu pengerjaan saat interview 15 menit. Kalau belum selesai, boleh dilanjutkan setelahnya.
- Tentukan sendiri mana yang dikerjakan lebih dulu, dan jelaskan alasannya.
- Kerjakan sambil share screen, dan ceritakan apa yang sedang dicek.
- Boleh memakai AI, asalkan bisa menjelaskan hasilnya.
- Di akhir, jelaskan penyebab masalahnya, cara memastikan sudah beres, dan apa yang belum selesai.

Batasan:

- Jangan menulis ulang seluruh halaman.
- Jangan menambah dependency baru.
- Jangan menulis data laporan langsung di `script.js`.
- Pertahankan tampilan dashboard yang sudah ada.

Pengumpulan:

1. Clone repository ini, lalu kerjakan di komputer sendiri.
2. Buat satu commit untuk setiap masalah yang diperbaiki, dengan pesan yang jelas.
3. Saat 15 menit habis, commit dulu hasil yang ada, walaupun belum selesai.
4. Buat repository baru di akun GitHub sendiri dengan visibility **Private**, tanpa README. Jangan memakai fork.
5. Push hasilnya ke repository tersebut:

   ```bash
   git remote set-url origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```

6. Undang `NovalYsf01` sebagai collaborator lewat Settings > Collaborators, lalu kirim link repository-nya ke pewawancara.
