# HUGO — Interactive Web Photobooth

**HUGO** adalah aplikasi web photobooth interaktif bergaya *dark studio* yang memungkinkan pengguna mengambil foto langsung dari browser (menggunakan webcam atau Mode Studio Virtual), memilih beragam frame estetik, dan mengunduh hasilnya sebagai file PNG beresolusi tinggi.

## Fitur Utama

- **Tampilan Hero Dark Studio**: Logo kamera tipografi `HU / GO` dengan tombol lensa `MULAI`, cincin lensa konsentris, dan animasi *seamless marquee* pada deretan photostrip atas & bawah.
- **13 Pilihan Frame Photostrip Custom**:
  - **Aesthetic Series (10 Frame):** *Our Little Moments*, *Best Day Ever*, *Forever Yours*, *Cherry Sweet*, *Head in the Clouds*, *Memories*, *Love Letters* (4-Cut), *After Dark*, *Starry Night* (4-Cut), dan *Butter & Cherries*.
  - **Christmas Edition (3 Frame):** *Merry Christmas Red*, *Merry Christmas Silver*, dan *Santa Ho Ho Ho*.
- **Jumlah Pose Otomatis**: Otomatis menyesuaikan **3-Cut** atau **4-Cut** sesuai frame yang dipilih.
- **Kamera Webcam & Mode Studio Virtual**: Mendukung `navigator.mediaDevices.getUserMedia` serta fallback animasi *Virtual Studio* jika webcam tidak tersedia.
- **Filter Real-time & Unduh PNG**: Pilihan filter (*Normal*, *Monokrom B&W*, *Retro Film*, *Pop Vivid*), judul strip custom, countdown 3-2-1 dengan efek flash, dan ekspor langsung ke PNG.
- **Multi-Bahasa & Tema**: Toggle bahasa **Indonesia (`ID`) / Inggris (`EN`)**, toggle tema **Dark / Light**, dan pemilih mata uang **IDR / USD** pada bagian harga.
- **Konsep Freemium**: Mode **Auto Timer** tersedia gratis, sementara **Manual Shoot (1x shoot & retake per pose)** ditandai sebagai fitur **PRO (`Creator Pass`)**.

## Struktur Proyek

```text
funcam-web/
├── index.html   # Struktur halaman, hero, galeri frame, harga, dan modal studio
├── styles.css   # Styling dark/light studio, animasi marquee, dan layout responsif
├── app.js       # Logika photobooth, generator 13 frame canvas, i18n, dan kamera
├── server.js    # Server HTTP Node.js ringan tanpa dependensi eksternal
└── README.md    # Dokumentasi proyek
```

## Cara Menjalankan Secara Lokal

Pastikan **Node.js** sudah terpasang, lalu jalankan perintah berikut:

```powershell
node server.js
```

Setelah server berjalan, buka di browser:

- `http://localhost:4173/id` (atau `http://localhost:4173/`)
