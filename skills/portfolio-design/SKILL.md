---
name: portfolio-design
description: Gunakan saat merancang atau mengimplementasikan ulang section portofolio Rayport agar konsisten dengan arah Dark Editorial × Digital Lab dan responsif.
---

# Portfolio Design

Sebelum mengubah tampilan, baca `docs/PRD.md` dan `docs/DESIGN.md` dari root proyek. Periksa section terkait di `src/sections`, navigasi di `src/components`, dan data di `src/data/data.js`.

## Cara bekerja

1. Identifikasi tujuan section dan konten yang perlu tetap tersedia.
2. Gunakan token, spacing, dan pola latar dari panduan desain. Pertahankan identitas merah-hitam.
3. Pilih efek React Bits hanya jika membantu hierarki atau interaksi. Periksa API komponen yang digunakan dan hindari memasang efek yang sama berulang tanpa manfaat.
4. Rancang layout mobile bersama desktop. Pastikan aksi dapat dijalankan dengan keyboard dan sentuhan, serta sediakan fallback untuk WebGL dan reduced motion.
5. Periksa hasil pada 360, 768, dan 1440 px. Jalankan build dan lint jika implementasi berubah, lalu laporkan hasil dan keterbatasan yang ditemukan.

Pertahankan data dan tautan asli kecuali pengguna meminta perubahan. Jangan mengarang pengalaman, sertifikat, atau hasil proyek.
