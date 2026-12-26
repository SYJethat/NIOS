export type NotificationCategory = "Notification" | "Circular" | "Tender" | "Recruitment";

export interface NotificationItem {
  id: string;
  title: string;
  category: NotificationCategory;
  date: string;
  year: string;
  department: string;
  href: string;
  isNew?: boolean;
}

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Circular by AICTE — Recognition of National Institute of Open Schooling (NIOS) qualifications for admission in AICTE approved institutions",
    category: "Notification",
    date: "2025",
    year: "2025",
    department: "Academic",
    href: "https://www.nios.ac.in/media/documents/notification/yr2025/Misc/AICTE_NIOS.pdf",
    isNew: true,
  },
  {
    id: "notif-2",
    title: "BID OPENING MEETING — Development, Hosting, Operation and Maintenance of an AI-Driven Learning Management System (LMS)",
    category: "Tender",
    date: "2026",
    year: "2026",
    department: "Computer Unit",
    href: "https://www.nios.ac.in/tender-notice.aspx",
    isNew: true,
  },
  {
    id: "notif-3",
    title: "Notice Inviting Tender (Limited Tender Enquiry) for Renovation of Conference Rooms at NIOS Headquarters, NOIDA",
    category: "Tender",
    date: "2026",
    year: "2026",
    department: "Administration",
    href: "https://www.nios.ac.in/tender-notice.aspx",
    isNew: true,
  },
  {
    id: "notif-4",
    title: "Walk-in-Interview for Engaging Consultants (Linguistics) & Academic Personnel on Contract Basis at NIOS HQ, NOIDA",
    category: "Recruitment",
    date: "Nov 2026",
    year: "2026",
    department: "Administration",
    href: "https://www.nios.ac.in/vacancy.aspx",
    isNew: true,
  },
  {
    id: "notif-5",
    title: "Supreme Court Judgment regarding Equivalence of NIOS Qualifications for NEET-UG Eligibility",
    category: "Notification",
    date: "2024",
    year: "2024",
    department: "Evaluation",
    href: "https://www.nios.ac.in/media/documents/notification/yr2024/Misc/SCI_Judgement_NEET.pdf",
  },
  {
    id: "notif-6",
    title: "List of Fake Websites Resembling NIOS — Public Advisory for Learners & Parents (एनआईओएस जैसी दिखने वाली नकली वेबसाइटों की सूची)",
    category: "Notification",
    date: "2025",
    year: "2025",
    department: "Student Support Services",
    href: "/fake-website",
    isNew: true,
  },
  {
    id: "notif-7",
    title: "Equivalence Notification — Government of Tamil Nadu Recognition of NIOS Secondary & Senior Secondary Certificates",
    category: "Notification",
    date: "2024",
    year: "2024",
    department: "Academic",
    href: "https://www.nios.ac.in/media/documents/notification/NIOS_Equivalancey_Govt_of_TN.pdf",
  },
  {
    id: "notif-8",
    title: "Vacancy Notification 04/2023 — Latest Update on Regular / Deputation Posts (Joint Director CBC, Joint Director Media)",
    category: "Recruitment",
    date: "2024",
    year: "2024",
    department: "Administration",
    href: "https://www.nios.ac.in/vacancy.aspx",
  },
  {
    id: "notif-9",
    title: "Office Order: Grant of Equivalence — Board of Secondary Education Odisha, Cuttack",
    category: "Circular",
    date: "2023",
    year: "2023",
    department: "Administration",
    href: "https://www.nios.ac.in/media/documents/officeorder/Notification_odisa.pdf",
  },
  {
    id: "notif-10",
    title: "Circular: Implementation of Digital E-Payment & Online Fee Collection Across NIOS Regional Centres",
    category: "Circular",
    date: "2023",
    year: "2023",
    department: "Finance & Accounts",
    href: "https://www.nios.ac.in/notice-boardoffice-order.aspx",
  },
];
