export type DocumentCategory =
  | "Prospectus"
  | "Academic Material"
  | "Vocational"
  | "Report & Journal"
  | "Policy & RTI";

export interface DocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  format: string;
  size: string;
  year: string;
  language: string;
  href: string;
}

export const DOCUMENTS: DocumentItem[] = [
  {
    id: "doc-1",
    title: "NIOS Profile 2022 (English) — Institutional Overview & Milestones",
    category: "Report & Journal",
    format: "PDF",
    size: "47.8 MB",
    year: "2022",
    language: "English",
    href: "https://www.nios.ac.in/media/documents/NIOS_PROFILE%20FINAL_eng_2022.pdf",
  },
  {
    id: "doc-2",
    title: "NIOS Profile 2022 (Hindi) — राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान प्रोफ़ाइल",
    category: "Report & Journal",
    format: "PDF",
    size: "48.2 MB",
    year: "2022",
    language: "Hindi",
    href: "https://www.nios.ac.in/media/documents/NIOS_PROFILE/NIOS_profile_2022-Hindi.pdf",
  },
  {
    id: "doc-3",
    title: "Academic Course Prospectus 2026–27 (Secondary & Sr. Secondary)",
    category: "Prospectus",
    format: "PDF",
    size: "5.4 MB",
    year: "2026",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/student-information-section/prospectus.aspx",
  },
  {
    id: "doc-4",
    title: "Open Basic Education (OBE) Programme Prospectus 2026–27 (Adolescents, Adults & Children)",
    category: "Prospectus",
    format: "PDF",
    size: "3.2 MB",
    year: "2026",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/student-information-section/prospectus.aspx",
  },
  {
    id: "doc-5",
    title: "Vocational Courses Prospectus 2026",
    category: "Prospectus",
    format: "PDF",
    size: "4.1 MB",
    year: "2026",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/student-information-section/prospectus.aspx",
  },
  {
    id: "doc-6",
    title: "Frequently Asked Questions (FAQs) — Vocational Education Programmes (2023-24)",
    category: "Vocational",
    format: "PDF",
    size: "1.2 MB",
    year: "2024",
    language: "Bilingual (EN/HI)",
    href: "https://www.nios.ac.in/media/documents/prospectus/Vocational/FAQ_Vocational-2023-24.pdf",
  },
  {
    id: "doc-7",
    title: "AICTE Recognition Circular for NIOS Qualifications",
    category: "Policy & RTI",
    format: "PDF",
    size: "420 KB",
    year: "2025",
    language: "English",
    href: "https://www.nios.ac.in/media/documents/notification/yr2025/Misc/AICTE_NIOS.pdf",
  },
  {
    id: "doc-8",
    title: "Secondary Course (Class X) Self-Learning Study Material — Science & Technology (212)",
    category: "Academic Material",
    format: "PDF",
    size: "6.4 MB",
    year: "2024",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/online-course-material/secondary-courses.aspx",
  },
  {
    id: "doc-9",
    title: "Senior Secondary Course (Class XII) Study Material — Political Science (317)",
    category: "Academic Material",
    format: "PDF / ZIP",
    size: "12.5 MB",
    year: "2024",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/online-course-material/sr-secondary-courses.aspx",
  },
  {
    id: "doc-10",
    title: "Norms and Procedure for Accreditation of Vocational Educational Courses (615–625)",
    category: "Vocational",
    format: "PDF",
    size: "1.98 MB",
    year: "2024",
    language: "Hindi / English",
    href: "https://www.nios.ac.in/departmentsunits/vocational-education.aspx",
  },
  {
    id: "doc-11",
    title: "COMOSA Journal of Open Schooling — Vol V, No. 2 (July–December 2014)",
    category: "Report & Journal",
    format: "PDF",
    size: "746 KB",
    year: "2014",
    language: "English",
    href: "https://www.nios.ac.in/media/documents/comosajournal/Jul_Dec_2014.pdf",
  },
  {
    id: "doc-12",
    title: "COMOSA Journal of Open Schooling — Vol IV, No. 1 (January–June 2013)",
    category: "Report & Journal",
    format: "PDF",
    size: "588 KB",
    year: "2013",
    language: "English",
    href: "https://www.nios.ac.in/about-us/publication.aspx",
  },
  {
    id: "doc-13",
    title: "Open Learning — An Awareness Magazine for NIOS Learners (January–June 2013)",
    category: "Academic Material",
    format: "PDF",
    size: "7.89 MB",
    year: "2013",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/about-us/publication.aspx",
  },
  {
    id: "doc-14",
    title: "NIOS: The Way Forward — Strategic Roadmap Document",
    category: "Report & Journal",
    format: "PDF",
    size: "238 KB",
    year: "2022",
    language: "English",
    href: "https://www.nios.ac.in/about-us/publication.aspx",
  },
  {
    id: "doc-15",
    title: "NIOS Annual Reports & Annual Accounts / Audit Reports",
    category: "Report & Journal",
    format: "Portal",
    size: "Archive",
    year: "2025",
    language: "English / Hindi",
    href: "https://www.nios.ac.in/about-us/publication.aspx",
  },
  {
    id: "doc-16",
    title: "RTI Act 2005 — Section 4(1)(b) Mandatory Proactive Disclosure Compendium",
    category: "Policy & RTI",
    format: "PDF",
    size: "980 KB",
    year: "2025",
    language: "English",
    href: "https://www.nios.ac.in/rti-disclosure.aspx",
  },
];
