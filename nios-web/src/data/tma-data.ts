export interface TmaItem {
  code: string;
  subject: string;
  href: string;
}

export interface TmaRegionalItem {
  level: "Secondary" | "Senior Secondary";
  language: string;
  label: string;
  href: string;
  type: "ZIP" | "PDF";
}

export const TMA_SECONDARY_ALL_PDF =
  "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/AllSec25-26.pdf";
export const TMA_SECONDARY_PREPAGES_PDF =
  "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/Prepages.pdf";

export const TMA_SR_SECONDARY_ALL_PDF =
  "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/AllSrSec25-26.pdf";
export const TMA_SR_SECONDARY_PREPAGES_PDF =
  "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/Prepages.pdf";

export const TMA_NOTIFICATION_01_2022_PDF =
  "https://www.nios.ac.in/media/documents/notification/yr2022/admission_TMA_2022/TMA_online_7Jan2022.pdf";
export const TMA_ARCHIVE_URL =
  "https://www.nios.ac.in/student-information-section/tutor-mark-assignment-(archive).aspx";

export const TMA_SECONDARY_SUBJECTS: TmaItem[] = [
  { code: "201", subject: "Hindi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/201.pdf" },
  { code: "202", subject: "English", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/202.pdf" },
  { code: "203", subject: "Bengali", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/203.pdf" },
  { code: "204", subject: "Marathi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/204.pdf" },
  { code: "205", subject: "Telugu", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/205.pdf" },
  { code: "206", subject: "Urdu", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/206.pdf" },
  { code: "207", subject: "Gujarati", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/207.pdf" },
  { code: "208", subject: "Kannada", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/208.pdf" },
  { code: "209", subject: "Sanskrit", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/209.pdf" },
  { code: "210", subject: "Punjabi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/210.pdf" },
  { code: "211", subject: "Mathematics", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/211.pdf" },
  { code: "212", subject: "Science and Technology", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/212.pdf" },
  { code: "213", subject: "Social Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/213.pdf" },
  { code: "214", subject: "Economics", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/214.pdf" },
  { code: "215", subject: "Business Studies", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/215.pdf" },
  { code: "216", subject: "Home Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/216.pdf" },
  { code: "222", subject: "Psychology", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/222.pdf" },
  { code: "223", subject: "Indian Culture and Heritage", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/223.pdf" },
  { code: "224", subject: "Accountancy", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/224.pdf" },
  { code: "225", subject: "Painting", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/225.pdf" },
  { code: "228", subject: "Assamese", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/228.pdf" },
  { code: "229", subject: "Data Entry Operations", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/229.pdf" },
  { code: "230", subject: "Indian Sign Language", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/230.pdf" },
  { code: "231", subject: "Nepali", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/231.pdf" },
  { code: "232", subject: "Malayalam", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/232.pdf" },
  { code: "233", subject: "Odia", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/233.pdf" },
  { code: "234", subject: "Bhoti Language", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/234.pdf" },
  { code: "235", subject: "Arabic", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/235.pdf" },
  { code: "236", subject: "Persian", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/236.pdf" },
  { code: "237", subject: "Tamil", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/237.pdf" },
  { code: "238", subject: "Sindhi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/238.pdf" },
  { code: "241", subject: "Bodh Darshan", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/241.pdf" },
  { code: "242", subject: "Hindustani Music", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/242.pdf" },
  { code: "243", subject: "Carnatic Music", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/243.pdf" },
  { code: "244", subject: "Folk Arts", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/244.pdf" },
  { code: "245", subject: "Veda Adhyayan", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/245.pdf" },
  { code: "246", subject: "Sanskrit Vyakarana", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/246.pdf" },
  { code: "247", subject: "Bharatiya Darshan", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/247.pdf" },
  { code: "248", subject: "Sanskrit Sahitya", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/248.pdf" },
  { code: "249", subject: "Entrepreneurship", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/249.pdf" },
  { code: "258", subject: "Logistic and Supply Chain Management", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/258.pdf" },
  { code: "259", subject: "Warehouse Principles and Inventory Management", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/259.pdf" },
  { code: "273", subject: "Physical Education", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/273.pdf" },
  { code: "285", subject: "Natyakala", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/10th/285.pdf" },
];

export const TMA_SR_SECONDARY_SUBJECTS: TmaItem[] = [
  { code: "301", subject: "Hindi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/301.pdf" },
  { code: "302", subject: "English", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/302.pdf" },
  { code: "302 (Old)", subject: "English (Old Syllabus)", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/302_TMA_Old.pdf" },
  { code: "303", subject: "Bengali", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/303.pdf" },
  { code: "304", subject: "Tamil", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/304.pdf" },
  { code: "305", subject: "Odia", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/305.pdf" },
  { code: "306", subject: "Urdu", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/306.pdf" },
  { code: "307", subject: "Gujarati", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/307.pdf" },
  { code: "309", subject: "Sanskrit", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/309.pdf" },
  { code: "310", subject: "Punjabi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/310.pdf" },
  { code: "311", subject: "Mathematics", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/311.pdf" },
  { code: "312", subject: "Physics", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/312.pdf" },
  { code: "313", subject: "Chemistry", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/313.pdf" },
  { code: "314", subject: "Biology", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/314.pdf" },
  { code: "315", subject: "History", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/315.pdf" },
  { code: "316", subject: "Geography", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/316.pdf" },
  { code: "317", subject: "Political Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/317.pdf" },
  { code: "318", subject: "Economics", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/318.pdf" },
  { code: "319", subject: "Business Studies", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/319.pdf" },
  { code: "320", subject: "Accountancy", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/320.pdf" },
  { code: "321", subject: "Home Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/321.pdf" },
  { code: "328", subject: "Psychology", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/328.pdf" },
  { code: "330", subject: "Computer Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/330.pdf" },
  { code: "331", subject: "Sociology", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/331.pdf" },
  { code: "332", subject: "Painting", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/332.pdf" },
  { code: "333", subject: "Environmental Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/333.pdf" },
  { code: "335", subject: "Mass Communication", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/335.pdf" },
  { code: "336", subject: "Data Entry Operations", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/336.pdf" },
  { code: "337", subject: "Tourism", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/337.pdf" },
  { code: "338", subject: "Introduction to Law", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/338.pdf" },
  { code: "339", subject: "Library and Information Science", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/339.pdf" },
  { code: "340", subject: "Gender Studies", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/340.pdf" },
  { code: "341", subject: "Arabic", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/341.pdf" },
  { code: "342", subject: "Persian", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/342.pdf" },
  { code: "343", subject: "Malayalam", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/343.pdf" },
  { code: "344", subject: "Sindhi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/344.pdf" },
  { code: "345", subject: "Veda Adhyayan", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/345.pdf" },
  { code: "346", subject: "Sanskrit Vyakarana", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/346.pdf" },
  { code: "347", subject: "Bharatiya Darshan", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/347.pdf" },
  { code: "348", subject: "Sanskrit Sahitya", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/348.pdf" },
  { code: "349", subject: "Entrepreneurship", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/349.pdf" },
  { code: "373", subject: "Physical Education", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/373.pdf" },
  { code: "374", subject: "Military Studies", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/374.pdf" },
  { code: "375", subject: "Military History", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/375.pdf" },
  { code: "376", subject: "Early Childhood Care & Education (ECCE)", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/376.pdf" },
  { code: "377", subject: "Transportation & Warehouse Management", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/377.pdf" },
  { code: "378", subject: "Inventory Management", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/378.pdf" },
  { code: "379", subject: "Transportation", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/379.pdf" },
  { code: "380", subject: "Bhoti Language", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/380.pdf" },
  { code: "381", subject: "Bodh Darshan", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/381.pdf" },
  { code: "383", subject: "Krishi", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/383.pdf" },
  { code: "385", subject: "Natyakala", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/12th/385.pdf" },
];

export const TMA_REGIONAL_MEDIUMS: TmaRegionalItem[] = [
  { level: "Secondary", language: "Urdu Medium (ZIP)", label: "Assignment of all Secondary Subjects in Urdu medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Urdu.zip", type: "ZIP" },
  { level: "Secondary", language: "Urdu Medium (PDF)", label: "Assignment of all Secondary Subjects in Urdu medium (Single PDF)", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Urdu_10th_TMA.pdf", type: "PDF" },
  { level: "Secondary", language: "Odia Medium", label: "Assignment of all Secondary Subjects in Odia medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Odia.zip", type: "ZIP" },
  { level: "Secondary", language: "Punjabi Medium", label: "Assignment of all Secondary Subjects in Punjabi medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Punjabi.zip", type: "ZIP" },
  { level: "Secondary", language: "Malayalam Medium", label: "Assignment of all Secondary Subjects in Malayalam medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Malayalum.zip", type: "ZIP" },
  { level: "Secondary", language: "Tamil Medium", label: "Assignment of all Secondary Subjects in Tamil medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Tamil.zip", type: "ZIP" },
  { level: "Secondary", language: "Telugu Medium", label: "Assignment of all Secondary Subjects in Telugu medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Telugu.zip", type: "ZIP" },
  { level: "Secondary", language: "Kannada Medium", label: "Assignment of all Secondary Subjects in Kannada medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Kannada.zip", type: "ZIP" },
  { level: "Secondary", language: "Marathi Medium", label: "Assignment of all Secondary Subjects in Marathi medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Marathi.zip", type: "ZIP" },
  { level: "Secondary", language: "Gujarati Medium", label: "Assignment of all Secondary Subjects in Gujarati medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Guajarati.zip", type: "ZIP" },
  { level: "Secondary", language: "Assamese Medium", label: "Assignment of all Secondary Subjects in Assamese medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/Sec_Assamese.zip", type: "ZIP" },
  { level: "Senior Secondary", language: "Odia Medium", label: "Assignment of all Sr. Secondary Subjects in Odia medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/SrSec_Odia.zip", type: "ZIP" },
  { level: "Senior Secondary", language: "Gujarati Medium", label: "Assignment of all Sr. Secondary Subjects in Gujarati medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/SrSec_Gujarati.zip", type: "ZIP" },
  { level: "Senior Secondary", language: "Bengali Medium", label: "Assignment of all Sr. Secondary Subjects in Bengali medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/SrSec_Bengali.zip", type: "ZIP" },
  { level: "Senior Secondary", language: "Urdu Medium", label: "Assignment of all Sr. Secondary Subjects in Urdu medium", href: "https://www.nios.ac.in/media/documents/TMA-2026-27/Regional/SrSec_Urdu.zip", type: "ZIP" },
];
