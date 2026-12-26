export interface Department {
  id: string;
  name: string;
  nameHi: string;
  headRole: string;
  mandate: string;
  keyFunctions: string[];
  email?: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: "academic",
    name: "Academic Department",
    nameHi: "शैक्षणिक विभाग",
    headRole: "Director (Academic)",
    mandate:
      "Curriculum design, instructional material development, Open Basic Education (OBE), Secondary & Senior Secondary academic programmes, and faculty orientation.",
    keyFunctions: [
      "Curriculum & syllabus revision aligned with NEP 2020",
      "Self-Learning Material (SLM) development in multiple languages",
      "Tutor Marked Assignments (TMA) & Academic Facilitators",
    ],
  },
  {
    id: "vocational",
    name: "Vocational Education Department",
    nameHi: "व्यावसायिक शिक्षा विभाग",
    headRole: "Director (Vocational Education)",
    mandate:
      "Planning, curriculum development, and accreditation of Vocational Education & Training (VET) programmes and Accredited Vocational Institutions (AVIs).",
    keyFunctions: [
      "100+ NSQF-aligned vocational & life-enrichment courses",
      "Accreditation norms for AVIs and ITIs (NIOS–DGT scheme)",
      "Skill assessment & practical examination coordination",
    ],
  },
  {
    id: "sss",
    name: "Student Support Services (SSS)",
    nameHi: "शिक्षार्थी सहायता सेवा विभाग",
    headRole: "Director (SSS)",
    mandate:
      "Admissions, accreditation of Study Centres (AIs), Regional Centre coordination, learner grievance redressal, and toll-free Learner Support Centre.",
    keyFunctions: [
      "Online Admission Streams I–IV & SDMIS operations",
      "Toll-Free Helpline 1800 180 9393 & lsc@nios.ac.in",
      "Monitoring of Regional Centres and Accredited Institutions",
    ],
  },
  {
    id: "evaluation",
    name: "Evaluation Department",
    nameHi: "मूल्यांकन विभाग",
    headRole: "Director (Evaluation)",
    mandate:
      "Conduct of Public Examinations, On-Demand Examinations (ODE), question bank management, result processing, and certification.",
    keyFunctions: [
      "Bi-annual Public Examinations (April/May & October/November)",
      "On-Demand Examination System (ODES) at HQ & Regional Centres",
      "Marksheet, Migration & Provisional Certificate issuance",
    ],
  },
  {
    id: "administration",
    name: "Administration Department",
    nameHi: "प्रशासन विभाग",
    headRole: "Secretary, NIOS",
    mandate:
      "Human resource management, recruitment, vigilance, RTI coordination, legal matters, procurement tenders, and General Body / Executive Board secretariat.",
    keyFunctions: [
      "Recruitment & establishment orders",
      "Tenders, procurement & estate management",
      "RTI Act 2005 compliance & official circulars",
    ],
  },
  {
    id: "mpdd",
    name: "Material Production, Dispatch & Distribution (MPDD)",
    nameHi: "सामग्री उत्पादन, प्रेषण एवं वितरण विभाग",
    headRole: "Deputy Director (MPDD)",
    mandate:
      "Printing, warehousing, and timely dispatch of Self-Learning Materials (SLMs) to learners and Regional Centres nationwide.",
    keyFunctions: [
      "Bulk printing & quality assurance of study materials",
      "Direct-to-learner & Regional Centre book dispatch tracking",
    ],
  },
  {
    id: "media",
    name: "Media Unit / Telecast",
    nameHi: "मीडिया इकाई",
    headRole: "Joint Director (Media)",
    mandate:
      "Production and broadcast of audio-visual educational programmes, Mukta Vidya Vani, and SWAYAM Prabha / PM e-VIDYA DTH channels.",
    keyFunctions: [
      "Live interactive audio/video counselling sessions",
      "Indian Sign Language (ISL) video content production",
    ],
  },
  {
    id: "rdc",
    name: "Research & Development Cell",
    nameHi: "अनुसंधान एवं विकास प्रकोष्ठ",
    headRole: "Head (R&D Cell)",
    mandate:
      "Institutional research, policy studies, COMOSA & Indian Journal of Open Schooling (IJOS) publications, and impact evaluations.",
    keyFunctions: [
      "Action research on open and distance learning",
      "International & national open schooling conferences",
    ],
  },
];
