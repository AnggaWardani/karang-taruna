# Template Website Karang Taruna

Website statis responsif menggunakan HTML, CSS, dan JavaScript. Siap dipublikasikan melalui GitHub Pages.

## Isi folder
- `index.html` — struktur dan konten website.
- `css/style.css` — desain dan responsivitas.
- `js/script.js` — menu mobile, tahun otomatis, dan navigasi aktif.
- `assets/favicon.svg` — ikon tab browser.

## Sebelum dipublikasikan
Cari dan ganti teks placeholder berikut di `index.html`:
- `[NAMA ORGANISASI]`
- `[Nama Organisasi]`
- `[TAHUN BERDIRI]`
- `[Nama Ketua]`
- `[Tahun–Tahun]`
- `[Alamat lengkap sekretariat]`
- `emailorganisasi@example.com`
- `https://wa.me/62XXXXXXXXXXX`
- Semua teks dalam tanda kurung siku seperti `[Judul kegiatan...]`, `[Tanggal]`, dan `[Lokasi]`.

Sesuaikan juga deskripsi website pada meta description dan judul halaman.

## Menjalankan secara lokal
Cara termudah: buka `index.html` di browser. Untuk pengembangan, Anda juga dapat menggunakan ekstensi Live Server di Visual Studio Code.

## Publikasi dengan GitHub Pages
1. Masuk ke GitHub dan buat repository baru, misalnya `karang-taruna`.
2. Unggah seluruh isi folder ini ke root repository (pastikan `index.html` berada di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment. URL biasanya berbentuk `https://USERNAME.github.io/karang-taruna/`.

Untuk memakai alamat `https://USERNAME.github.io/`, nama repository harus `USERNAME.github.io`.

## Catatan
- Website ini tidak memiliki database atau dashboard admin. Konten diperbarui dengan mengedit `index.html` lalu mengunggah perubahan ke GitHub.
- Ganti nomor WhatsApp dengan format internasional tanpa tanda `+`, spasi, atau tanda hubung. Contoh format: `https://wa.me/62812XXXXXXXX`.
- Pastikan foto, logo, nama, dan informasi kontak yang dipasang telah mendapat izin dan benar.


## Animasi yang tersedia
- Animasi masuk bertahap pada area hero.
- Elemen dekoratif hero bergerak mengambang dan berputar perlahan.
- Reveal saat bagian halaman masuk ke viewport (scroll).
- Efek hover pada kartu program, tautan, tombol, dan item kegiatan.
- Mengikuti preferensi `prefers-reduced-motion` agar animasi dapat dikurangi bagi pengunjung yang sensitif terhadap gerakan.
