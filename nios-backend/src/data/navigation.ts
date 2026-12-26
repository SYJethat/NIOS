export interface NavSubItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavChild {
  label: string;
  labelHi?: string;
  href: string;
  description?: string;
  external?: boolean;
  subItems?: NavSubItem[];
}

export interface NavGroup {
  groupTitle: string;
  groupTitleHi?: string;
  items: NavChild[];
}

export interface NavItem {
  id: string;
  label: string;
  labelHi: string;
  href: string;
  groups?: NavGroup[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  {
    id: "home",
    label: "Home",
    labelHi: "मुख्य पृष्ठ",
    href: "/",
  },
  {
    id: "about",
    label: "About NIOS",
    labelHi: "एनआईओएस के बारे में",
    href: "/about",
    groups: [
      {
        groupTitle: "Institutional Overview",
        groupTitleHi: "संस्थान परिचय",
        items: [
          {
            label: "Profile",
            href: "/about/profile",
            description: "Established Nov 1989 by Ministry of Education, Govt. of India",
          },
          {
            label: "Chairman's Message",
            href: "/about/chairman-message",
            description: "Message from Prof. Akhilesh Mishra, Chairman, NIOS",
          },
          {
            label: "Objectives & Functions",
            href: "/about/vision-mission",
            description: "16 statutory functions, duties & objectives of NIOS",
          },
          {
            label: "Vision & Mission",
            href: "/about/vision-mission",
            description: "Quality policy, vision & inclusive open schooling",
          },
          {
            label: "At a Glance",
            href: "/about/at-a-glance",
            description: "Key facts, milestones & pan-India overview",
          },
        ],
      },
      {
        groupTitle: "Governance & People",
        groupTitleHi: "शासन एवं अधिकारी",
        items: [
          {
            label: "Committees",
            href: "/about/committees",
            description: "General Body, Executive Board & Academic Committees",
          },
          {
            label: "List of Ex-Chairpersons",
            href: "/about/ex-chairpersons",
            description: "Former Chairpersons of NOS / NIOS since 1989",
          },
          {
            label: "Staff List",
            href: "/about/staff-list",
            description: "Directory of NIOS officials & departments",
          },
          {
            label: "Departments & Units",
            href: "/about/departments",
            description: "Academic, Vocational, Evaluation, SSS & Media Units",
          },
          {
            label: "Citizens' Charter",
            href: "/about/citizens-charter",
            description: "Service standards & responsibility centres",
          },
        ],
      },
      {
        groupTitle: "Initiatives, Network & RTI",
        groupTitleHi: "पहल, नेटवर्क एवं आरटीआई",
        items: [
          {
            label: "Publication",
            href: "/about/publication",
            description: "Institutional publications, reports & manuals",
          },
          {
            label: "International Activities",
            href: "/about/international-activities",
            description: "Global collaborations, UNESCO & COL initiatives",
          },
          {
            label: "Research & Development Cell",
            href: "/about/research-development",
            description: "Research proposals, fellowships & ODL studies",
          },
          {
            label: "NCOS",
            href: "/about/ncos",
            description: "National Consortium for Open Schooling & SOSs",
          },
          {
            label: "Regional Center Website",
            href: "/regional-centres",
            description: "Pan-India network of Regional Centres & Sub-Centres",
          },
          {
            label: "RTI Disclosure",
            href: "/rti",
            description: "Mandatory Section 4(1)(b) RTI Act 2005 disclosures",
          },
          // {
          //   label: "Photo & Video Gallery",
          //   href: "/gallery",
          //   description: "60 official NIOS event albums & telecast videos",
          // },
        ],
      },
    ],
  },
  {
    id: "academics",
    label: "Academics",
    labelHi: "शैक्षणिक",
    href: "/programmes",
    groups: [
      {
        groupTitle: "Academic Programmes",
        groupTitleHi: "शैक्षणिक कार्यक्रम",
        items: [
          { label: "Prospectus", href: "/academics/prospectus", description: "Academic, OBE & Vocational course prospectuses (2026–27)" },
          { label: "Secondary (Class X)", href: "/academics/secondary", description: "Flexible 5-year completion window with credit transfer" },
          { label: "Sr. Secondary (Class XII)", href: "/academics/senior-secondary", description: "Pre-degree courses across Humanities, Science & Commerce" },
          { label: "Open Basic Education (OBE)", href: "/academics/obe", description: "Levels A, B and C (equivalent to Classes III, V & VIII)" },
          { label: "D.El.Ed (Dip. in Elementary Education)", href: "/academics/dled", description: "Diploma in Elementary Education for in-service teachers" },
        ],
      },
      {
        groupTitle: "Vocational & Skill Schemes",
        groupTitleHi: "व्यावसायिक एवं कौशल योजनाएं",
        items: [
          { label: "Vocational Education", href: "/vocational", description: "Skill & livelihood courses aligned with NSQF" },
          { label: "NIOS–DGT Scheme", href: "/academics/nios-dgt", description: "Integrated Academic Certification for ITI learners" },
          { label: "Vocational Portal (voc.nios.ac.in)", href: "https://voc.nios.ac.in/", external: true, description: "Vocational admissions, AVIs & practical exams" },
          { label: "AVI Accreditation (e-Accr)", href: "https://eaccr.nios.ac.in/", external: true, description: "Accreditation norms & online portal" },
        ],
      },
      {
        groupTitle: "Learning Resources",
        groupTitleHi: "अध्ययन संसाधन",
        items: [
          {
            label: "Online Study Materials",
            href: "/study-materials",
            description: "Self-learning books, syllabi & question papers",
            subItems: [
              { label: "Secondary Textbooks", href: "/study-materials/secondary-courses" },
              { label: "Sr. Secondary Textbooks", href: "https://www.nios.ac.in/online-course-material/sr-secondary-courses.aspx", external: true },
            ],
          },
          { label: "Digital Library & OER", href: "/digital-library", description: "Open Educational Resources & SWAYAM courses" },
          { label: "Publications & Reports", href: "/publications", description: "Prospectuses, annual reports & COMOSA journal" },
        ],
      },
    ],
  },
  {
    id: "learners",
    label: "Learners Corner",
    labelHi: "शिक्षार्थी कोना",
    href: "/learners",
    groups: [
      {
        groupTitle: "Admission & Streams",
        groupTitleHi: "प्रवेश एवं धाराएँ",
        items: [
          {
            label: "Online Admission Overview",
            href: "/learners/admission",
            description: "Stream I, II, III & IV eligibility and schedule",
            subItems: [
              { label: "Stream 1 (Public Exam)", href: "/learners/admission" },
              { label: "Stream 2 (TOC)", href: "/learners/admission" },
              { label: "Stream 3 & 4 (On-Demand)", href: "/learners/admission" },
            ],
          },
          { label: "SDMIS Admission Portal", href: "https://sdmis.nios.ac.in/", external: true, description: "Official Student Data Management & Admission Portal" },
          { label: "Prospectus & Fee Structure", href: "/academics/prospectus", description: "Download Academic & Vocational Prospectuses" },
          { label: "Admission Procedure Videos", href: "/learners/admission-videos", description: "Step-by-step video walkthroughs for learners" },
        ],
      },
      {
        groupTitle: "Learner Support & Resources",
        groupTitleHi: "शिक्षार्थी सहायता एवं संसाधन",
        items: [
          { label: "Learner Support Centre", href: "/learners", description: "Toll-free helpline 1800 180 9393 & grievance portal" },
          { label: "Online Course Material", href: "/learners/study-materials", description: "Download textbooks in English, Hindi & regional languages" },
          { label: "Locate Study Centre", href: "/learners/study-centres", description: "Find Accredited Institutions (AI / AVI)" },
          { label: "Tutor Marked Assignments (TMA)", href: "/learners/tma", description: "Download Secondary & Sr. Secondary TMAs and upload via SDMIS" },
          { label: "e-Services & Student Info", href: "/learners/e-services", description: "Record corrections, duplicate certificates & PCP schedules" },
          { label: "FAQs", href: "/learners/faqs", description: "Frequently asked questions on admission & exams" },
        ],
      },
    ],
  },
  {
    id: "examination",
    label: "Examination & Results",
    labelHi: "परीक्षा एवं परिणाम",
    href: "/examination",
    groups: [
      {
        groupTitle: "Examinations & Assessment",
        groupTitleHi: "परीक्षा एवं मूल्यांकन",
        items: [
          {
            label: "Public & On-Demand Exams",
            href: "/examination",
            description: "April/May, Oct/Nov Public Exams & ODE schedule",
            subItems: [
              { label: "Public Exam (Apr/Oct)", href: "/examination" },
              { label: "On-Demand Exam (ODES)", href: "/on-demand-examination" },
            ],
          },
          { label: "On-Demand Examination (ODES)", href: "/on-demand-examination", description: "Year-round flexible exam system at HQ & KVS centres" },
          { label: "Exam Portal (exams.nios.ac.in)", href: "https://exams.nios.ac.in/", external: true, description: "Exam fee payment, hall ticket & date sheet" },
        ],
      },
      {
        groupTitle: "Official Result Portals",
        groupTitleHi: "आधिकारिक परीक्षा परिणाम",
        items: [
          { label: "Results Overview & DigiLocker", href: "/results", description: "Official marksheets, migration & certificates" },
          { label: "Secondary & Sr. Secondary Results", href: "https://results.nios.ac.in/", external: true, description: "Public & On-Demand Examination results" },
          { label: "On-Demand Examination Results", href: "https://results.nios.ac.in/", external: true, description: "ODE results from June 2018 onwards" },
          { label: "Vocational & ASHA Exam Results", href: "https://voc.nios.ac.in/", external: true, description: "Vocational, NSQF, ASHA & Community Health results" },
        ],
      },
      {
        groupTitle: "Verification, Date Sheets & Orders",
        groupTitleHi: "सत्यापन, डेट शीट एवं आदेश",
        items: [
          { label: "Result Verification (D.El.Ed. / ITI / Old)", href: "/results", description: "Legacy archives, ITI learners & D.El.Ed. results" },
          { label: "Academic & Vocational Date Sheets", href: "/results", description: "All India, Overseas & Vocational theory date sheets" },
          { label: "Exam Notifications & Guidelines", href: "/results", description: "40+ official exam circulars, fee & assessment orders" },
          { label: "Rechecking & Re-Evaluation (e-Services)", href: "/e-services", description: "Apply online for rechecking / re-evaluation" },
        ],
      },
    ],
  },
  {
    id: "regional-centres",
    label: "Regional Centres",
    labelHi: "क्षेत्रीय केंद्र",
    href: "/regional-centres",
    groups: [
      {
        groupTitle: "Regional & Study Network",
        groupTitleHi: "क्षेत्रीय एवं अध्ययन केंद्र",
        items: [
          { label: "All Regional Centres Directory", href: "/regional-centres", description: "Filter by North, South, East, West, Central & NE zones" },
          { label: "Study Centres (AI / AVI / SAIED)", href: "/study-centres", description: "Locate Accredited Institutions near you" },
          { label: "SDMIS Regional Locator", href: "https://sdmis.nios.ac.in/home/regional-center", external: true, description: "Official RC contact details on SDMIS" },
        ],
      },
    ],
  },
  {
    id: "notifications",
    label: "Notifications & Publications",
    labelHi: "अधिसूचनाएँ एवं प्रकाशन",
    href: "/notifications",
    groups: [
      {
        groupTitle: "Official Updates",
        groupTitleHi: "आधिकारिक सूचनाएँ",
        items: [
          {
            label: "Latest Notifications",
            href: "/notifications",
            description: "Academic, examination & equivalence notifications",
          },
          {
            label: "Circulars & Office Orders",
            href: "/circulars",
            description: "Official administrative circulars & orders",
          },
          {
            label: "Fake Websites Advisory",
            href: "/fake-website",
            description: "Public caution list of fake websites & channels",
          },
        ],
      },
      {
        groupTitle: "Tenders & Recruitment",
        groupTitleHi: "निविदाएँ एवं भर्तियाँ",
        items: [
          {
            label: "Recruitment & Vacancies",
            href: "/recruitment",
            description: "Regular, deputation & contractual engagements",
          },
          {
            label: "Tender Notices",
            href: "/tenders",
            description: "Active tenders, NIT & corrigenda",
          },
        ],
      },
      {
        groupTitle: "Publications & Journals",
        groupTitleHi: "प्रकाशन एवं जर्नल",
        items: [
          { label: "Document Library & Prospectuses", href: "/publications", description: "Prospectuses, syllabi, journals & manuals" },
          { label: "Academic & Vocational Prospectus", href: "/academics/prospectus", description: "2026–27 Academic, OBE & Vocational prospectuses" },
          { label: "NIOS Publications Archive", href: "/about/publication", description: "Open Learning magazine, NIOS Profile & COMOSA" },
          { label: "Indian Journal of Open Schooling (IJOS)", href: "https://ijos.nios.ac.in/", external: true, description: "Peer-reviewed open schooling research journal" },
        ],
      },
    ],
  },
  {
    id: "reports",
    label: "Reports",
    labelHi: "रिपोर्ट एवं डैशबोर्ड",
    href: "/reports",
    groups: [
      {
        groupTitle: "Registration & Centres Analytics",
        groupTitleHi: "पंजीकरण एवं केंद्र विश्लेषण",
        items: [
          {
            label: "Report Index",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/index.html",
            external: true,
          },
          {
            label: "NIOS Secondary SrSecondary Student Registration Analytics",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_Secondary_SrSecondary_Student_Registration_Analytics.html",
            external: true,
          },
          {
            label: "NIOS Study Centres (AIs) Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_AIStudyCentres_Dashboard.html",
            external: true,
          },
          {
            label: "NIOS OBE Learner's Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_OBE_Student_Analytics_Dashboard.html",
            external: true,
          },
          {
            label: "NIOS OBE Study Centres (AAs) Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_OBE_AA_Dashboard.html",
            external: true,
          },
        ],
      },
      {
        groupTitle: "Special Schemes & Vocational Dashboards",
        groupTitleHi: "विशेष योजना एवं व्यावसायिक डैशबोर्ड",
        items: [
          {
            label: "Agniveer Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_Agniveer_Army_Analytics_Dashboard_LPE.html",
            external: true,
          },
          {
            label: "NIOS ITI Learner's Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_ITI_Student_Analytics_Dashboard.html",
            external: true,
          },
          {
            label: "ASHA Admission Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/ASHA_Admission_Dashboard.html",
            external: true,
          },
          {
            label: "ASHA Result Dashboard",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/ASHA_Result_Analysis_Dashboard.html",
            external: true,
          },
          {
            label: "NIOS Vocational Student Registration Analytics",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/NIOS_Vocational_Student_Registration_Analytics.html",
            external: true,
          },
          {
            label: "NIOS RC-Year-AVI wise Students in Voc courses (2019-2026)",
            href: "https://www.nios.ac.in/media/documents/notification/Reports/new/RC-Year-AVI_wise_number-of-students_voc%20courses_2019-2026.html",
            external: true,
          },
        ],
      },
      {
        groupTitle: "RTI & Transparency",
        groupTitleHi: "सूचना का अधिकार एवं पारदर्शिता",
        items: [
          {
            label: "RTI Disclosures (Section 4(1)(b))",
            href: "/rti",
            description: "Mandatory proactive disclosures under RTI Act 2005",
          },
          {
            label: "Official RTI Compendium",
            href: "https://www.nios.ac.in/rti-disclosure.aspx",
            external: true,
            description: "Full RTI manuals, CPIO & Appellate Authority directory",
          },
        ],
      },
    ],
  },
  {
    id: "related-links",
    label: "Related Links",
    labelHi: "संबंधित लिंक",
    href: "/related-links",
    groups: [
      {
        groupTitle: "Ministry, National Boards & Open Learning",
        groupTitleHi: "मंत्रालय, राष्ट्रीय बोर्ड एवं मुक्त शिक्षा",
        items: [
          { label: "Ministry of Education (MOE)", href: "https://www.education.gov.in/", external: true },
          { label: "National Consortium for Open Schooling (NCOS)", href: "https://www.nios.ac.in/about-us/ncos.aspx", external: true },
          { label: "SWAYAM (Study Webs of Active–Learning for Young Aspiring Minds)", href: "https://swayam.gov.in/", external: true },
          { label: "Indira Gandhi National Open University (IGNOU)", href: "https://www.ignou.ac.in/", external: true },
          { label: "National Council of Educational Research and Training (NCERT)", href: "https://ncert.nic.in/", external: true },
          { label: "Central Board of Secondary Education (CBSE)", href: "https://www.cbse.gov.in/", external: true },
          { label: "Kendriya Vidyalaya Sangathan (KVS)", href: "https://kvsangathan.nic.in/", external: true },
          { label: "Navodaya Vidyalaya Samiti (NVS)", href: "https://navodaya.gov.in/", external: true },
        ],
      },
      {
        groupTitle: "Universities & International Partners",
        groupTitleHi: "विश्वविद्यालय एवं अंतर्राष्ट्रीय संस्थान",
        items: [
          { label: "Commonwealth of Learning (COL)", href: "https://www.col.org/", external: true },
          { label: "United Nations Educational, Scientific and Cultural Organization (UNESCO)", href: "https://www.unesco.org/", external: true },
          { label: "University of Delhi (DU)", href: "https://www.du.ac.in/", external: true },
          { label: "Jawaharlal Nehru University (JNU)", href: "https://www.jnu.ac.in/", external: true },
          { label: "Yashwantrao Chavan Maharashtra Open University (YCMOU)", href: "https://www.ycmou.ac.in/", external: true },
        ],
      },
    ],
  },
  {
    id: "media",
    label: "Media",
    labelHi: "मीडिया",
    href: "/media",
    groups: [
      {
        groupTitle: "NIOS Media Galleries",
        groupTitleHi: "एनआईओएस मीडिया गैलरी",
        items: [
          {
            label: "Media Hub Overview",
            href: "/media",
            description: "All Image, Video & Audio galleries in one place",
          },
          {
            label: "Image Gallery",
            href: "/gallery",
            description: "60 official NIOS event albums & 1,315 photographs",
          },
          {
            label: "Video Gallery",
            href: "/media/video-gallery",
            description: "104 official videos, conferences & academic telecasts",
          },
          {
            label: "Audio Gallery",
            href: "/media/audio-gallery",
            description: "Hindustani & Carnatic Music lessons & Radio Vahini",
          },
          {
            label: "Admission Procedure Videos",
            href: "/media/admission-videos",
            description: "Step-by-step video walkthroughs for learners",
          },
        ],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact Us",
    labelHi: "संपर्क करें",
    href: "/contact",
    groups: [
      {
        groupTitle: "Headquarters & Learner Support",
        groupTitleHi: "मुख्यालय एवं शिक्षार्थी सहायता",
        items: [
          {
            label: "Headquarter",
            href: "/contact/headquarter",
            description: "NIOS Headquarters, Sector-62, NOIDA & Officer Directory",
          },
          {
            label: "Learner Support Centre",
            href: "/contact/learner-support",
            description: "Toll-Free 1800 180 9393 & lsc@nios.ac.in",
          },
          {
            label: "Ask Your Teacher",
            href: "/contact/ask-your-teacher",
            description: "Subject-wise academic faculty contact emails",
          },
          {
            label: "Staff List",
            href: "/contact/staff-list",
            description: "Directory of 247 NIOS officers & Academic faculty",
          },
          {
            label: "List of NIOS Official Portals",
            href: "/contact/official-portals",
            description: "Directory of verified official NIOS websites",
          },
        ],
      },
      {
        groupTitle: "Regional & Study Centres",
        groupTitleHi: "क्षेत्रीय एवं अध्ययन केंद्र",
        items: [
          {
            label: "Regional Offices",
            href: "/contact/regional-offices",
            description: "Official Regional Centres directory across India",
          },
          {
            label: "Regional Centre Website",
            href: "/contact/regional-centres",
            description: "Dedicated portals for all NIOS Regional Centres",
          },
          {
            label: "Study Centres",
            href: "/contact/study-centres",
            description: "Locate Accredited Institutions (AI / AVI / OBE)",
          },
        ],
      },
    ],
  },

];
