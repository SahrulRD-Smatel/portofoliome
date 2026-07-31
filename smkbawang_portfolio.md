# Sistem Monitoring Kedisiplinan & Karakter Siswa — SMK Bawang

> **Role:** Full-Stack Developer  
> **Category:** School Management System / Education Tech  
> **Status:** Completed  

---

## PROJECT OVERVIEW

**Sistem Monitoring Kedisiplinan Siswa** adalah platform berbasis *web* yang dibangun untuk memodernisasi pemantauan perilaku dan kedisiplinan siswa di lingkungan sekolah. Sistem ini menjembatani komunikasi data antara Guru Bimbingan Konseling (BK), Wali Kelas, dan Siswa melalui satu ekosistem digital yang terpusat.

Platform ini memfasilitasi pencatatan poin pelanggaran (tata tertib), pengisian penilaian karakter, evaluasi penilaian diri (self-assessment) oleh siswa, hingga pelaporan kinerja kedisiplinan kelas secara *real-time*.

---

## TECH ARCHITECTURE

| Layer | Technology |
|-------|-----------|
| **Backend** | C# .NET Framework (ASP.NET MVC 5) |
| **Frontend** | Razor Views (CSHTML) |
| **CSS Framework** | Bootstrap 3 & Custom Dashboard Template |
| **Database** | Microsoft SQL Server (`SMKBawangDB`) |
| **JavaScript/UI** | jQuery, Animate.css, Morris.js (Charts) |
| **Reporting / Export** | NPOI (Excel Generation) |
| **Security** | ASP.NET Forms Authentication (MD5 Hash) |

---

## ROLE-BASED ACCESS CONTROL (RBAC)

Sistem membedakan alur kerja (workflow) berdasarkan 3 *role* utama pengguna:

1. **Guru BK (GBK)**
   - Akses penuh terhadap master data siswa dan pengaturan tata tertib.
   - Manajemen dan input poin pelanggaran kedisiplinan siswa.
   - Mengelola pengumuman sekolah dan melihat rekapitulasi poin seluruh kelas.
2. **Wali Kelas (WKL)**
   - Memonitor perkembangan poin kedisiplinan dan nilai karakter khusus untuk siswa di kelas binaannya.
   - Fitur cetak rekapitulasi kelas (Print Kelas) untuk laporan ke orang tua/sekolah.
3. **Siswa (SWA)**
   - Dashboard transparan untuk melihat histori poin pelanggaran pribadi.
   - Mengisi dan mengirim form Penilaian Diri (Self-Assessment).
   - Melihat nilai karakter dan pengumuman dari sekolah.

---

## KEY FEATURES

- **Dashboard Statistik Terintegrasi:** Menampilkan ringkasan visual menggunakan grafik (Morris/Gages) untuk memantau tingkat kedisiplinan secara *real-time*.
- **Sistem Poin Tata Tertib:** Pencatatan setiap pelanggaran secara terperinci beserta bobot poinnya. Sistem otomatis mengkalkulasi total poin siswa.
- **Modul Penilaian Karakter:** Rubrik digital untuk menilai karakter siswa selama proses pembelajaran.
- **Modul Penilaian Diri (Self-Assessment):** Memungkinkan siswa untuk melakukan refleksi diri melalui kuesioner digital.
- **Export & Reporting:** Fitur ekspor laporan data siswa dan rekapitulasi nilai/poin dalam bentuk dokumen Excel (menggunakan library NPOI).
- **Responsive Dashboard:** Menggunakan arsitektur UI/UX yang dinamis dengan berbagai *widget* (DataTables, Chosen, Datepicker) untuk kemudahan operasional administrasi sekolah.
