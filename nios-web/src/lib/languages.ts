export type Language =
  | "en"
  | "as"
  | "bn"
  | "brx"
  | "doi"
  | "gu"
  | "hi"
  | "kn"
  | "ks"
  | "kok"
  | "mai"
  | "ml"
  | "mni"
  | "mr"
  | "ne"
  | "or"
  | "pa"
  | "sa"
  | "sat"
  | "sd"
  | "ta"
  | "te"
  | "ur";

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  region?: string;
  dir?: "ltr" | "rtl";
}

/**
 * English (base portal language) + all 22 Scheduled Languages of India supported by Bhashini.
 */
export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", region: "Default" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", region: "North & Central India" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", region: "West Bengal & Tripura" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", region: "Andhra Pradesh & Telangana" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", region: "Maharashtra" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", region: "Tamil Nadu & Puducherry" },
  { code: "ur", name: "Urdu", nativeName: "اردو", region: "Pan-India", dir: "rtl" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", region: "Gujarat" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", region: "Karnataka" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", region: "Kerala & Lakshadweep" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", region: "Odisha" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", region: "Punjab" },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া", region: "Assam" },
  { code: "mai", name: "Maithili", nativeName: "मैथिली", region: "Bihar & Jharkhand" },
  { code: "sat", name: "Santali", nativeName: "ᱥᱟᱱᱛᱟᱲᱤ", region: "Jharkhand, Odisha & WB" },
  { code: "ks", name: "Kashmiri", nativeName: "कॉशुर / كٲشُر", region: "Jammu & Kashmir" },
  { code: "ne", name: "Nepali", nativeName: "नेपाली", region: "Sikkim & North Bengal" },
  { code: "kok", name: "Konkani", nativeName: "कोंकणी", region: "Goa & Coastal Karnataka" },
  { code: "sd", name: "Sindhi", nativeName: "سنڌي", region: "Pan-India", dir: "rtl" },
  { code: "doi", name: "Dogri", nativeName: "डोगरी", region: "Jammu & Himachal" },
  { code: "mni", name: "Manipuri", nativeName: "মৈতৈলোন্", region: "Manipur" },
  { code: "brx", name: "Bodo", nativeName: "बड़ो", region: "Assam (Bodoland)" },
  { code: "sa", name: "Sanskrit", nativeName: "संस्कृतम्", region: "Classical / Pan-India" },
];

export const SUPPORTED_LANGUAGE_CODES = new Set<string>(
  SUPPORTED_LANGUAGES.map((l) => l.code)
);

export function getLanguageOption(code: Language): LanguageOption {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0]
  );
}
