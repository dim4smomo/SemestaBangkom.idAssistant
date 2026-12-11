# SemestaBangkom.id Assistant by dim4s||mo²

Dibuat oleh **dim4s||mo²**.

Ekstensi Chrome ini menghapus class `disabled` hanya dari tombol
**Daftar Webinar** yang memiliki handler `choose_data_member(this)`.
Tombol Isi Evaluasi tidak diaktifkan dengan menghapus class `disabled`;
ekstensi hanya mengkliknya setelah tahap Monev jika tombol tidak berstatus
disabled. Tombol yang ditambahkan secara dinamis juga ditangani. Pada
`semestabangkom.id`, ekstensi juga memilih opsi **Setuju**
untuk setiap grup radio bernama `jawaban[...]`. Pilihan ini tidak mengirim
formulir; kamu tetap perlu memeriksa jawaban dan mengirimkannya sendiri.
Ekstensi juga otomatis mengklik tombol **Daftar Webinar** dengan handler
`choose_data_member(this)` hanya jika tepat satu tombol yang cocok ditemukan.
Jika ada nol atau lebih dari satu tombol, tidak ada tombol yang diklik.
Auto-klik ini hanya berlaku di `semestabangkom.id` dan subdomainnya serta
hanya dilakukan sekali per pemuatan halaman. Ekstensi mengklik tombol
konfirmasi **Ya, Yakin !** setiap kali tepat satu tombol yang cocok terlihat
dan aktif. Pada `semestabangkom.id`, tombol absen `save_absen(this)`
bertuliskan **Klik** atau **Absen Webinar** diklik jika tepat satu tombol
yang cocok terlihat dan aktif. Tombol absen diperiksa setiap kali halaman
dimuat atau berubah, dan klik duplikat pada tombol yang sama dicegah selama
dua menit. Konfirmasi **Ya, Yakin !** yang muncul setelah aksi-aksi tersebut
ditangani dengan aturan yang sama.
Ekstensi juga mengklik tombol **Isi Monev** (`open_survey()`) dan
**Simpan Data** (`save_quiz()`) jika masing-masing tepat satu tombol yang
cocok terlihat dan aktif. Setiap tombol hanya diklik sekali per pemuatan
halaman. Tombol **Isi Evaluasi** (`open_eval()`) juga diklik dengan aturan
yang sama setelah tahap Monev, tetapi hanya jika tombol tidak memiliki class
`disabled` dan tidak memiliki atribut HTML `disabled`. Pada evaluasi
yang memuat salah satu set lima soal yang dikenali
(Smart Thinking/Smart Policy, ASN/Super Agility, talenta digital ASN, atau
Personal Branding ASN), opsi jawaban
yang sesuai dipilih.
Tombol **Simpan Data** dengan handler `save_eval()` diklik hanya jika satu
set lengkap cocok dan semua jawabannya berhasil dipilih.

## Instalasi di Chrome

1. Buka `chrome://extensions`.
2. Aktifkan **Developer mode**.
3. Pilih **Load unpacked**.
4. Pilih folder ekstensi ini.
5. Muat ulang halaman web yang ingin digunakan.

Klik ikon addon untuk membuka pengaturan. Opsi **Klik Isi Evaluasi
otomatis** mengontrol klik tombol tersebut (aktif secara default), tanpa
menghapus class `disabled`. Klik otomatis **Isi Evaluasi** menunggu sampai
**Isi Monev** diklik atau tombol Monev terdeteksi
`disabled`. Tahap ini diingat selama sepuluh menit jika halaman berpindah.
Opsi **Klik Daftar Webinar
otomatis** mengontrol auto-klik tombol tersebut (aktif secara default).
Opsi **Klik Absen Webinar otomatis** mengontrol klik tombol absen beserta
konfirmasinya (juga aktif secara default).
Opsi **Klik Isi Monev otomatis** mengontrol auto-klik tombol Isi Monev
(mati secara default).
Semua aksi otomatis dijalankan langsung saat kondisi tombol terpenuhi; tidak
ada pengaturan jeda.

Ekstensi berjalan pada halaman web biasa di semua domain. Halaman internal
Chrome seperti `chrome://extensions` tidak dapat dimodifikasi oleh ekstensi.
Pemilihan radio hanya berjalan pada `semestabangkom.id` dan subdomainnya.
