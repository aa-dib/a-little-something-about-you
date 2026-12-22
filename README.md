# A Little Something About You

Website hadiah ulang tahun untuk Ais. Dibuat menggunakan HTML, CSS, dan JavaScript biasa.

## Cara menjalankan di VS Code

1. Download dan ekstrak folder ZIP.
2. Buka VS Code.
3. Pilih **File > Open Folder**.
4. Pilih folder `a-little-something-about-you`.
5. Buka `index.html`.
6. Cara termudah: pasang ekstensi **Live Server** di VS Code, lalu klik kanan `index.html` > **Open with Live Server**.

## Menambahkan foto

Masukkan foto ke `assets/images/` dan ubah namanya persis seperti berikut:
- `ais-01.jpg`
- `ais-02.jpg`
- `ais-03.jpg`
- `ais-04.jpg`

Jika fotomu berformat PNG, boleh ubah ekstensi file dan sesuaikan nama di `index.html`.

## Menambahkan musik

Masukkan file lagu ke `assets/music/` dengan nama `about-you.mp3`.
File MP3 tidak disertakan dalam paket awal ini karena file sumber belum tersedia di sesi pembuatan paket. Gunakan file yang kamu miliki sendiri.

## Mengubah isi surat

Buka `js/script.js`, cari bagian `const letter =` lalu ubah teks di antara tanda backtick.

## Catatan

- Musik baru mulai setelah tombol **Open your gift** diklik karena aturan autoplay browser.
- Foto contoh harus kamu masukkan sendiri ke folder gambar.
- Font dari Google Fonts memerlukan koneksi internet; jika offline, browser memakai font cadangan.
- Undangan tidak mengirim jawaban ke mana pun. Tombol hanya menampilkan respons di website.
