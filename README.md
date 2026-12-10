# Kantin KVKS

Aplikasi web statik ringkas untuk memaparkan menu harian **Kantin KVKS** berserta harga dalam Ringgit Malaysia (RM) dan tarikh semasa dalam Bahasa Melayu.

## Ciri-ciri

- Memaparkan tarikh hari ini secara automatik dalam format Bahasa Melayu (`ms-MY`).
- Menjana kad senarai menu dan harga (`RM`) secara dinamik daripada data dalam JavaScript.
- Susun atur responsif yang kemas untuk paparan telefon dan komputer.

## Struktur Fail

```text
kantin/
├── index.html      # Halaman utama HTML
├── manifest.json   # Maklumat pemasangan aplikasi web
├── css/
│   └── style.css   # Gaya paparan dan kad menu
├── js/
│   └── app.js      # Senarai data menu, tarikh, dan logik paparan
└── img/
    ├── logo.png    # Logo Kantin KVKS
    ├── icon-192.png
    └── icon-512.png
```

## Cara Menjalankan

Buka fail `index.html` terus menggunakan pelayar web anda (atau jalankan melalui pelayan tempatan seperti sambungan Live Server).

## Mengemas Kini Menu

Untuk menambah, membuang, atau menukar harga makanan/minuman, ubah tatasusunan `senaraiMenu` di dalam fail `js/app.js`:

```js
const senaraiMenu = [
  { nama: "Nasi Lemak Biasa", harga: 3.0 },
  { nama: "Mi Goreng", harga: 4.0 },
  { nama: "Roti Canai", harga: 1.5 },
  { nama: "Teh Ais", harga: 2.2 },
  { nama: "Milo Ais", harga: 2.5 },
];
```
