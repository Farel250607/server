# Cara Menambah & Menampilkan Sertifikat Baru

Website ini sudah menggunakan sistem **1 sumber data** di file [`assets/js/certificates.js`](assets/js/certificates.js).  
Jadi saat menambah sertifikat baru, **tidak perlu mengedit `index.html` atau membuat file `.html` baru**. Kartu sertifikat di halaman utama (`index.html`) dan halaman detail (`sertifikat.html`) akan otomatis tampil dan bisa difilter serta di-zoom.

---

## Langkah 1: Siapkan Gambar Sertifikat

1. Pastikan ukuran gambar tidak terlalu besar (disarankan format `.webp` agar website tetap cepat).
2. Jika gambar masih berupa `.jpg` atau `.png`, kamu bisa mengubahnya ke `.webp` lewat Python (jalankan di terminal folder `D:\WEBSITE SAYA`):

```powershell
python -c "from PIL import Image, ImageOps; im = ImageOps.exif_transpose(Image.open('namafile.jpg')).convert('RGB'); im.thumbnail((1400, 1400)); im.save('assets/img/sertifikat/namabaru.webp', 'WEBP', quality=82, method=6)"
```

3. Simpan hasil gambar di folder:
   ```text
   assets/img/sertifikat/namabaru.webp
   ```

---

## Langkah 2: Daftarkan Sertifikat di `assets/js/certificates.js`

1. Buka file [`assets/js/certificates.js`](assets/js/certificates.js).
2. Cari bagian `const CERTIFICATES_LIST = [ ... ];`.
3. Tambahkan satu blok objek baru di dalam array tersebut (letakkan di paling atas jika ingin muncul paling pertama):

```js
    {
      id: "namasertifikat",
      title: "Judul Sertifikat yang Tampil",
      level: "Internasional",
      category: "Bidang / Kategori Sertifikat",
      date: "16 Februari 2026",
      issuer: "Nama Penyelenggara",
      url: "https://link-verifikasi-sertifikat.com",
      image: "assets/img/sertifikat/namabaru.webp"
    },
```

### Penjelasan Setiap Kolom

| Kolom | Wajib? | Keterangan & Contoh |
| :--- | :--- | :--- |
| `id` | Ya | ID unik huruf kecil tanpa spasi (contoh: `"awsccp"`, `"mtcna"`). Dipakai untuk link detail `sertifikat.html?id=awsccp`. |
| `title` | Ya | Nama penghargaan/sertifikat yang muncul di kartu & judul halaman detail. |
| `level` | Ya | Menentukan badge & filter kategori! Pilih salah satu: `"Internasional"`, `"Nasional"`, `"Sumatera"`, `"Provinsi"`, atau `"Kota"`. |
| `category` | Ya | Nama bidang/lomba (contoh: `"Cloud Computing"`, `"Networking"`). |
| `date` | Ya | Tanggal terbit sertifikat (contoh: `"16 Februari 2026"`). |
| `issuer` | Ya | Lembaga penyelenggara (contoh: `"Amazon Web Services (AWS)"`). |
| `url` | Opsional | Link website resmi penyelenggara/verifikasi. Jika tidak ada, isi `""`. |
| `image` | Ya | Lokasi file gambar di folder `assets/img/sertifikat/...`. |

---

## Langkah 3: Cek Tampilan Lokal (Opsional tapi Disarankan)

Jalankan server lokal dari folder `D:\WEBSITE SAYA`:

```powershell
python -m http.server 8000
```

Lalu buka di browser:
- Halaman utama: `http://localhost:8000`
- Halaman detail sertifikat baru: `http://localhost:8000/sertifikat.html?id=namasertifikat`

Pastikan:
- Gambar muncul dengan jelas.
- Tombol filter (`All`, `Internasional`, `Nasional`, `Sumatera`, `Provinsi`, `Kota`) memfilter kartu dengan benar.
- Tombol **Zoom** (`glightbox`) dan **Detail** (`sertifikat.html?id=...`) berfungsi normal.

Tekan `Ctrl + C` di terminal untuk menghentikan server lokal.

---

## Langkah 4: Upload (Push) ke GitHub

Setelah selesai dan tampilannya sudah sesuai, jalankan perintah ini di terminal:

```powershell
git add -A
git commit -m "Tambah sertifikat baru: Nama Sertifikat"
git push origin main
```

Tunggu sekitar 1–2 menit agar GitHub Pages (`farelfreshdani.biz.id`) memperbarui tampilan website secara otomatis.
