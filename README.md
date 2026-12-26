# Dimsum Mentai Online 🥟

Website demo perancangan sistem penjualan online Dimsum Mentai menggunakan **HTML, CSS, dan JavaScript murni**.

## Fitur
- Menampilkan katalog produk dan harga.
- Pencarian menu dan filter kategori.
- Menambahkan produk ke keranjang.
- Mengubah jumlah produk dan menghitung total otomatis.
- Form checkout berisi nama, WhatsApp, alamat, dan catatan.
- Menyimpan riwayat pesanan pada `localStorage` browser.
- Desain responsif untuk laptop dan ponsel.

## Struktur folder

```text
dimsum-mentai-online/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Cara menjalankan
1. Unduh atau clone repository.
2. Buka folder proyek.
3. Klik dua kali `index.html`, atau jalankan dengan ekstensi Live Server di Visual Studio Code.
4. Coba cari menu, tambahkan ke keranjang, lalu lakukan checkout demo.

## Cara mengganti produk
Buka `js/app.js`, lalu edit daftar `products` di bagian paling atas. Setiap produk memiliki `id`, `name`, `category`, `price`, `emoji`, dan `description`.

## Cara mengunggah ke GitHub
1. Masuk ke https://github.com dan login.
2. Klik tombol **New repository**.
3. Isi nama repository: `dimsum-mentai-online`.
4. Pilih **Public** atau **Private**, lalu klik **Create repository**.
5. Pada halaman repository, klik **Add file → Upload files**.
6. Unggah `index.html`, `README.md`, serta folder `css` dan `js` beserta isinya. Pastikan struktur folder tetap sama.
7. Tulis pesan commit, misalnya `Upload project Dimsum Mentai Online`.
8. Klik **Commit changes**.

### Alternatif menggunakan Git
Jalankan perintah berikut dari terminal di dalam folder proyek:

```bash
git init
git add .
git commit -m "Initial commit - Dimsum Mentai Online"
git branch -M main
git remote add origin https://github.com/USERNAME/dimsum-mentai-online.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub milikmu.

## Menampilkan website secara online dengan GitHub Pages
1. Buka repository di GitHub.
2. Masuk ke **Settings → Pages**.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu proses publikasi. Alamat website akan muncul di halaman Pages.

## Catatan pengembangan
Proyek ini merupakan **prototype front-end untuk pembelajaran**. Data keranjang dan pesanan hanya tersimpan di browser pengguna melalui `localStorage`. Belum ada database, autentikasi admin, pembayaran online, pengiriman WhatsApp otomatis, atau sinkronisasi pesanan antarperangkat. Untuk penggunaan bisnis sungguhan, diperlukan backend, database, validasi server, dan integrasi pembayaran yang aman.
