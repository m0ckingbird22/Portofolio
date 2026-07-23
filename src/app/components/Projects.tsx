"use client";
import { useState } from "react";
import FlowingMenu from "./FlowingMenu";
import ProjectModal, { type Project } from "./ProjectModal";

const projectItems: Project[] = [
  {
    text: "Data Warehousing",
    image:
      "https://images.pexels.com/photos/9464856/pexels-photo-9464856.jpeg?auto=compress&cs=tinysrgb&w=600",
    role: "Data Engineer / ETL Developer",
    description:
      "Membangun pipeline Data Warehouse end-to-end untuk transportasi umum Jakarta (Transjakarta, MRT, KRL) — dari integrasi 3 sumber data heterogen (GTFS CSV, JSON manual, data sintetis Google Maps), transformasi ke star schema, load ke Google BigQuery, lalu menjawab 10 business questions lewat query OLAP dan visualisasi.",
    whatIBuilt: [
      "Data Integration 3 Sumber Heterogen",
      "Star Schema",
      "ETL Pipeline",
      "OLAP Queries & Visualisasi",
      "Interactive Python Book",
    ],
    tech: ["Python", "BigQuery", "GTFS", "SQL", "ETL"],
    github: "https://github.com/m0ckingbird22/TUBES_DTWM_TRANSJAKARTA",
  },
  {
    text: "Profile Matching",
    image: "https://picsum.photos/seed/nebula/600/400",
    role: "FullStack Desktop Developer",
    description:
      "Implementasi algoritma Profile Matching untuk mencocokkan profil kandidat dengan kebutuhan posisi. Menghitung bobot kompetensi dan mengurutkan kandidat berdasarkan skor kesesuaian.",
    whatIBuilt: [
      "Login & Session Management (Admin)",
      "Master Data Kandidat, Kriteria, Perusahaan & Lowongan",
      "Manajemen Profil Ideal & Input Nilai Kandidat",
      "Algoritma Profile Matching (Perhitungan Gap, Bobot Gap & Hasil Akhir)",
      "Proses Perhitungan & Ranking Otomatis",
      "Laporan Hasil dengan Export PDF",
      "Database Schema MySQL",
      "Java Swing UI dengan FlatLaf",
    ],
    tech: [
      "Java",
      "Java Swing",
      "MySQL",
      "Flatlaf",
      "DAO",
      "Service",
      "View",
      "Apache",
      "Netbeans",
    ],
    github: "https://github.com/m0ckingbird22/Profile-matching-projects",
  },
  {
    text: "ERP-Apex Ferro",
    image:
      "https://images.pexels.com/photos/30335251/pexels-photo-30335251.jpeg?auto=compress&cs=tinysrgb&w=600",
    role: "Frontend",
    description:
      "Membantu mengembangkan frontend Appex ERP (sistem ERP manufacturing) memakai React 19, TypeScript, dan Vite. Bekerja mengikuti design system yang sudah ada untuk membangun halaman-halaman modul bisnis seperti Dashboard,Master Data, Planning, Production, Purchasing, dan Warehouse. Fokus pada pembuatan komponen UI reusable, integrasiAPI, dan validasi form.",
    whatIBuilt: [
      "Halaman CRUD untuk modul bisnis (Master Data, Warehouse, Production) list, create, edit, delete denganDataTable + filter + pagination",
      "Komponen form dengan validasi memakai react-hook-form + Zod (input text, select, date picker, file upload)",
      "Integrasi API ke backend memakai TanStack Query handle loading, error, dan refetch data",
      "Dashboard UI dengan KPI Card dan grafik tren (Recharts) untuk visualisasi data produksi & warehouse",
      "Komponen reusable mengikuti design system (Button, Input, Dialog, Table) dengan Tailwind CSS + shadcn/ui",
      "Navigasi sidebar dinamis dan routing halaman memakai TanStack Router",
      "State management sederhana untuk UI (sidebar, theme, filter) memakai Zustand",
      "Toast notifikasi & feedback state (loading, empty, error) untuk pengalaman user yang lebih baik",
    ],
    tech: [
      "HTML",
      "Tailwind",
      "Javascript",
      "Typescript",
      "Vite",
      "React",
      "TanStack Router",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "react-hook-form",
      "Zod",
      "Recharts",
      "shadcn/ui (Radix)",
      "Git",
    ],
    github: "https://github.com/hijrah-erp",
  },
  {
    text: "EPL Team Performance Predictor",
    image:
      "https://images.pexels.com/photos/17160685/pexels-photo-17160685.jpeg?auto=compress&cs=tinysrgb&w=600",
    role: "Machine Learning Engineer",
    description:
      "Mengembangkan aplikasi web interaktif untuk prediksi performa tim English Premier League (EPL) musim 2006–2018 menggunakan Python, Streamlit, dan Scikit-learn. Membangun pipeline mulai dari preprocessing data statistiktim (penanganan missing value, labeling berbasis median), pelatihan model Random Forest Classifier, hingga visualisasifeature importance. Fokus pada pembuatan dashboard yang memungkinkan pengguna memilih tim dan musim untuk melihatstatistik kunci (goals, wins, clean sheet, dll) serta mendapatkan prediksi apakah tim termasuk Top Performer.",
    whatIBuilt: [
      "EPL Team Performance Lookup App",
      "Random Forest Classification Model",
      "Top Performer Prediction (median-based labeling)",
      "Interactive Team & Season Selector",
      "Stats Metrics Dashboard",
      "Feature Importance Visualization",
    ],
    tech: [
      "Python",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Random Forest",
      "Data Visualization",
    ],
    github: "https://github.com/m0ckingbird22/EPL-team-predictor",
  },
  {
    text: "PPKMB Projects",
    image:
      "https://images.pexels.com/photos/3872166/pexels-photo-3872166.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "COMING SOON",
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <section
        id="projects"
        className="min-h-screen flex flex-col items-center justify-center py-16 sm:py-24 gap-3"
      >
        <div className="w-full max-w-7xl px-4 sm:px-6">
          <h2 className="text-foreground text-2xl sm:text-3xl md:text-4xl font-light">
            P3 - Projects
          </h2>
        </div>
        <div
          className="w-full overflow-hidden"
          style={{ height: "70vh", minHeight: "500px" }}
        >
          <FlowingMenu
            items={projectItems}
            bgColor="#0a0a0a"
            textColor="#ffffff"
            marqueeBgColor="#ffffff"
            marqueeTextColor="#0a0a0a"
            borderColor="rgba(255,255,255,0.1)"
            onItemClick={(idx) => setSelected(projectItems[idx])}
          />
        </div>
      </section>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
