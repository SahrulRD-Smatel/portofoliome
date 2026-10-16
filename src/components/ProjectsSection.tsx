"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, X, Calendar, Monitor, Smartphone, ArrowRight, LayoutPanelLeft, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const projects = [
  {
    id: 1,
    title: "ConfirmMe — Enterprise Document Approval & Core HR Platform",
    type: "WEB",
    description: "Full-stack enterprise system automating multi-level document approval workflows with HRIS, finance modules, and executive dashboard for corporate environments.",
    featured: true,
    tech: ["Laravel 12", "MySQL", "Alpine.js", "Tailwind CSS", "+8"],
    mockupType: "web",
    period: "2025",
    category: "Enterprise Web App",
    overview: "ConfirmMe is an enterprise-grade document approval and Core HR Platform engineered to streamline corporate governance through a centralized digital ecosystem. As the sole developer, I architected a role-based system supporting 14 distinct user roles — from Staff to President Director — with configurable multi-step approval workflows. The platform features a comprehensive finance module (budgets, purchase orders, invoices, employee loans), an HRIS suite (attendance tracking, leave management, company announcements), and an executive dashboard providing strategic KPIs and analytics. Security features include 2FA OTP verification for executive approvals and QR code-based public document verification. Built on Laravel 12 with MySQL, the system handles complex business logic including dynamic workflow chains, nominal-based approval thresholds, multi-division budget management, and comprehensive audit logging — all deployed as a production-ready, mobile-responsive web application.",
    fullTech: ["Laravel 12", "MySQL 8", "Alpine.js", "Tailwind CSS", "Spatie Permission", "DomPDF", "QR Code", "Fast-Excel", "Vite 7", "Playwright", "Email SMTP", "SweetAlert2"],
    linkText: "View Live Site",
    linkUrl: "https://confirmme.sahrulrdhani.my.id",
    linkStyle: "dark",
    linkIcon: <Globe className="w-4 h-4" />,
    link2Text: "View Source on GitHub",
    link2Url: "https://github.com/SahrulRD-Smatel/ConfirmMe-Approval",
    link2Icon: <FaGithub className="w-4 h-4" />,
    imageCount: 11,
    tabCategory: "professional",
  },

  {
    id: 2,
    title: "Sistem Monitoring Kedisiplinan & Karakter Siswa — SMK Bawang",
    type: "WEB",
    description: "Sistem informasi berbasis web untuk manajemen poin kedisiplinan dan karakter siswa sekolah.",
    featured: false,
    tech: ["C#", "ASP.NET MVC", "SQL Server", "Bootstrap", "+3"],
    mockupType: "web",
    period: "2023-2024",
    category: "School Management System",
    overview: "Sistem Monitoring Kedisiplinan Siswa adalah platform berbasis web yang dibangun untuk memodernisasi pemantauan perilaku dan kedisiplinan siswa di lingkungan sekolah. Sistem ini menjembatani komunikasi data antara Guru Bimbingan Konseling (BK), Wali Kelas, dan Siswa melalui satu ekosistem digital yang terpusat. Platform ini memfasilitasi pencatatan poin pelanggaran (tata tertib), pengisian penilaian karakter, evaluasi penilaian diri (self-assessment) oleh siswa, hingga pelaporan kinerja kedisiplinan kelas secara real-time.",
    fullTech: ["C# .NET Framework", "ASP.NET MVC 5", "Microsoft SQL Server", "Bootstrap 3", "jQuery", "Morris.js", "NPOI Excel"],
    linkText: "View Source on GitHub",
    linkUrl: "https://github.com/SahrulRD-Smatel/SMK.BAWANG.UI2",
    linkStyle: "light",
    linkIcon: <FaGithub className="w-4 h-4" />,
    imageCount: 10,
    tabCategory: "professional",
  },
  {
    id: 3,
    title: "Sistem Informasi Lembaga Sertifikasi Profesi (LSP) — Jawa Tengah",
    type: "WEB",
    description: "Platform berbasis web terintegrasi untuk mengelola administrasi Lembaga Sertifikasi Profesi (LSP) dan SMK di seluruh Jawa Tengah.",
    featured: false,
    tech: ["C#", "ASP.NET MVC", "SQL Server", "AdminLTE", "+4"],
    mockupType: "web",
    period: "2023",
    category: "Certification Management System",
    overview: "Sistem Informasi LSP Jawa Tengah adalah platform berbasis web yang dibangun untuk mengelola administrasi Lembaga Sertifikasi Profesi (LSP) dan Sekolah Menengah Kejuruan (SMK) di provinsi Jawa Tengah. Sistem ini menjembatani pendataan dan pelaporan antara Admin Provinsi, pihak SMK, serta Asesor dalam satu ekosistem yang terintegrasi. Platform ini memfasilitasi pencatatan data asesor, skema sertifikasi, kompetensi keahlian terlisensi, hingga rekapitulasi penerima sertifikat, sehingga memudahkan pemantauan dan pengelolaan sertifikasi profesi di seluruh SMK se-Jawa Tengah.",
    fullTech: ["C# .NET Framework", "ASP.NET MVC 5", "Microsoft SQL Server", "Bootstrap 4", "AdminLTE", "jQuery", "DataTables", "SweetAlert2"],
    linkText: "View Source on GitHub",
    linkUrl: "https://github.com/SahrulRD-Smatel/LSP",
    linkStyle: "light",
    linkIcon: <FaGithub className="w-4 h-4" />,
    imageCount: 6,
    tabCategory: "professional",
  },
  {
    id: 4,
    title: "Love Couple Tracker",
    type: "WEB",
    description: "Project main-main untuk melacak milestone hubungan dan memori bersama.",
    featured: false,
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    mockupType: "web",
    period: "2024",
    category: "Fun Project",
    overview: "Ini adalah project main-main (fun project) yang dibuat untuk bereksperimen dengan React state dan animasi sederhana menggunakan Framer Motion.",
    fullTech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    linkText: "View Source on GitHub",
    linkUrl: "#",
    linkStyle: "light",
    linkIcon: <FaGithub className="w-4 h-4" />,
    imageCount: 1,
    folder: "side-projects/love-tracker",
    tabCategory: "fun",
  },
  {
    id: 5,
    title: "Technical Support Fundamentals",
    type: "CERT",
    description: "Google Career Certificates",
    featured: false,
    tech: ["IT Support", "Troubleshooting"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "4c4b513109261ad533a81b74c4a661d4",
    overview: "Issuer: Google Career Certificates via Coursera. Covered foundational IT support skills, networking, and customer service.",
    fullTech: ["Technical Support", "Networking", "Computer Hardware", "Customer Service"],
    linkText: "View Credential",
    linkUrl: "https://coursera.org/share/4c4b513109261ad533a81b74c4a661d4",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/google",
    tabCategory: "certificate",
  },
  {
    id: 6,
    title: "Certificate of Completion in React",
    type: "CERT",
    description: "Meta",
    featured: false,
    tech: ["React.js", "Frontend"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "3ef4af4615c822bc392b4f5194059774",
    overview: "Issuer: Meta. Comprehensive course on building interactive user interfaces using React.",
    fullTech: ["React.js", "JavaScript", "Frontend Development", "Web Components"],
    linkText: "View Credential",
    linkUrl: "https://coursera.org/share/3ef4af4615c822bc392b4f5194059774",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/react",
    tabCategory: "certificate",
  },
  {
    id: 7,
    title: "English for Career Development",
    type: "CERT",
    description: "University of Pennsylvania",
    featured: false,
    tech: ["English", "Professional"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "37f7458fcb253bddf6409cbed5ed86f3",
    overview: "Issuer: University of Pennsylvania - Coursera. Focused on advancing professional English communication skills for the global job market.",
    fullTech: ["English", "Communication", "Career Development", "Networking"],
    linkText: "View Credential",
    linkUrl: "https://coursera.org/share/37f7458fcb253bddf6409cbed5ed86f3",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/english",
    tabCategory: "certificate",
  },
  {
    id: 8,
    title: "Intermediate Kubernetes Operators",
    type: "CERT",
    description: "IBM",
    featured: false,
    tech: ["Kubernetes", "DevOps"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "6750584e7dae4e0988578ba39766e547",
    overview: "Issuer: IBM. Advanced concepts for building and managing Kubernetes Operators.",
    fullTech: ["Kubernetes", "Docker", "DevOps", "IBM Cloud", "Containerization"],
    linkText: "View Credential",
    linkUrl: "https://www.credly.com/badges/58238217-2b4f-4a82-80bc-b197c541b53b",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/kubernetes",
    tabCategory: "certificate",
  },
  {
    id: 9,
    title: "Data Science 101 Certificate",
    type: "CERT",
    description: "Cognitive Class",
    featured: false,
    tech: ["Data Science", "Python"],
    mockupType: "web",
    period: "May 2024",
    category: "Certification",
    credentialId: "df3bf9bdd004400d9d9ae1dbf27b57dd",
    overview: "Issuer: Cognitive Class. Foundational data science concepts, methodology, and tools.",
    fullTech: ["Data Science", "Python", "Machine Learning Basics", "Data Analysis"],
    linkText: "View Credential",
    linkUrl: "https://courses.cognitiveclass.ai/certificates/df3bf9bdd004400d9d9ae1dbf27b57dd",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/data-science",
    tabCategory: "certificate",
  },
  {
    id: 10,
    title: "Oracle Database Foundations",
    type: "CERT",
    description: "Oracle",
    featured: false,
    tech: ["Oracle", "Database"],
    mockupType: "web",
    period: "Jun 2022",
    category: "Certification",
    overview: "Issuer: Oracle. Covered foundational concepts of relational databases, data modeling, and SQL.",
    fullTech: ["Oracle DB", "SQL", "Database Design", "RDBMS"],
    linkText: "View Credential",
    linkUrl: "#",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/oracle",
    tabCategory: "certificate",
  },
  {
    id: 11,
    title: "ChatGPT + Excel",
    type: "CERT",
    description: "Vanderbilt University",
    featured: false,
    tech: ["ChatGPT", "Excel"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "e4a2518cdd57bab5596baddb4c0c2378",
    overview: "Issuer: Vanderbilt University. Master Data, Make Decisions, Tell Stories by combining Generative AI with Microsoft Excel.",
    fullTech: ["ChatGPT", "Microsoft Excel", "Prompt Engineering", "Data Analysis"],
    linkText: "View Credential",
    linkUrl: "https://coursera.org/share/e4a2518cdd57bab5596baddb4c0c2378",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/chatgpt",
    tabCategory: "certificate",
  },
  {
    id: 12,
    title: "Hardware and Network Troubleshooting",
    type: "CERT",
    description: "IBM",
    featured: false,
    tech: ["Hardware", "Networking"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "4231d48de2c0a1a7ba7765aae1bcf364",
    overview: "Issuer: IBM. Practical skills in diagnosing and resolving hardware and network infrastructure issues.",
    fullTech: ["Computer Hardware", "Network Troubleshooting", "IT Support", "Infrastructure"],
    linkText: "View Credential",
    linkUrl: "https://coursera.org/share/4231d48de2c0a1a7ba7765aae1bcf364",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/hardware",
    tabCategory: "certificate",
  },
  {
    id: 13,
    title: "Practice Exams for CompTIA A+",
    type: "CERT",
    description: "IBM",
    featured: false,
    tech: ["CompTIA A+", "IT Support"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    credentialId: "9903626e7fd8f908f59c196067b25615",
    overview: "Issuer: IBM. Comprehensive preparation for the CompTIA A+ certification covering hardware, networking, and security.",
    fullTech: ["CompTIA A+", "Hardware", "Networking", "Security", "OS Troubleshooting"],
    linkText: "View Credential",
    linkUrl: "https://coursera.org/share/9903626e7fd8f908f59c196067b25615",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/comptia",
    tabCategory: "certificate",
  },
  {
    id: 14,
    title: "Enterprise Design Thinking",
    type: "CERT",
    description: "IBM",
    featured: false,
    tech: ["Design Thinking", "UI/UX"],
    mockupType: "web",
    period: "May 2025",
    category: "Certification",
    overview: "Issuer: IBM. Focused on user-centered design, prototyping, and solving complex problems with Enterprise Design Thinking.",
    fullTech: ["Design Thinking", "UI/UX", "Problem Solving", "Prototyping"],
    linkText: "View Credential",
    linkUrl: "#",
    linkStyle: "light",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 1,
    imageExt: "jpg",
    folder: "certificates/ibm-design",
    tabCategory: "certificate",
  },
  {
    id: 15,
    title: "Sertifikasi Kompetensi BNSP",
    type: "CERT",
    description: "Badan Nasional Sertifikasi Profesi (BNSP)",
    featured: true,
    tech: ["Web Development", "BNSP"],
    mockupType: "web",
    period: "2026-2029",
    category: "Certification",
    overview: "Sertifikat kompetensi dari Badan Nasional Sertifikasi Profesi (BNSP) yang memvalidasi keahlian di bidang pengembangan web. (Terdiri dari 2 halaman, klik untuk melihat halaman kedua).",
    fullTech: ["Web Development", "Professional Certification", "BNSP"],
    linkText: "View Detail",
    linkUrl: "#",
    linkStyle: "dark",
    linkIcon: <Globe className="w-4 h-4" />,
    imageCount: 2,
    imageExt: "jpg",
    folder: "certificates/bnsp",
    tabCategory: "certificate",
  }
];

// WebP-optimized slide URL (v3 cache-bust). All PNG/JPG sources converted to WebP.
const slideSrc = (project: any, n: number): string =>
  `/${project.folder || `projects/project-${project.id}`}/slide-${n}.webp?v=3`;

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState("professional");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  const tabs = [
    { id: "professional", label: "Professional" },
    { id: "fun", label: "Side Projects" },
    { id: "certificate", label: "Certifications" },
  ];

  // Reset page to 1 when changing tabs
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  const filteredProjects = projects
    .filter(p => p.tabCategory === activeTab)
    .sort((a, b) => {
      // Prioritaskan yang 'featured' agar tampil di awal
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;

      // Jika status featured sama, urutkan berdasarkan tahun terbaru
      const yearA = parseInt(a.period.match(/\d{4}$/)?.[0] || "0", 10);
      const yearB = parseInt(b.period.match(/\d{4}$/)?.[0] || "0", 10);
      return yearB - yearA;
    });

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleNextSlide = () => {
    if (selectedProject) {
      setCurrentSlide((prev) => (prev + 1) % selectedProject.imageCount);
    }
  };

  const handlePrevSlide = () => {
    if (selectedProject) {
      setCurrentSlide((prev) => (prev - 1 + selectedProject.imageCount) % selectedProject.imageCount);
    }
  };

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative min-h-screen py-16 sm:py-24 lg:py-32 bg-white text-black overflow-hidden"
    >
      {/* Subtle Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "64px 64px"
        }}
      />

      <div className="container mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-3 sm:mb-4 block">
            Selected Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6 sm:mb-10">
            Featured Projects
          </h2>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className={`relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer select-none transition-colors duration-300 ${activeTab === tab.id
                  ? "bg-black text-white shadow-lg"
                  : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-400"
                  }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {paginatedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => {
                setSelectedProject(project);
                setCurrentSlide(0);
              }}
              className="group rounded-2xl sm:rounded-[2rem] border border-gray-100 bg-white shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col cursor-pointer hover:-translate-y-2"
            >
              {/* Image/Mockup Area */}
              <div className="relative h-48 sm:h-56 md:h-64 lg:h-80 bg-[#f8f9fa] flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                    backgroundSize: "16px 16px"
                  }}
                />

                {project.featured && (
                  <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 bg-black text-white text-[9px] sm:text-[10px] font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1 sm:gap-1.5 uppercase tracking-wider shadow-md">
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400 fill-yellow-400" />
                    Featured
                  </div>
                )}

                {project.mockupType === "mobile" ? (
                  <div className="relative w-[100px] sm:w-[120px] md:w-[140px] h-[200px] sm:h-[240px] md:h-[280px] bg-white rounded-[1.5rem] sm:rounded-[2rem] shadow-2xl border-4 border-gray-900 overflow-hidden transform group-hover:-translate-y-4 transition-transform duration-700 ease-out z-10 translate-y-8">
                    <Image
                      src={slideSrc(project, 1)}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = `https://placehold.co/400x800/e2e8f0/64748b?text=Please+add+image`;
                      }}
                    />
                  </div>
                ) : (
                  <div className="relative w-full max-w-md aspect-[16/10] bg-white rounded-lg sm:rounded-xl shadow-2xl border border-gray-200 overflow-hidden transform group-hover:scale-105 transition-transform duration-700 ease-out z-10 flex flex-col">
                    <div className="h-6 sm:h-8 bg-gray-50 border-b border-gray-100 flex items-center px-3 sm:px-4 gap-1 sm:gap-1.5 shrink-0">
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-400" />
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 relative overflow-hidden bg-white">
                      <Image
                        src={slideSrc(project, 1)}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/800x500/e2e8f0/64748b?text=Please+add+image`;
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Content Area */}
              <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 leading-tight line-clamp-2">
                    {project.title}
                  </h3>
                  <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest border border-gray-200 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded flex-shrink-0">
                    {project.type}
                  </span>
                </div>

                <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-6 md:mb-8 leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-[10px] sm:text-[11px] font-medium text-gray-500 border border-gray-200 bg-gray-50/50 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-16 text-gray-500">
              No projects found for this category yet.
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 sm:gap-4 mt-8 sm:mt-12">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 sm:px-4 py-2 rounded-full border border-gray-200 text-xs sm:text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors text-black"
            >
              Prev
            </button>
            <div className="flex items-center gap-1.5 sm:gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-colors ${currentPage === i + 1 ? "bg-black text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 sm:px-4 py-2 rounded-full border border-gray-200 text-xs sm:text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors text-black"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-8"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full sm:max-w-6xl h-[95vh] sm:h-[85vh] bg-white rounded-t-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 border-b border-gray-100 shrink-0">
                <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
                    <LayoutPanelLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base md:text-lg truncate">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors border border-gray-200 flex-shrink-0 ml-2"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {/* Modal Body — stacked on mobile, side by side on desktop */}
              <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
                {/* Image Area */}
                <div className="md:w-[65%] bg-[#f8f9fa] p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center relative min-h-[200px] sm:min-h-[300px] md:min-h-[400px]">

                  {/* Arrows */}
                  <button
                    onClick={handlePrevSlide}
                    className="absolute left-2 sm:left-4 md:left-6 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100 z-20 hover:bg-gray-50 transition-colors text-gray-400"
                  >
                    <span className="sr-only">Previous</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                  </button>
                  <button
                    onClick={handleNextSlide}
                    className="absolute right-2 sm:right-4 md:right-6 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-gray-100 z-20 hover:bg-gray-50 transition-colors text-gray-400"
                  >
                    <span className="sr-only">Next</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                  </button>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full flex items-center justify-center relative z-10"
                    >
                      <div
                        className={`relative ${selectedProject.mockupType === "mobile" || (selectedProject.id === 1 && currentSlide === 10)
                          ? "h-[250px] sm:h-[350px] md:h-[500px] w-[150px] sm:w-[200px] md:w-[250px] rounded-2xl sm:rounded-3xl border-4 sm:border-[6px] border-gray-900 shadow-xl overflow-hidden"
                          : "h-[200px] sm:h-[300px] md:h-[400px] w-full rounded-lg sm:rounded-xl overflow-hidden"
                          }`}
                      >
                        <Image
                          src={slideSrc(selectedProject, currentSlide + 1)}
                          alt={`${selectedProject.title} - Slide ${currentSlide + 1}`}
                          fill
                          sizes="(max-width: 768px) 90vw, 60vw"
                          className="object-contain drop-shadow-2xl"
                          loading="lazy"
                          onError={(e) => {
                            const isMobileError = selectedProject.mockupType === 'mobile' || (selectedProject.id === 1 && currentSlide === 10);
                            e.currentTarget.src = `https://placehold.co/${isMobileError ? '400x800' : '800x500'}/e2e8f0/64748b?text=Please+add+image`;
                          }}
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Dots */}
                  <div className="absolute bottom-3 sm:bottom-6 md:bottom-8 flex items-center gap-1 sm:gap-1.5 z-20">
                    {[...Array(selectedProject.imageCount)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1.5 sm:h-2 rounded-full transition-all ${i === currentSlide ? "bg-black w-3 sm:w-4" : "bg-gray-300 w-1.5 sm:w-2 hover:bg-gray-400"}`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Right: Details — scrollable on mobile */}
                <div className="md:w-[35%] p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col overflow-y-auto">
                  <div className="flex flex-col gap-2 sm:gap-3 text-[10px] sm:text-xs font-medium text-gray-500 mb-6 sm:mb-8 md:mb-10 border-b border-gray-100 pb-4 sm:pb-5">
                    <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                        {selectedProject.period}
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {selectedProject.mockupType === "mobile" ? <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" /> : <Monitor className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />}
                        {selectedProject.category}
                      </div>
                    </div>
                    {(selectedProject as any).credentialId && (
                      <div className="flex items-start gap-2 text-gray-600 bg-gray-50 p-2 rounded-md border border-gray-100">
                        <span className="font-semibold shrink-0">Credential ID:</span>
                        <span className="break-all font-mono text-[10px] sm:text-[11px]">{(selectedProject as any).credentialId}</span>
                      </div>
                    )}
                  </div>

                  <div className="mb-6 sm:mb-8 md:mb-10">
                    <h4 className="text-[10px] font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3 sm:mb-4">
                      Project Overview
                    </h4>
                    <div className="relative pr-1 sm:pr-2">
                      <div
                        className="max-h-[120px] sm:max-h-[160px] overflow-y-auto pr-2 sm:pr-4"
                        style={{
                          scrollbarWidth: "thin",
                          scrollbarColor: "#d1d5db #f3f4f6"
                        }}
                      >
                        <p className="text-xs sm:text-[13px] text-gray-600 leading-[1.7] sm:leading-[1.8] font-light">
                          {selectedProject.overview}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6 sm:mb-8 md:mb-10">
                    <h4 className="text-[10px] font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3 sm:mb-4">
                      Tech Architecture
                    </h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
                      {selectedProject.fullTech.map((t, i) => (
                        <span
                          key={i}
                          className="text-[10px] sm:text-[11px] font-medium text-gray-600 border border-gray-200 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <h4 className="text-[10px] font-semibold tracking-[0.2em] text-gray-400 uppercase mb-3 sm:mb-4">
                      Project Links
                    </h4>
                    <div className="flex flex-col gap-2 sm:gap-3">
                      <a
                        href={selectedProject.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-medium transition-colors text-xs sm:text-sm ${selectedProject.linkStyle === "dark"
                          ? "bg-black text-white hover:bg-gray-900"
                          : "bg-white text-black border border-gray-200 hover:bg-gray-50"
                          }`}
                      >
                        {selectedProject.linkIcon}
                        {selectedProject.linkText}
                      </a>
                      {('link2Text' in selectedProject) && selectedProject.link2Text && (
                        <a
                          href={(selectedProject as any).link2Url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-full flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-4 rounded-xl font-medium transition-colors text-xs sm:text-sm bg-white text-black border border-gray-200 hover:bg-gray-50"
                        >
                          {(selectedProject as any).link2Icon}
                          {(selectedProject as any).link2Text}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-100 text-[9px] sm:text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    <span>Interactive View</span>
                    <span>Image {currentSlide + 1} of {selectedProject.imageCount}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
