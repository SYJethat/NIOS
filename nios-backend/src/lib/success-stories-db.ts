import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { query } from "@/lib/db";

export type StoryCategory = "Academic" | "Vocational" | "Arts & Sports" | "Inspiration";

export interface SuccessStoryRecord {
  id: string;
  name: string;
  enrollment_no: string | null;
  tag: string;
  category: StoryCategory;
  image_url: string | null;
  paragraphs: string[];
  report_url: string | null;
  report_label: string | null;
  sort_order: number;
  is_active: boolean;
}

export const INITIAL_SUCCESS_STORIES: Array<Omit<SuccessStoryRecord, "is_active" | "sort_order">> = [
  {
    id: "arjun-sharma",
    name: "Arjun Sharma",
    enrollment_no: "M080848223558",
    tag: "Soka University, Japan",
    category: "Academic",
    image_url: "/images/stories/arjun-sharma.jpg",
    paragraphs: [
      "Arjun Sharma (M080848223558) is currently studying at DPS Bangalore South, in the NIOS stream. Post completing his Senior Secondary exams in April 2024, he plans to pursue Business Administration and has enrolled himself at Soka University, Japan for the Business Administration Program.",
    ],
    report_url: "https://www.nios.ac.in/media/documents/Arjun_Report.pdf",
    report_label: "Read Full Report (PDF)",
  },
  {
    id: "vinod-chaudhary",
    name: "Dr. (Hony.) Vinod Kumar Chaudhary",
    enrollment_no: "Vocational - 990345208004",
    tag: "10 Guinness World Records",
    category: "Vocational",
    image_url: "/images/stories/vinod-chaudhary.jpg",
    paragraphs: [
      "A Computer Operator by profession, Dr. (Hony.) Vinod Kumar Chaudhary is a successful NIOS learner who completed the Ayurveda and Yoga course. He has achieved 10 Guinness World Records in different fields (like typing and sports). For his extraordinary achievement in the field of typing, he received an Honorary Doctorate Degree from World Record University, U.K.",
      "He also provides free education to underprivileged students about typing so that they can achieve something in life, and motivates them to remain physically and mentally fit through free physical training and yoga.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "prabhleen-singh",
    name: "Dr. Prabhleen Singh",
    enrollment_no: null,
    tag: "Medical Doctor & Published Author",
    category: "Academic",
    image_url: "/images/stories/prabhleen-singh.jpg",
    paragraphs: [
      'A doctor by profession, Dr. Prabhleen Singh is a successful NIOS learner preparing for MD/MS entrance exams. Sharing his experiences at a seminar held by NIOS, he noted that he benefitted immensely from the system of open schooling. A student of Delhi Public School, R.K. Puram, Delhi, Prabhleen chose to enroll for the Senior Secondary course of NIOS to pursue education in a flexible manner. Dr. Singh is also a published author — his first work, "And The Mirror Kissed Back", was published in 2008 by Cinnamon Teal Press, Goa.',
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "charles-correya",
    name: "Charles Thomas Correya",
    enrollment_no: "Sr. Secondary - 09001593329",
    tag: "Engineer, Birla Sunlife",
    category: "Vocational",
    image_url: "/images/stories/charles-correya.jpg",
    paragraphs: [
      "A drop-out at the Senior Secondary level owing to Mathematics, Charles Thomas Correya completed the Senior Secondary Course of NIOS in Humanities, enabling him to join MG University in Kerala for a BA course. Having simultaneously completed a certificate course in Electronics, Charles is now employed as an engineer with Birla Sunlife.",
      "Equipped with both Academic and Vocational skills, he wishes to pursue an MBA Programme and upgrade his technical qualification through online certification programmes, crediting the flexibility of NIOS courses for his career progression.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "jaspal-singh",
    name: "Jaspal Singh",
    enrollment_no: "Secondary - 27020212195 | Sr. Secondary - 92279300066",
    tag: "Thames Valley University, London",
    category: "Vocational",
    image_url: "/images/stories/jaspal-singh.jpg",
    paragraphs: [
      "Forced to discontinue Class X in 1993 to support his family after his parents met with an accident, Jaspal Singh resumed his studies in 2003 by enrolling in the Secondary level course in NIOS. The flexibility of the NIOS system enabled him to pursue his studies alongside his vocation.",
      "He acquired skills in fashion designing while working as a freelancer in garment export houses. After completing his Senior Secondary course from NIOS, he secured admission to a three-year course in Fashion Management at the University of Thames Valley, London.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "alex-joseph",
    name: "Alex P. Joseph",
    enrollment_no: "09000363015",
    tag: "Family Transformation through NIOS",
    category: "Inspiration",
    image_url: "/images/stories/alex-joseph.jpg",
    paragraphs: [
      "Due to severe economic hardship after discontinuing Class X in 1995 and caring for his ailing parents, younger brother, wife, and daughter while self-employed, Shri Alex completed the NIOS Secondary Course in 2006 and Sr. Secondary Course in 2008, and planned higher studies through IGNOU.",
      "He also inspired his wife Ms. Ann Shyla Fernandaz (completed Secondary in 2010, Enrolment No. 09000372008) and his younger brother Mathews P. J. (completed Sr. Secondary in 2008, Enrolment No. 09000363016, later joining Kerala University for B.Com) to complete their education through NIOS.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "ashok-rohilla",
    name: "Ashok Rohilla",
    enrollment_no: "000033911/920938",
    tag: "Academic Department, NIOS",
    category: "Inspiration",
    image_url: "/images/stories/ashok-rohilla.jpg",
    paragraphs: [
      "A drop-out owing to personal situations with a strong desire to continue education, Shri Ashok Rohilla completed his Secondary and Senior Secondary Courses from the National Institute of Open Schooling (NIOS). Presently employed in the Academic Department of NIOS, he attributes his lifelong learning journey even in his forties to the opportunities provided by the open and distance education system.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "ms-sudha",
    name: "Ms. Sudha",
    enrollment_no: "27029182593",
    tag: "Constable, Delhi Police",
    category: "Inspiration",
    image_url: "/images/stories/ms-sudha.jpg",
    paragraphs: [
      "Ms. Sudha was a homemaker until her husband passed away and she took up the role of a constable in the Delhi Police to support her two children. Motivated by her children to join NIOS, she passed the Secondary examination in April 2009. Posted at Rohini Court, Delhi, she feels confident and empowered by her qualification.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "ishant-gandhi",
    name: "Ishant Gandhi",
    enrollment_no: "27012962269",
    tag: "Actor & Kathak Performer",
    category: "Arts & Sports",
    image_url: "/images/stories/ishant-gandhi.jpg",
    paragraphs: [
      'Ishant Gandhi passed the Secondary examination from NIOS in 2007 and appeared for the Senior Secondary examinations. Starting acting at age eight, he found regular schooling difficult alongside his shooting schedule. NIOS enabled him to complete his schooling while performing Kathak dance, devotional programmes, and playing a supporting role in the Zee TV serial "Karol Bagh 12/24".',
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "jithin-jose",
    name: "Jithin Jose",
    enrollment_no: "09001533003",
    tag: "All India Rank 41 — CA Inter",
    category: "Inspiration",
    image_url: "/images/stories/jithin-jose.jpg",
    paragraphs: [
      "Forced to leave school in Class II due to haemophilia, Jithin Jose registered for the NIOS foundation course at age sixteen. Studying independently with NIOS self-explanatory books, he passed Secondary exams in 2003 with 72% and Senior Secondary in 2005 with 81%.",
      "He went on to clear the Chartered Accountancy (CA) Inter examinations with 41st rank at the All India level, crediting NIOS for transforming self-study into his greatest analytical strength.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "athira-krishna",
    name: "L. Athira Krishna",
    enrollment_no: "A01431799",
    tag: "Guinness World Record Violinist",
    category: "Arts & Sports",
    image_url: "/images/stories/athira-krishna.jpg",
    paragraphs: [
      'An internationally acclaimed prodigy Carnatic Violin Soloist honoured as the "Princess of Indian Violin" and "The Musical Gem of India", L. Athira Krishna holds a Guinness World Record for a 32-hour non-stop Carnatic Violin Solo Concert.',
      "The flexible NIOS scheme enabled her to complete the NIOS Senior Secondary Course with Psychology in 2004 while touring internationally, before graduating and pursuing her MBA in Marketing from Madras University.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "manas-harith",
    name: "Manas Harith Swaroopa",
    enrollment_no: null,
    tag: "97% in Economics (Class X)",
    category: "Academic",
    image_url: "/images/stories/manas-harith.jpg",
    paragraphs: [
      "Manas Harith Swaroopa, who has Asperger's Syndrome, secured an outstanding 97% in Economics in the NIOS Class X examination.",
    ],
    report_url: "https://www.nios.ac.in/media/documents/45001192003.pdf",
    report_label: "View Times of India Feature (2 MB PDF)",
  },
  {
    id: "prabhu-bedia",
    name: "Sir Prabhu Bedia",
    enrollment_no: null,
    tag: "Agriculture — Ramakrishna Mission, Ranchi",
    category: "Vocational",
    image_url: null,
    paragraphs: [
      "Completed a Vocational Course in Water Management & Crop Production along with his Senior Secondary examination, applying water management techniques to potato cultivation and working with the Watershed Programme of Ramakrishna Mission.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "darshan-singh",
    name: "Shri Darshan Singh",
    enrollment_no: null,
    tag: "Refrigeration & Air Conditioning (SGTBITC)",
    category: "Vocational",
    image_url: null,
    paragraphs: [
      "After completing the NIOS Refrigeration & Air Conditioning vocational course, Shri Darshan Singh is successfully running his own enterprise supporting his family's livelihood.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "ajay-kumar",
    name: "Shri Ajay Kumar",
    enrollment_no: "AVI-990011",
    tag: "Electrician Trade — SGTBITC",
    category: "Vocational",
    image_url: null,
    paragraphs: [
      "After completing the NIOS Electrician vocational course at SGTBITC (AVI-990011), Shri Ajay Kumar is running a successful electrical contracting business.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "amanjyot-singh",
    name: "Amanjyot Singh",
    enrollment_no: null,
    tag: "International Golf Championship & Best Child Award",
    category: "Arts & Sports",
    image_url: null,
    paragraphs: [
      "Completed his Class 10th through NIOS while competing in the International Golf Championship, thanks to the flexible time schedule of the On-Demand Examination (ODE) system.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "nitin-sharma",
    name: "Nitin Sharma",
    enrollment_no: null,
    tag: "Fine Arts in Singapore (ODE)",
    category: "Arts & Sports",
    image_url: null,
    paragraphs: [
      "Completed his Class 10th through NIOS On-Demand Examination (ODE), enabling him to join his higher studies course in Fine Arts in Singapore.",
    ],
    report_url: null,
    report_label: null,
  },
  {
    id: "zubein-shekh",
    name: "Zubein Shekh",
    enrollment_no: null,
    tag: "Home Science Improvement (ODE)",
    category: "Academic",
    image_url: null,
    paragraphs: [
      "Joined her specialised course in Home Science after improving her Class 10th result to meet the 60% eligibility requirement through the NIOS On-Demand Examination (ODE).",
    ],
    report_url: null,
    report_label: null,
  },
];

let initialized = false;

export async function ensureSuccessStoriesTable() {
  if (initialized) return;

  await query<ResultSetHeader>(`
    CREATE TABLE IF NOT EXISTS success_stories (
      id VARCHAR(64) PRIMARY KEY,
      learner_name VARCHAR(255) NOT NULL,
      enrolment_no VARCHAR(120) NULL,
      course VARCHAR(160) NOT NULL DEFAULT '',
      achievement VARCHAR(255) NOT NULL DEFAULT '',
      category ENUM('Academic', 'Vocational', 'Arts & Sports', 'Inspiration') NOT NULL DEFAULT 'Academic',
      story_text LONGTEXT NOT NULL,
      photo_url VARCHAR(512) NULL,
      report_pdf_url VARCHAR(512) NULL,
      report_label VARCHAR(255) NULL,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const cols = await query<RowDataPacket[]>(`SHOW COLUMNS FROM success_stories`);
  const existingCols = new Set(cols.map((c) => String(c.Field)));

  if (!existingCols.has("category")) {
    await query<ResultSetHeader>(
      `ALTER TABLE success_stories ADD COLUMN category ENUM('Academic', 'Vocational', 'Arts & Sports', 'Inspiration') NOT NULL DEFAULT 'Academic' AFTER achievement`
    );
  }
  if (!existingCols.has("report_label")) {
    await query<ResultSetHeader>(
      `ALTER TABLE success_stories ADD COLUMN report_label VARCHAR(255) NULL AFTER report_pdf_url`
    );
  }
  if (!existingCols.has("is_active")) {
    await query<ResultSetHeader>(
      `ALTER TABLE success_stories ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER sort_order`
    );
  }
  if (!existingCols.has("created_at")) {
    await query<ResultSetHeader>(
      `ALTER TABLE success_stories ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`
    );
  }
  if (!existingCols.has("updated_at")) {
    await query<ResultSetHeader>(
      `ALTER TABLE success_stories ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`
    );
  }

  const countRows = await query<RowDataPacket[]>(
    `SELECT COUNT(*) AS total FROM success_stories`
  );
  const total = Number(countRows[0]?.total ?? 0);

  if (total <= 3) {
    for (let i = 0; i < INITIAL_SUCCESS_STORIES.length; i++) {
      const s = INITIAL_SUCCESS_STORIES[i];
      await query<ResultSetHeader>(
        `INSERT INTO success_stories
         (id, learner_name, enrolment_no, course, achievement, category, story_text, photo_url, report_pdf_url, report_label, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE
           learner_name=VALUES(learner_name),
           enrolment_no=VALUES(enrolment_no),
           achievement=VALUES(achievement),
           category=VALUES(category),
           story_text=VALUES(story_text),
           photo_url=VALUES(photo_url),
           report_pdf_url=VALUES(report_pdf_url),
           report_label=VALUES(report_label)`,
        [
          s.id,
          s.name,
          s.enrollment_no,
          s.category,
          s.tag,
          s.category,
          JSON.stringify(s.paragraphs),
          s.image_url,
          s.report_url,
          s.report_label,
          i + 1,
        ]
      );
    }
  }

  initialized = true;
}

export function parseParagraphs(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    } catch {
      return raw
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);
    }
  }
  return [];
}
