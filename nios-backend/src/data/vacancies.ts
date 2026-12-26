export type VacancyCategory =
  | "Direct & Deputation"
  | "Results & Merit Lists"
  | "Skill Test & Shortlist"
  | "Contractual & Walk-in";

export interface VacancyItem {
  id: string;
  title: string;
  category: VacancyCategory;
  href: string;
  type: "Portal" | "PDF";
  isNew?: boolean;
}

export const RECRUITMENT_PORTAL_URL = "https://recruitment.nios.ac.in/";
export const VACANCY_ARCHIVE_URL = "https://www.nios.ac.in/vacancy/vacancy_archive.aspx";
export const OFFICIAL_VACANCY_URL = "https://www.nios.ac.in/vacancy.aspx";

export interface VacancyPostRow {
  sno: string;
  post: string;
  payLevel: string;
  posts: string;
  group: string;
  category: string;
}

export const DIRECT_GROUP_A_POSTS: VacancyPostRow[] = [
  {
    sno: "1.",
    post: "Joint Director (CBC)",
    payLevel: "Level-13 of 7th CPC (Rs. 1,23,100–2,15,900)",
    posts: "One (01)",
    group: "Group A",
    category: "UR",
  },
  {
    sno: "2.",
    post: "Joint Director (Media)",
    payLevel: "Level-13 of 7th CPC (Rs. 1,23,100–2,15,900)",
    posts: "One (01)",
    group: "Group A",
    category: "UR",
  },
];

export const DEPUTATION_34_POSTS: VacancyPostRow[] = [
  {
    sno: "1.",
    post: "Assistant Director (Academic)",
    payLevel: "Level-11 (₹67,700–2,08,700)",
    posts: "Three (03)",
    group: "Group A",
    category: "NA",
  },
  {
    sno: "2.",
    post: "Academic Officer (Hindi)",
    payLevel: "Level-10 (₹56,100–1,77,500)",
    posts: "One (01)",
    group: "Group A",
    category: "NA",
  },
  {
    sno: "3.",
    post: "Librarian",
    payLevel: "Level-10 (₹56,100–1,77,500)",
    posts: "One (01)",
    group: "Group A",
    category: "NA",
  },
  {
    sno: "4.",
    post: "Section Officer",
    payLevel: "Level-7 (₹44,900–1,42,400)",
    posts: "Fourteen (14)",
    group: "Group B",
    category: "NA",
  },
  {
    sno: "5.",
    post: "Assistant Audit Officer",
    payLevel: "Level-7 (₹44,900–1,42,400)",
    posts: "One (01)",
    group: "Group B",
    category: "NA",
  },
  {
    sno: "6.",
    post: "Assistant",
    payLevel: "Level-4 (₹25,500–81,100)",
    posts: "Fourteen (14)",
    group: "Group C",
    category: "NA",
  },
];

export const SKILL_TEST_ASSISTANT_INFO = {
  title: "Information regarding conduct of Skill Test for the post of Assistant",
  date: "06th October, 2026",
  reportingTime: "11.30 A.M.",
  venue:
    "iDZ 1 Mathura Road, A 27, Mohan Co-Op Industrial Estate, Near Sarita Vihar Metro Station, Near Metro Pillar No. 292-293, New Delhi.",
  mockTestUrl: "https://cdn4.digialm.com/OnlineAssessment/index.html?1258@@M727",
};

export const VACANCY_ITEMS: VacancyItem[] = [
  // Direct & Deputation Recruitment
  {
    id: "vac-dir-1",
    title:
      "National Institute of Open Schooling invites online applications from eligible candidates for 02 (Two) Group 'A' posts on direct recruitment basis.",
    category: "Direct & Deputation",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
    isNew: true,
  },
  {
    id: "vac-dir-2",
    title:
      "Online applications invited for the post of Account Officer — 01 Post at Level-11 (Rs. 67,700–2,08,700) on Deputation basis.",
    category: "Direct & Deputation",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
    isNew: true,
  },
  {
    id: "vac-dir-3",
    title:
      "Online applications invited for the post of Deputy Director (Accounts) — 01 Post at Level-12 (Rs. 78,800–2,09,200) on Deputation basis.",
    category: "Direct & Deputation",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-dir-4",
    title:
      "Online applications invited from eligible candidates for 34 (Thirty-Four) Group 'A', 'B' & 'C' posts on Deputation basis.",
    category: "Direct & Deputation",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-dir-5",
    title:
      "Online applications invited for the post of Director (Student Support Services) & Director (Evaluation) on direct recruitment basis.",
    category: "Direct & Deputation",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-dir-6",
    title:
      "Online Assessment / Examination Portal Link for NIOS Recruitment Candidates (DigiALM).",
    category: "Direct & Deputation",
    href: "https://cdn4.digialm.com/OnlineAssessment/index.html?1258@@M727",
    type: "Portal",
  },

  // Results & Merit Lists
  {
    id: "vac-res-1",
    title:
      "FINAL MERIT LIST OF ALL THE SELECTED AND NON-SELECTED CANDIDATES FOR THE POST OF SECTION OFFICER",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/SO_result.pdf",
    type: "PDF",
    isNew: true,
  },
  {
    id: "vac-res-2",
    title:
      "FINAL MERIT LIST OF ALL THE SELECTED AND NON-SELECTED CANDIDATES FOR THE POST OF PUBLIC RELATION OFFICER",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/PRO_result.pdf",
    type: "PDF",
    isNew: true,
  },
  {
    id: "vac-res-3",
    title: "FINAL RESULT FOR THE POST OF DIRECTOR (STUDENT SUPPORT SERVICES)",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Final_SSS.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-4",
    title: "FINAL RESULT FOR THE POST OF DIRECTOR (EVALUATION)",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Final_Eval.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-5",
    title:
      "REVISED FINAL MERIT LIST OF ALL THE SELECTED AND NON-SELECTED CANDIDATES FOR THE POST OF ASSISTANT",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Asst_FinalResult.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-6",
    title: "List of Selected and Non-Selected Candidates for the Post of Junior Assistant",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/RESULT_JUNIOR_ASSISTANT.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-7",
    title:
      "FINAL MERIT LIST OF THE CANDIDATES FOR THE POST OF EDP SUPERVISOR (SELECTED / RESERVED / NOT SELECTED)",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Final_List_EDPS_2026.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-8",
    title:
      "FINAL MERIT LIST OF SELECTED, RESERVED & NOT-SELECTED CANDIDATES FOR THE POST OF MULTI TASKING STAFF (MTS)",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/RESULT_MTS.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-9",
    title: "FINAL MERIT LIST FOR THE POST OF JUNIOR ENGINEER (ELECTRICAL)",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/RESULT_JE_ELCT.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-10",
    title: "Annexure-II — Multi Tasking Staff (MTS) Recruitment Result",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Annexure-II_MTS.pdf",
    type: "PDF",
  },
  {
    id: "vac-res-11",
    title: "Annexure-III — Multi Tasking Staff (MTS) Recruitment Result",
    category: "Results & Merit Lists",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Annexure-III_MTS.pdf",
    type: "PDF",
  },

  // Skill Test & Shortlisted Lists
  {
    id: "vac-sk-1",
    title:
      "Notice — List of finally shortlisted candidates for the post of Director (Student Support Services).",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Notice_SSS.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-2",
    title:
      "List of provisionally eligible & ineligible candidates for the post of Director (Student Support Services).",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/List_DirSSS.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-3",
    title:
      "List of provisionally eligible & ineligible candidates for the post of Director (Evaluation).",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/List_DirEval.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-4",
    title: "Notification for Cancellation of skill test for the Post of Assistant.",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Cancellation_Assistant.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-5",
    title: "Notification dt. 29/07/2026 regarding withdrawal of Notice for the post of Junior Assistant.",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Notification-JA.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-6",
    title: "SPEED TYPING TEST — INSTRUCTIONS & EVALUATION PROCEDURE",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/TypingTestInstructions.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-7",
    title: "NOTICE FOR SKILL TEST: FOR THE POST OF JUNIOR ASST., ASSISTANT & STENOGRAPHER",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Notice_ST-JA-Asst-STENO.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-8",
    title:
      "Notice dt. 09/03/2026 — Provisionally Shortlisted (Randomized) List of candidates for the post of JUNIOR ASSISTANT for Skill Test.",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/JA_SkillTest_2026.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-9",
    title:
      "Notice dt. 09/03/2026 — Provisionally Shortlisted (Randomized) List of candidates for the post of ASSISTANT for Skill Test.",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Asst_SkillTest_2026.pdf",
    type: "PDF",
  },
  {
    id: "vac-sk-10",
    title:
      "Notice dt. 09/03/2026 — Provisionally Shortlisted List of candidates for the post of STENOGRAPHER for Skill Test.",
    category: "Skill Test & Shortlist",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Steno_SkillTest_2026.pdf",
    type: "PDF",
  },

  // Contractual & Walk-in
  {
    id: "vac-con-1",
    title:
      "Corrigendum-2 for Walk-in-Interview for the post of Consultant (Linguistics) — Hindi, Urdu, Punjabi, Bengali, Gujarati, Tamil, Marathi, Malayalam, Telugu, Kannada, Odia, Assamese and Bhoti purely on Contract Basis.",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Corr_IOMB.pdf",
    type: "PDF",
    isNew: true,
  },
  {
    id: "vac-con-2",
    title:
      "Walk-in-Interview on 17th November, 2026 at 10:00 A.M. at NIOS Headquarters, Sector-62, NOIDA for Senior Consultant (IT/LMS)-01 & Consultant (IT/LMS)-02 under project 'Learn One more Bharatiya Bhasha' on contractual basis for six months.",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Con_IT_LMS.pdf",
    type: "PDF",
    isNew: true,
  },
  {
    id: "vac-con-3",
    title:
      "Corrigendum for Walk-in-Interview for the post of Consultant (Linguistics) — Hindi, Urdu, Punjabi, Bengali and Bhoti purely on Contract Basis.",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Corrigendum_Consultant.pdf",
    type: "PDF",
  },
  {
    id: "vac-con-4",
    title:
      "Walk-in-Interview on 13th November, 2026 at NIOS Headquarters, Sector-62, NOIDA for engaging candidates under the project 'Learn One more Bharatiya Bhasha' on contractual basis for six months.",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2026/Walk-IN-OCT2026.pdf",
    type: "PDF",
  },
  {
    id: "vac-con-5",
    title:
      "NIOS invites online applications for engaging Consultant (IT) — 01 post on contractual basis.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-6",
    title:
      "NIOS invites online applications for engaging 01 Medical Consultant (Doctor) on contractual basis at NIOS Headquarters NOIDA.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-7",
    title:
      "Online applications invited for engaging Consultant (Engineering & Technology), Consultant (Education & Training), Consultant (IT-ITeS), Consultant (Health & Wellness) and Consultant (NSQF & Regulatory Compliance) on contractual basis for six months.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-8",
    title:
      "Online applications invited for engaging 01 post of Consultant (Academic & Legal) purely on contractual basis for six months.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-9",
    title:
      "Indicative Vacancy Notification — Engaging 01 Project Director for ASHA Project on contractual basis at NIOS Headquarters NOIDA.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-10",
    title:
      "Indicative Vacancy Notification — Engaging 01 Senior Consultant (OBE), 01 Consultant (OBE) and 02 Senior Executive Officers (OBE) on contractual basis for six months.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-11",
    title:
      "Indicative Vacancy Notification — Engaging 01 Consultant (Teacher Training) on contractual basis for six months.",
    category: "Contractual & Walk-in",
    href: "https://recruitment.nios.ac.in/",
    type: "Portal",
  },
  {
    id: "vac-con-12",
    title: "Senior Executive Officer (Bharatiya Gyan Parampara) — Qualification & Details (English)",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2022/feb2022/Advt_Details_SEO_BGP_English_Re-advt.pdf",
    type: "PDF",
  },
  {
    id: "vac-con-13",
    title: "वरिष्ठ कार्यकारी अधिकारी (भारतीय ज्ञान परंपरा) — शैक्षिक योग्यता और अनुभव (Hindi)",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2022/feb2022/Advt_Details_SEO_BGP_Hindi_Re-advt.pdf",
    type: "PDF",
  },
  {
    id: "vac-con-14",
    title: "Senior Executive Officer (Vocational) — Qualification & Application Details (English)",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2022/feb2022/SEO_Voc_Advt_Details_Application.pdf",
    type: "PDF",
  },
  {
    id: "vac-con-15",
    title: "वरिष्ठ कार्यकारी अधिकारी (व्यावसायिक) — शैक्षिक योग्यता और अनुभव (Hindi)",
    category: "Contractual & Walk-in",
    href: "https://www.nios.ac.in/media/documents/vacancy/yr2022/feb2022/SEO_Walkininterivew_Hindi_Version.pdf",
    type: "PDF",
  },
];
