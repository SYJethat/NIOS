export interface Programme {
  id: string;
  slug: string;
  code: string;
  title: string;
  titleHi: string;
  level: string;
  description: string;
  highlights: string[];
  image: string;
  href: string;
}

export const ACADEMIC_PROGRAMMES: Programme[] = [
  {
    id: "obe",
    slug: "open-basic-education",
    code: "OBE (Levels A, B & C)",
    title: "Open Basic Education",
    titleHi: "मुक्त बुनियादी शिक्षा (OBE)",
    level: "Equivalent to Classes III, V & VIII",
    description:
      "An elementary education programme for out-of-school children, neo-literates, and adults, offering equivalency at Level A (Class III), Level B (Class V), and Level C (Class VIII).",
    highlights: [
      "Three progressive levels: A, B, and C",
      "Flexible age-inclusive enrolment for children & adults",
      "Delivered through Accredited Agencies (AAs)",
    ],
    image: "/images/banners/obe-banner.jpg",
    href: "/programmes#obe",
  },
  {
    id: "secondary",
    slug: "secondary-education",
    code: "Class X Equivalent",
    title: "Secondary Education",
    titleHi: "माध्यमिक शिक्षा (कक्षा X)",
    level: "Secondary Certificate",
    description:
      "Recognized Secondary School Certificate programme offering wide subject choices across Languages, Mathematics, Science & Technology, Social Science, Economics, Business Studies, and Indian Culture.",
    highlights: [
      "Minimum 5 subjects (including 1 or 2 languages)",
      "5-year validity with up to 9 examination chances",
      "Transfer of Credit (TOC) facility available",
    ],
    image: "/images/gallery/gallery-1.jpg",
    href: "/programmes#secondary",
  },
  {
    id: "senior-secondary",
    slug: "senior-secondary-education",
    code: "Class XII Equivalent",
    title: "Senior Secondary Education",
    titleHi: "उच्च माध्यमिक शिक्षा (कक्षा XII)",
    level: "Senior Secondary Certificate",
    description:
      "Pre-degree qualification recognized by national boards, universities, and AICTE-approved institutions across Humanities, Commerce, and Science streams with flexible subject combinations.",
    highlights: [
      "30+ subjects across Science, Commerce & Humanities",
      "On-Demand Examination (ODE) flexibility",
      "Accepted for higher education & competitive exams",
    ],
    image: "/images/gallery/gallery-2.jpg",
    href: "/programmes#senior-secondary",
  },
  {
    id: "vocational",
    slug: "vocational-education",
    code: "NSQF Aligned",
    title: "Vocational Education",
    titleHi: "व्यावसायिक शिक्षा कार्यक्रम",
    level: "Certificate & Diploma Courses",
    description:
      "Skill development and livelihood-oriented courses spanning Computer & IT, Agriculture, Health & Paramedical, Yoga, Engineering & Technology, Home Science, and Entrepreneurship.",
    highlights: [
      "6-month to 2-year certificate and diploma programmes",
      "Can be pursued standalone or alongside academic courses",
      "Practical training at Accredited Vocational Institutions (AVIs)",
    ],
    image: "/images/banners/dnys-banner.jpg",
    href: "/vocational",
  },
];
