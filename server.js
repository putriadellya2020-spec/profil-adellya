const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const app = express();
const PORT = 3000;

// Set EJS sebagai view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout');

// Middleware express-ejs-layouts
app.use(expressLayouts);

// Middleware untuk file statis (CSS, gambar, dll)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        layout: 'layout',
        title: 'Profil Saya - Putri Adellya',
        nama: 'Putri Adellya',
        panggilan: 'Adell',
        tagline: 'Mahasiswa Aktif Sistem Komputer | Control Department Assembling | Pencak Silat Enthusiast',
        tentang: 'Halo! Saya Putri Adellya, seorang mahasiswa aktif Program Studi Sistem Komputer di Universitas Pamulang Kampus Serang. Di samping kuliah, saya juga bekerja sebagai staf Control Department Assembling di PT Pigeon Indonesia. Saya memiliki semangat tinggi dalam belajar dan berkembang, serta berpengalaman dalam kepemimpinan organisasi sejak bangku SMP dan SMA melalui ekstrakurikuler pencak silat.',
        pendidikan: [
            { tahun: '2024 - Sekarang', institusi: 'Universitas Pamulang Kampus Serang', jurusan: 'S1 Sistem Komputer (Aktif)' },
            { tahun: '2015 - 2018', institusi: 'SMA Negeri 1 Cikande', jurusan: 'IPA' },
            { tahun: '2012 - 2015', institusi: 'SMP Negeri 1 Cikande', jurusan: '-' },
            { tahun: '2006 - 2012', institusi: 'SD Negeri 1 Cikande', jurusan: '-' }
        ],
        pengalaman: [
            { tahun: '2019 - Sekarang', posisi: 'Staff Control Department Assembling', tempat: 'PT Pigeon Indonesia', deskripsi: 'Bertanggung jawab dalam pengawasan dan pengendalian proses assembling produk sesuai standar kualitas perusahaan.' },
            { tahun: '2016 - 2018', posisi: 'Ketua Ekstrakurikuler Pencak Silat', tempat: 'SMA Negeri 1 Cikande', deskripsi: 'Memimpin dan mengkoordinasikan seluruh kegiatan ekstrakurikuler pencak silat, termasuk latihan rutin dan kejuaraan.' },
            { tahun: '2012 - 2014', posisi: 'Ketua Ekstrakurikuler Pencak Silat', tempat: 'SMP Negeri 1 Cikande', deskripsi: 'Menjadi ketua dan mengelola organisasi pencak silat di tingkat SMP, mengembangkan bakat dan kedisiplinan anggota.' }
        ],
        keahlian: [
            { nama: 'Microsoft Excel', level: 80 },
            { nama: 'Microsoft Word', level: 80 },
            { nama: 'Microsoft PowerPoint', level: 80 },
            { nama: 'Kepemimpinan', level: 99 },
            { nama: 'Komunikasi', level: 99 },
            { nama: 'Manajemen Waktu', level: 99 }
        ],
        proyek: [
            { judul: 'Pengawasan Kualitas Produk', deskripsi: 'Mengimplementasikan sistem kontrol kualitas pada proses assembling di PT Pigeon Indonesia.', link: '#' },
            { judul: 'Organisasi Pencak Silat', deskripsi: 'Membina dan mengembangkan organisasi pencak silat di tingkat SMP dan SMA.', link: '#' },
            { judul: 'Proyek Akademik Kampus', deskripsi: 'Berbagai proyek dan tugas akademik di Program Studi Sistem Komputer Universitas Pamulang.', link: '#' }
        ],
        kontak: {
            email: 'putri.adellya2020@gmail.com',
            telepon: '+62 812-9184-8395',
            whatsapp: '6281291848395',
            instagram: '@Putriadellya_'
        }
    });
});

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});