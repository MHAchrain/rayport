# Rayport — Product Requirements

## Tujuan

Redesign portofolio MH Achrain (Ray) sebagai Frontend Developer & UI/UX Designer dengan arah Dark Editorial × Digital Lab. Pengunjung perlu cepat memahami profil, melihat karya, dan menemukan cara menghubungi Ray.

## Pengguna

- Recruiter dan hiring manager yang menilai kemampuan frontend dan desain.
- Calon klien atau kolaborator yang ingin melihat contoh karya dan kontak.

## Ruang lingkup

Pertahankan situs satu halaman berbasis React + Vite dan konten yang sudah ada di `src/data/data.js`. Redesign mencakup navigasi, hero, about, skills, sertifikat, proyek, perjalanan, kontak, dan footer. Urutan awal mengikuti situs saat ini. Perubahan urutan dapat dipertimbangkan saat membedah tiap section.

## Kebutuhan fungsional

- Navigasi mengarah ke section yang benar dan tetap dapat digunakan di layar kecil.
- Hero menampilkan nama, peran, ringkasan, serta CTA menuju proyek dan kontak.
- About menampilkan profil dan React Bits Lanyard 3D yang dapat digeser. Mode reduced motion memakai kartu statis.
- Skills menampilkan kelompok kemampuan dan teknologi yang tersedia.
- Sertifikat menampilkan gambar dan judul yang dapat dibaca, termasuk lewat sentuhan.
- Proyek menampilkan gambar, judul, kategori, teknologi, deskripsi, dan tautan yang valid. Tautan placeholder tidak ditampilkan sebagai aksi aktif.
- Perjalanan menampilkan pengalaman secara kronologis sesuai data.
- Kontak menyediakan email dan tautan sosial yang tersedia.

## Pengalaman dan batasan

- Identitas merah-hitam dipertahankan dengan tipografi editorial dan detail teknis yang ringan.
- Mobile, tablet, dan desktop memiliki tata letak yang nyaman tanpa overflow horizontal.
- Konten dan aksi utama tetap tersedia tanpa hover atau animasi.
- Hormati `prefers-reduced-motion`; sediakan fallback untuk efek WebGL.
- Gunakan React Bits secara selektif. Pilih komponen berdasarkan fungsi dan periksa API sebelum integrasi.
- Backend baru, perubahan identitas pribadi, dan penambahan klaim pengalaman berada di luar cakupan awal.

## Kriteria penerimaan

- Semua anchor dan tautan yang ditampilkan bekerja sesuai tujuan.
- Pada lebar 360, 768, dan 1440 px, teks terbaca, CTA dapat diakses, dan tidak ada overflow horizontal.
- Navigasi keyboard memiliki indikator fokus yang terlihat. Gambar informatif memiliki teks alternatif.
- Mode reduced motion tetap menampilkan seluruh informasi.
- `pnpm build` dan `pnpm lint` berhasil setelah implementasi.

## Tahapan

1. Sepakati layout dan efek hero beserta versi mobile.
2. Terapkan token dan pola latar, lalu redesign section secara bertahap.
3. Periksa navigasi, aksesibilitas, tampilan responsif, dan performa akhir.

Detail visual ada di [DESIGN.md](DESIGN.md).
