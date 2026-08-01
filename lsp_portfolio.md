# Sistem Informasi Lembaga Sertifikasi Profesi (LSP) — Jawa Tengah

> **Role:** Full-Stack Developer  
> **Category:** Certification Management System / Education Tech  
> **Status:** Completed  

---

## PROJECT OVERVIEW

**Sistem Informasi LSP Jawa Tengah** adalah platform berbasis *web* yang dibangun untuk mengelola administrasi Lembaga Sertifikasi Profesi (LSP) dan Sekolah Menengah Kejuruan (SMK) di provinsi Jawa Tengah. Sistem ini menjembatani pendataan dan pelaporan antara Admin Provinsi, pihak SMK, serta Asesor dalam satu ekosistem yang terintegrasi.

Platform ini memfasilitasi pencatatan data asesor, skema sertifikasi, kompetensi keahlian terlisensi, hingga rekapitulasi penerima sertifikat, sehingga memudahkan pemantauan dan pengelolaan sertifikasi profesi di seluruh SMK se-Jawa Tengah.

---

## TECH ARCHITECTURE

| Layer | Technology |
|-------|-----------|
| **Backend** | C# .NET Framework (ASP.NET MVC 5) |
| **Frontend** | Razor Views (CSHTML) |
| **CSS Framework** | Bootstrap 4 & AdminLTE |
| **Database** | Microsoft SQL Server (ADO.NET Custom DAL) |
| **JavaScript/UI** | jQuery, DataTables, Select2, SweetAlert2, Toastr |
| **Architecture** | N-Tier Architecture (UI, BLL, DAL, DTO) |
| **Security** | ASP.NET Session & Role-based Access |

---

## ROLE-BASED ACCESS CONTROL (RBAC)

Sistem membedakan alur kerja (workflow) berdasarkan *role* utama pengguna:

1. **Admin Provinsi (PROP)**
   - Akses penuh terhadap master data SMK se-Jawa Tengah.
   - Manajemen Skema Sertifikasi dan Kompetensi Keahlian.
   - Verifikasi dan monitoring LSP SMK, Asesor, dan Jejaring.
   - Mengelola pengumuman dan melihat statistik penerima sertifikat tingkat provinsi.

2. **Admin Sekolah / LSP SMK (SKL)**
   - Mengelola profil LSP dan profil sekolah (SMK).
   - Pendataan Asesor dan Kompetensi Keahlian Terlisensi di sekolahnya.
   - Pencatatan penerima sertifikat (siswa) dan jejaring LSP.
   - Menerima informasi dan pengumuman dari tingkat provinsi.

---

## KEY FEATURES

- **Dashboard Terintegrasi:** Menampilkan ringkasan data jumlah SMK, LSP, Asesor, dan Penerima Sertifikat se-Jawa Tengah.
- **Manajemen Skema & Kompetensi:** Pendataan skema sertifikasi nasional dan kompetensi keahlian yang terlisensi di masing-masing SMK.
- **Pendataan Asesor:** Pencatatan dan validasi data asesor tersertifikasi (Data Asesor).
- **Tracking Penerima Sertifikat:** Pangkalan data siswa/alumni SMK yang telah berhasil lulus sertifikasi kompetensi.
- **Dynamic UI/UX:** Menggunakan AdminLTE dengan widget interaktif seperti DataTables untuk manipulasi data besar, Select2, dan SweetAlert2 untuk notifikasi aksi.
- **Portal Pengumuman:** Sistem broadcasting informasi langsung dari Admin Provinsi ke dashboard seluruh LSP SMK.
