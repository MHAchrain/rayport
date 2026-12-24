# Rayport — Design Guide

## Arah visual

Dark Editorial × Digital Lab. Gunakan bidang gelap, judul besar, grid tipis, metadata monospace, dan aksen merah yang terarah. Visual proyek menjadi fokus. Lanyard 3D dan Aurora yang sudah ada dapat dipertahankan bila mendukung komposisi.

## Hindari kesan template AI

- Bangun komposisi dari karya Ray yang nyata. Pakai screenshot, logo, dan data proyek yang tersedia sebagai pusat visual.
- Hindari pola kartu identik untuk semua section. Variasikan katalog proyek, daftar kemampuan, arsip sertifikat, dan timeline sesuai jenis kontennya.
- Hindari slogan generik, angka prestasi rekaan, badge dekoratif berlebihan, serta glow di setiap elemen.
- Gunakan bahasa Indonesia yang spesifik dan ringkas. Pertahankan nama proyek serta istilah teknis yang memang digunakan.
- Setiap efek harus mendukung hierarki atau interaksi. Jika efek mengganggu keterbacaan atau performa, gunakan tampilan statis.

## Token awal

| Peran | Nilai | Pemakaian |
| --- | --- | --- |
| Background | `#080808` | Dasar halaman |
| Surface | `#141414` | Panel dan kartu |
| Text | `#F2EFE9` | Judul dan teks utama |
| Muted | `#A3A3A3` | Deskripsi dan metadata |
| Accent | `--color-primary-800` | Garis, glow, dekorasi |
| Accent bright | `--color-primary-900` | Fokus dan aksen teks pada latar gelap |
| Border | `rgba(255,255,255,0.12)` | Pemisah dan batas panel |

Warna merah antarmuka mengikuti palette primary di `src/index.css`. Untuk glow transparan, gunakan `color-mix` dengan token tersebut.

Gunakan sans-serif tebal untuk heading, sans-serif yang mudah dibaca untuk isi, dan Fira Code atau monospace untuk nomor serta label teknis. Ukuran heading dapat memakai `clamp()` agar menyesuaikan layar. Uji kontras teks dan fokus pada latar aktual.

## Layout dan permukaan

- Kontainer terpusat dengan lebar maksimum sekitar 1440 px. Padding horizontal awal 20 px pada mobile dan 48 px pada desktop.
- Gunakan kelipatan 4 px untuk spacing. Jarak antarsection sekitar 64–96 px di mobile dan 96–144 px di desktop sesuai isi.
- Dasar gelap konsisten. Grid putih sekitar 3% opacity dan radial glow merah berada di lapisan dekoratif.
- Hero memiliki Aurora merah gelap paling terlihat. About memakai glow di belakang lanyard. Skills dan sertifikat memakai panel charcoal. Proyek memakai latar tenang dan spotlight saat interaksi. Journey memakai garis merah. Contact boleh memakai Aurora lembut. Footer tetap bersih.
- Kartu memakai border tipis dan sudut sedang. Hindari glow kuat pada semua kartu sekaligus.

## Section dan kandidat React Bits

| Section | Layout | Kandidat |
| --- | --- | --- |
| Navbar | Dock floating di tengah atas, tanpa nama, logo, label portfolio, atau latar navbar penuh | Dock pada desktop dan mobile |
| Hero | Teks kiri, preview proyek kanan; CTA proyek dan kontak | Aurora, Split Text |
| About | Lanyard di kiri, profil di kanan | Lanyard |
| Skills | Kelompok kemampuan dan daftar teknologi | Logo Loop |
| Sertifikat | Grid gambar dengan judul yang terbaca | Tilted Card |
| Proyek | Katalog dengan gambar dominan, nomor dan kategori | Spotlight Card |
| Journey | Timeline dengan penanda dan tanggal | Scroll Reveal |
| Contact | Headline dan aksi email/sosial | Shiny Text untuk aksen judul |
| Footer | Copyright dan tautan kembali ke atas | Teks statis |

Nama komponen adalah kandidat. Periksa dokumentasi dan kode yang tersedia sebelum memilih implementasi. Gunakan tautan biasa untuk navigasi dan pertahankan teks yang dapat dipilih.

Dock memakai permukaan merah gelap transparan dengan border tipis. Ikon aktif memakai aksen merah dan penanda kecil. Label muncul saat hover atau fokus, serta ditampilkan untuk section aktif pada layar sentuh. Pembesaran ikon mengikuti pointer pada desktop dan dinonaktifkan pada layar sentuh.

## Responsif dan gerak

- Di bawah 768 px, gunakan satu kolom untuk hero dan about. Teks hero lebih dulu, visual setelah CTA.
- Pada tablet, gunakan dua kolom hanya jika konten masih nyaman dibaca. Desktop dapat memakai dua kolom hero dan grid proyek lebih lebar.
- Pastikan target sentuh sekitar 44 × 44 px, fokus keyboard terlihat, dan informasi hover tersedia lewat tap atau selalu terlihat.
- Kurangi jumlah partikel, blur, dan efek 3D pada perangkat kecil. Sediakan gambar statis jika WebGL tidak tersedia.
- Animasi masuk singkat dan satu kali bila cocok. Matikan gerak dekoratif saat `prefers-reduced-motion` aktif.

## Pemeriksaan visual

Periksa lebar 360, 768, dan 1440 px. Pastikan judul panjang membungkus, gambar tidak terpotong secara merugikan, serta section tidak bergeser saat animasi dimuat.

## Spesifikasi Hero

- Arah Editorial Studio dengan detail Digital Lab. Nama menjadi heading utama, peran dan ringkasan berada di bawahnya.
- Desktop memakai dua kolom. Teks dan CTA di kiri, monogram MHA dari logo asli di kanan dengan material metalik dan respons pointer yang halus.
- Mobile memakai satu kolom. Monogram tampil setelah CTA dan bisa diputar dengan drag sentuh. Scroll vertikal tetap tersedia. Mode reduced motion dan fallback grafis memakai SVG.
- Monogram diam saat idle dan merespons pointer atau drag sentuh secara simetris. Elemen Hero lain tetap diam kecuali Text Type. Label dekoratif dan nomor tidak ditampilkan di Hero.
- Lanyard memakai React Bits dengan model kartu dan tekstur profil sendiri. Interaksi drag memakai simulasi fisika. Mode reduced motion memakai kartu statis.
- Bidang peran memakai Text Type untuk bergantian menampilkan Frontend Developer dan UI/UX Designer. Mode reduced motion menampilkan peran lengkap secara statis. Bidang memakai permukaan netral tanpa garis merah bergerak.
- Aurora merah gelap berada di belakang preview, dengan grid putih tipis yang memudar ke tepi.
- Heading menyesuaikan lebar layar. Label teknis memakai monospace. CTA menuju `#projects` dan `#contact`.
- Preview menautkan pengunjung ke section proyek. Animasi masuk singkat dan dinonaktifkan pada reduced motion. Latar statis tetap terlihat jika Aurora tidak tersedia.

## Layout About

- Heading memakai peran lengkap tanpa nickname. Nickname muncul dalam deskripsi.
- Desktop menempatkan Lanyard di kiri, dengan heading, deskripsi, dan poin kemampuan di kanan.
- Mobile menampilkan heading dan deskripsi terlebih dahulu, diikuti Lanyard dan daftar kemampuan.
- Lanyard berayun pelan saat idle dan berhenti diberi dorongan saat di-drag. Garis daftar kemampuan berubah merah saat hover.

## Layout Sertifikat

- Setiap kartu memakai Tilted Card dengan kategori dan tombol ikon pembesar pada baris di luar gambar.
- Tekan kartu untuk membalik dan membaca judul serta deskripsi. Tombol pembesar membuka gambar besar dalam dialog.
- Preview gambar memakai opacity 80%.
- Grid memakai tiga kolom di desktop, dua di tablet, dan satu di mobile. Border kartu berubah merah saat hover.

## Layout Proyek

- Desktop memakai gambar dan teks bergantian, dengan Spotlight halus dan border merah saat hover.
- Mobile menampilkan gambar 16:10 di atas teks, dengan jarak kartu 24px. Spotlight dinonaktifkan pada layar sentuh dan mode reduced motion.
- Teknologi dan metode ditampilkan sebagai label kecil yang membungkus sesuai lebar kartu. Tautan proyek memiliki tinggi target minimal 44px.

## Layout Journey

- Heading berada di atas timeline dan memakai Scroll Reveal dengan efek rise sekali saat masuk viewport.
- Desktop menempatkan tahun di kiri serta judul dan deskripsi di kanan. Mobile menumpuk tahun, judul, dan deskripsi di sepanjang garis merah.
- Mode reduced motion menampilkan heading statis.

## Layout Contact

- Heading memakai Shiny Text sekali saat masuk viewport. Mode reduced motion menampilkan teks statis.
- CTA email berada bersama heading dan deskripsi. Daftar sosial menampilkan ikon, nama, handle, dan panah eksternal.
- Mobile menumpuk intro dan daftar sosial. Glow merah tetap statis, dengan border merah pada tautan saat hover.
- Mobile memakai tap tanpa efek tilt. Mode reduced motion memakai kartu tanpa animasi.

## Animasi saat Scroll

- Heading About dan Journey memakai Scroll Reveal. Contact mempertahankan Shiny Text saat masuk viewport.
- Poin About dan Skills, kartu sertifikat, kartu proyek beserta background, periode Journey, dan tautan Contact muncul dengan fade dan gerak naik ringan.
- Reveal berjalan sekali, sekitar 650ms dengan jeda 110ms antaritem pada desktop. Mobile memakai gerak lebih pendek tanpa jeda.
- Mode reduced motion menampilkan konten langsung. Fokus keyboard juga langsung menampilkan elemen yang dituju.
