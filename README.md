# SemestaBangkom.id Assistant by dim4s||mo²

Addon Chrome untuk membantu alur webinar dan evaluasi pada
`semestabangkom.id`.

## Fitur

- Mengaktifkan tombol **Daftar Webinar** yang cocok dengan selector addon.
- Klik otomatis **Daftar Webinar**, **Absen Webinar**, **Isi Monev**, dan
  **Isi Evaluasi** sesuai pengaturan dan kondisi halaman.
- Klik **Simpan Data** webinar (`save_quiz()`) jika tepat satu tombol yang
  cocok terlihat dan aktif.
- Klik konfirmasi **Ya, Yakin !** jika tepat satu tombol yang cocok terlihat
  dan aktif.
- Memilih radio evaluasi berdasarkan bank soal yang dikenali dan mengklik
  **Simpan Data** evaluasi setelah semua jawaban pada satu set ditemukan.
- Memilih opsi **Setuju** pada grup radio `jawaban[...]` di
  `semestabangkom.id`.
- Mengamati perubahan halaman untuk menangani tombol yang muncul dinamis.

Addon hanya menghapus class `disabled` pada tombol **Daftar Webinar** yang
cocok. Tombol **Isi Evaluasi** yang berstatus `disabled` tidak diklik maupun
diaktifkan. Klik Isi Evaluasi menunggu tahap Monev.

## Instalasi di Chrome

### Memasang versi unpacked

1. Unduh atau clone repositori ini, lalu ekstrak jika berupa ZIP.
2. Buka `chrome://extensions` di Chrome.
3. Aktifkan **Developer mode**.
4. Klik **Load unpacked**.
5. Pilih folder repositori yang berisi `manifest.json`.
6. Muat ulang tab `semestabangkom.id` yang akan digunakan.

Setelah mengubah file addon, klik **Reload** pada kartu addon di
`chrome://extensions`, lalu muat ulang halaman situs.

### Memasang file CRX

File paket tersedia di `dist/SemestaBangkomAssistant.crx`. Jika Chrome
mengizinkan pemasangan lokal, buka `chrome://extensions` dengan **Developer
mode** aktif lalu seret file CRX ke halaman tersebut. Kebijakan Chrome dapat
memblokir pemasangan CRX di luar Chrome Web Store; jika demikian, gunakan
metode **Load unpacked** di atas.

## Pengaturan addon

Klik ikon addon untuk membuka pengaturan. Pengaturan awal:

| Pengaturan | Awal | Perilaku |
| --- | --- | --- |
| Klik Daftar Webinar otomatis | Aktif | Klik jika tepat satu tombol yang cocok terlihat dan aktif. |
| Klik Absen Webinar otomatis | Aktif | Klik tombol absen dan konfirmasi yang cocok. |
| Klik Isi Monev otomatis | Mati | Klik Isi Monev jika diaktifkan dan tombolnya cocok. |
| Klik Isi Evaluasi otomatis | Aktif | Menunggu tahap Monev dan tidak mengklik tombol yang berstatus `disabled`. |

Pengaturan tersimpan di Chrome Sync. Klik otomatis hanya berjalan jika
kondisi tombol dan urutan tahap yang sesuai terpenuhi. Klik konfirmasi
**Ya, Yakin !** dijalankan saat tepat satu tombol yang cocok terlihat dan
aktif. Opsi **Klik Isi Monev otomatis** mati secara default. Tahap Monev
diingat selama sepuluh menit saat berpindah halaman.

## Bank soal evaluasi

Bank soal berada di `evaluation-questions.json`. Addon memakai file lokal
terlebih dahulu agar halaman tidak menunggu jaringan, lalu memeriksa versi
GitHub di latar belakang. Data GitHub disimpan di cache selama lima menit.
Jika file lokal tidak tersedia, addon mencoba GitHub; jika unduhan gagal,
cache yang tersedia digunakan.

Bank soal GitHub:

`https://raw.githubusercontent.com/dim4smomo/SemestaBangkom.id-Assistant-by-didim4s-mo-/refs/heads/main/evaluation-questions.json`

Struktur JSON berupa array dari beberapa set soal. Setiap set adalah array
objek dengan properti `question` dan `answer`:

```json
[
  [
    {
      "question": "Teks pertanyaan",
      "answer": "Teks jawaban"
    }
  ]
]
```

Tambahkan set baru ke file JSON lokal dan repositori GitHub dengan format
JSON yang valid. Soal dan jawaban dicocokkan dengan teks pada halaman.
Pastikan satu set lengkap tersedia pada halaman agar addon dapat memilih
jawaban dan mengklik **Simpan Data** evaluasi. Perubahan GitHub diperiksa
setelah cache lima menit kedaluwarsa. Muat ulang halaman untuk menerapkan
data yang sudah diperbarui.

## File dan keamanan

- `manifest.json`: konfigurasi dan izin addon.
- `content.js`: interaksi dengan halaman situs.
- `background.js`: pemuatan dan cache bank soal.
- `evaluation-questions.json`: bank soal lokal/cadangan.
- `popup.html`, `popup.css`, `popup.js`: antarmuka pengaturan.
- `dist/SemestaBangkomAssistant.crx`: paket CRX siap distribusi.

Chrome menghasilkan `dist/SemestaBangkomAssistant.pem` saat membuat paket
CRX. File PEM adalah **kunci privat** yang menentukan identitas paket.
Jangan unggah atau bagikan file tersebut. Simpan cadangan aman untuk
membuat pembaruan CRX dengan identitas yang sama. Aturan `.gitignore`
di repositori ini mengecualikan file PEM, log lokal, dan artefak browser
saat memakai Git. Jika mengunggah file secara manual melalui situs GitHub,
jangan pilih file `.pem`.

Addon menyimpan pengaturan dan cache soal di penyimpanan lokal/Chrome Sync.
Addon mengambil bank soal dari URL GitHub di atas; addon tidak mengirim
riwayat penjelajahan ke layanan tersebut. Manifest mendaftarkan content
script pada semua halaman web, sementara automasi radio dan alur evaluasi
dibatasi ke `semestabangkom.id` dan subdomainnya.

## Pemecahan masalah

- **Addon tidak muncul atau pengaturan belum aktif:** buka
  `chrome://extensions`, tekan **Reload**, lalu muat ulang halaman situs.
- **CRX tidak dapat dipasang:** gunakan **Load unpacked** dan pilih folder
  yang berisi `manifest.json`.
- **Soal baru belum terbaca:** pastikan JSON valid, periksa file di GitHub,
  tunggu cache lima menit, lalu muat ulang halaman.
- **Tombol tidak diklik:** pastikan pengaturan yang relevan aktif dan halaman
  memiliki tepat satu tombol cocok yang terlihat serta tidak berstatus
  `disabled`.
