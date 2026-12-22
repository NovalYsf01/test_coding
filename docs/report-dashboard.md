# Dokumentasi Fitur Dashboard Laporan

Dashboard ini menampilkan ringkasan audit operasional dan daftar temuan dari data dummy.

## Fitur

- Header brand dengan logo Alfamart dan building.
- Ringkasan jumlah laporan, prioritas tinggi, menunggu bukti, dan selesai.
- Tabel laporan audit dengan kolom audit, area, temuan, prioritas, status, pemilik, target, dan dampak.
- Search bar tabel untuk mencari nomor audit, area, temuan, status, atau PIC.
- Data laporan dimuat melalui fetch agar alur aplikasi menyerupai integrasi data production.

## Catatan Implementasi

- Aplikasi memakai HTML, CSS, dan JavaScript vanilla.
- Tidak ada dependency runtime eksternal.
- Static server kecil disediakan di `scripts/serve.js` agar fetch JSON berjalan secara lokal.
