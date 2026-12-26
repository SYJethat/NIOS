"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  FileText,
  GraduationCap,
  Search,
  Sparkles,
  Trophy,
} from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

type StoryCategory = "Academic" | "Vocational" | "Arts & Sports" | "Inspiration";

interface SuccessStory {
  id: string;
  name: string;
  enrollmentNo?: string;
  tag: string;
  category: StoryCategory;
  image?: string;
  paragraphs: string[];
  reportUrl?: string;
  reportLabel?: string;
}

const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "arjun-sharma",
    name: "Arjun Sharma",
    enrollmentNo: "M080848223558",
    tag: "Soka University, Japan",
    category: "Academic",
    image: "/images/stories/arjun-sharma.jpg",
    paragraphs: [
      "Arjun Sharma (M080848223558) is currently studying at DPS Bangalore South, in the NIOS stream. Post completing his Senior Secondary exams in April 2024, he plans to pursue Business Administration and has enrolled himself at Soka University, Japan for the Business Administration Program.",
    ],
    reportUrl: "https://www.nios.ac.in/media/documents/Arjun_Report.pdf",
    reportLabel: "Read Full Report (PDF)",
  },
  {
    id: "vinod-chaudhary",
    name: "Dr. (Hony.) Vinod Kumar Chaudhary",
    enrollmentNo: "Vocational - 990345208004",
    tag: "10 Guinness World Records",
    category: "Vocational",
    image: "/images/stories/vinod-chaudhary.jpg",
    paragraphs: [
      "A Computer Operator by profession, Dr. (Hony.) Vinod Kumar Chaudhary is a successful NIOS learner who completed the Ayurveda and Yoga course. He has achieved 10 Guinness World Records in different fields (like typing and sports). For his extraordinary achievement in the field of typing, he received an Honorary Doctorate Degree from World Record University, U.K.",
      "He also provides free education to underprivileged students about typing so that they can achieve something in life, and motivates them to remain physically and mentally fit through free physical training and yoga.",
    ],
  },
  {
    id: "prabhleen-singh",
    name: "Dr. Prabhleen Singh",
    tag: "Medical Doctor & Published Author",
    category: "Academic",
    image: "/images/stories/prabhleen-singh.jpg",
    paragraphs: [
      'A doctor by profession, Dr. Prabhleen Singh is a successful NIOS learner preparing for MD/MS entrance exams. Sharing his experiences at a seminar held by NIOS, he noted that he benefitted immensely from the system of open schooling. A student of Delhi Public School, R.K. Puram, Delhi, Prabhleen chose to enroll for the Senior Secondary course of NIOS to pursue education in a flexible manner. Dr. Singh is also a published author — his first work, "And The Mirror Kissed Back", was published in 2008 by Cinnamon Teal Press, Goa.',
    ],
  },
  {
    id: "charles-correya",
    name: "Charles Thomas Correya",
    enrollmentNo: "Sr. Secondary - 09001593329",
    tag: "Engineer, Birla Sunlife",
    category: "Vocational",
    image: "/images/stories/charles-correya.jpg",
    paragraphs: [
      "A drop-out at the Senior Secondary level owing to Mathematics, Charles Thomas Correya completed the Senior Secondary Course of NIOS in Humanities, enabling him to join MG University in Kerala for a BA course. Having simultaneously completed a certificate course in Electronics, Charles is now employed as an engineer with Birla Sunlife.",
      "Equipped with both Academic and Vocational skills, he wishes to pursue an MBA Programme and upgrade his technical qualification through online certification programmes, crediting the flexibility of NIOS courses for his career progression.",
    ],
  },
  {
    id: "jaspal-singh",
    name: "Jaspal Singh",
    enrollmentNo: "Secondary - 27020212195 | Sr. Secondary - 92279300066",
    tag: "Thames Valley University, London",
    category: "Vocational",
    image: "/images/stories/jaspal-singh.jpg",
    paragraphs: [
      "Forced to discontinue Class X in 1993 to support his family after his parents met with an accident, Jaspal Singh resumed his studies in 2003 by enrolling in the Secondary level course in NIOS. The flexibility of the NIOS system enabled him to pursue his studies alongside his vocation.",
      "He acquired skills in fashion designing while working as a freelancer in garment export houses. After completing his Senior Secondary course from NIOS, he secured admission to a three-year course in Fashion Management at the University of Thames Valley, London.",
    ],
  },
  {
    id: "alex-joseph",
    name: "Alex P. Joseph",
    enrollmentNo: "09000363015",
    tag: "Family Transformation through NIOS",
    category: "Inspiration",
    image: "/images/stories/alex-joseph.jpg",
    paragraphs: [
      "Due to severe economic hardship after discontinuing Class X in 1995 and caring for his ailing parents, younger brother, wife, and daughter while self-employed, Shri Alex completed the NIOS Secondary Course in 2006 and Sr. Secondary Course in 2008, and planned higher studies through IGNOU.",
      "He also inspired his wife Ms. Ann Shyla Fernandaz (completed Secondary in 2010, Enrolment No. 09000372008) and his younger brother Mathews P. J. (completed Sr. Secondary in 2008, Enrolment No. 09000363016, later joining Kerala University for B.Com) to complete their education through NIOS.",
    ],
  },
  {
    id: "ashok-rohilla",
    name: "Ashok Rohilla",
    enrollmentNo: "000033911/920938",
    tag: "Academic Department, NIOS",
    category: "Inspiration",
    image: "/images/stories/ashok-rohilla.jpg",
    paragraphs: [
      "A drop-out owing to personal situations with a strong desire to continue education, Shri Ashok Rohilla completed his Secondary and Senior Secondary Courses from the National Institute of Open Schooling (NIOS). Presently employed in the Academic Department of NIOS, he attributes his lifelong learning journey even in his forties to the opportunities provided by the open and distance education system.",
    ],
  },
  {
    id: "ms-sudha",
    name: "Ms. Sudha",
    enrollmentNo: "27029182593",
    tag: "Constable, Delhi Police",
    category: "Inspiration",
    image: "/images/stories/ms-sudha.jpg",
    paragraphs: [
      "Ms. Sudha was a homemaker until her husband passed away and she took up the role of a constable in the Delhi Police to support her two children. Motivated by her children to join NIOS, she passed the Secondary examination in April 2009. Posted at Rohini Court, Delhi, she feels confident and empowered by her qualification.",
    ],
  },
  {
    id: "ishant-gandhi",
    name: "Ishant Gandhi",
    enrollmentNo: "27012962269",
    tag: "Actor & Kathak Performer",
    category: "Arts & Sports",
    image: "/images/stories/ishant-gandhi.jpg",
    paragraphs: [
      'Ishant Gandhi passed the Secondary examination from NIOS in 2007 and appeared for the Senior Secondary examinations. Starting acting at age eight, he found regular schooling difficult alongside his shooting schedule. NIOS enabled him to complete his schooling while performing Kathak dance, devotional programmes, and playing a supporting role in the Zee TV serial "Karol Bagh 12/24".',
    ],
  },
  {
    id: "jithin-jose",
    name: "Jithin Jose",
    enrollmentNo: "09001533003",
    tag: "All India Rank 41 — CA Inter",
    category: "Inspiration",
    image: "/images/stories/jithin-jose.jpg",
    paragraphs: [
      "Forced to leave school in Class II due to haemophilia, Jithin Jose registered for the NIOS foundation course at age sixteen. Studying independently with NIOS self-explanatory books, he passed Secondary exams in 2003 with 72% and Senior Secondary in 2005 with 81%.",
      "He went on to clear the Chartered Accountancy (CA) Inter examinations with 41st rank at the All India level, crediting NIOS for transforming self-study into his greatest analytical strength.",
    ],
  },
  {
    id: "athira-krishna",
    name: "L. Athira Krishna",
    enrollmentNo: "A01431799",
    tag: "Guinness World Record Violinist",
    category: "Arts & Sports",
    image: "/images/stories/athira-krishna.jpg",
    paragraphs: [
      'An internationally acclaimed prodigy Carnatic Violin Soloist honoured as the "Princess of Indian Violin" and "The Musical Gem of India", L. Athira Krishna holds a Guinness World Record for a 32-hour non-stop Carnatic Violin Solo Concert.',
      "The flexible NIOS scheme enabled her to complete the NIOS Senior Secondary Course with Psychology in 2004 while touring internationally, before graduating and pursuing her MBA in Marketing from Madras University.",
    ],
  },
  {
    id: "manas-harith",
    name: "Manas Harith Swaroopa",
    tag: "97% in Economics (Class X)",
    category: "Academic",
    image: "/images/stories/manas-harith.jpg",
    paragraphs: [
      "Manas Harith Swaroopa, who has Asperger's Syndrome, secured an outstanding 97% in Economics in the NIOS Class X examination.",
    ],
    reportUrl: "https://www.nios.ac.in/media/documents/45001192003.pdf",
    reportLabel: "View Times of India Feature (2 MB PDF)",
  },
  {
    id: "prabhu-bedia",
    name: "Sir Prabhu Bedia",
    tag: "Agriculture — Ramakrishna Mission, Ranchi",
    category: "Vocational",
    paragraphs: [
      "Completed a Vocational Course in Water Management & Crop Production along with his Senior Secondary examination, applying water management techniques to potato cultivation and working with the Watershed Programme of Ramakrishna Mission.",
    ],
  },
  {
    id: "darshan-singh",
    name: "Shri Darshan Singh",
    tag: "Refrigeration & Air Conditioning (SGTBITC)",
    category: "Vocational",
    paragraphs: [
      "After completing the NIOS Refrigeration & Air Conditioning vocational course, Shri Darshan Singh is successfully running his own enterprise supporting his family's livelihood.",
    ],
  },
  {
    id: "ajay-kumar",
    name: "Shri Ajay Kumar",
    enrollmentNo: "AVI-990011",
    tag: "Electrician Trade — SGTBITC",
    category: "Vocational",
    paragraphs: [
      "After completing the NIOS Electrician vocational course at SGTBITC (AVI-990011), Shri Ajay Kumar is running a successful electrical contracting business.",
    ],
  },
  {
    id: "amanjyot-singh",
    name: "Amanjyot Singh",
    tag: "International Golf Championship & Best Child Award",
    category: "Arts & Sports",
    paragraphs: [
      "Completed his Class 10th through NIOS while competing in the International Golf Championship, thanks to the flexible time schedule of the On-Demand Examination (ODE) system.",
    ],
  },
  {
    id: "nitin-sharma",
    name: "Nitin Sharma",
    tag: "Fine Arts in Singapore (ODE)",
    category: "Arts & Sports",
    paragraphs: [
      "Completed his Class 10th through NIOS On-Demand Examination (ODE), enabling him to join his higher studies course in Fine Arts in Singapore.",
    ],
  },
  {
    id: "zubein-shekh",
    name: "Zubein Shekh",
    tag: "Home Science Improvement (ODE)",
    category: "Academic",
    paragraphs: [
      "Joined her specialised course in Home Science after improving her Class 10th result to meet the 60% eligibility requirement through the NIOS On-Demand Examination (ODE).",
    ],
  },
];

const CATEGORIES: Array<"All" | StoryCategory> = [
  "All",
  "Academic",
  "Vocational",
  "Arts & Sports",
  "Inspiration",
];

const CATEGORY_BADGE: Record<StoryCategory, string> = {
  Academic: "bg-blue-50 text-[#174F7A] border-blue-200",
  Vocational: "bg-emerald-50 text-emerald-800 border-emerald-200",
  "Arts & Sports": "bg-amber-50 text-amber-900 border-amber-200",
  Inspiration: "bg-purple-50 text-purple-800 border-purple-200",
};

export function SuccessStoriesClientView() {
  const [stories, setStories] = useState<SuccessStory[]>(SUCCESS_STORIES);
  const [category, setCategory] = useState<"All" | StoryCategory>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/success-stories")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.items) && data.items.length > 0) {
          setStories(
            data.items.map((row: Record<string, unknown>) => ({
              id: String(row.id),
              name: String(row.name),
              enrollmentNo: row.enrollment_no
                ? String(row.enrollment_no)
                : undefined,
              tag: String(row.tag),
              category: String(row.category) as StoryCategory,
              image: row.image_url ? String(row.image_url) : undefined,
              paragraphs: Array.isArray(row.paragraphs)
                ? row.paragraphs.map((p) => String(p))
                : [],
              reportUrl: row.report_url ? String(row.report_url) : undefined,
              reportLabel: row.report_label
                ? String(row.report_label)
                : undefined,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stories.filter((story) => {
      const okCat = category === "All" || story.category === category;
      const okQ =
        !q ||
        story.name.toLowerCase().includes(q) ||
        story.tag.toLowerCase().includes(q) ||
        (story.enrollmentNo?.toLowerCase().includes(q) ?? false) ||
        story.paragraphs.some((p) => p.toLowerCase().includes(q));
      return okCat && okQ;
    });
  }, [stories, category, query]);

  return (
    <InnerPageShell
      title="Success Stories"
      subtitle="Inspiring journeys of NIOS learners excelling in medicine, chartered accountancy, international universities, Guinness World Records, arts, sports, and entrepreneurship."
      breadcrumbs={[{ label: "Success Stories" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Summary Highlights */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#102B46] text-white">
          <div className="flex items-center justify-between">
            <Sparkles className="w-4 h-4 text-[#E89B32]" aria-hidden="true" />
            <span className="text-xl font-extrabold">{stories.length}</span>
          </div>
          <p className="text-xs font-bold mt-2">Featured Alumni</p>
        </div>
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <GraduationCap className="w-4 h-4 text-blue-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">Global</span>
          </div>
          <p className="text-xs font-bold mt-2">UK, Japan &amp; Singapore</p>
        </div>
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Trophy className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">11+</span>
          </div>
          <p className="text-xs font-bold mt-2">Guinness World Records</p>
        </div>
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-[#102B46]">
          <div className="flex items-center justify-between">
            <Award className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span className="text-xl font-extrabold">AIR 41</span>
          </div>
          <p className="text-xs font-bold mt-2">CA Inter &amp; Professionals</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 bg-[#F8FAFC] border border-[#E2E7ED] rounded-xl space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#697586] absolute left-3.5 top-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search alumni by name, enrollment number, or achievement..."
            aria-label="Search success stories"
            className="w-full h-10 pl-10 pr-4 text-xs sm:text-sm bg-white border border-[#E2E7ED] rounded-lg focus:border-[#174F7A] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter stories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#102B46] text-white border-[#102B46]"
                    : "bg-white text-[#252E38] border-[#E2E7ED] hover:border-[#174F7A]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-[#64748B]">
            Showing <strong className="text-[#102B46]">{filtered.length}</strong> stories
          </span>
        </div>
      </div>

      {/* Alumni Stories List */}
      <div className="grid grid-cols-1 gap-4">
        {filtered.map((story, idx) => (
          <motion.article
            key={story.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3) }}
            className="p-5 sm:p-6 bg-white border border-[#E2E7ED] border-l-4 border-l-[#174F7A] rounded-xl shadow-2xs hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-4 sm:gap-5"
          >
            {story.image && (
              <div className="relative h-24 w-20 sm:h-28 sm:w-24 rounded-xl overflow-hidden border border-[#E2E7ED] bg-[#F8FAFC] shrink-0 shadow-2xs">
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
            )}

            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#102B46]">
                    {story.name}
                  </h2>
                  {story.enrollmentNo && (
                    <p className="text-xs font-semibold text-[#64748B] mt-0.5">
                      Enrolment No.: <span className="text-[#102B46]">{story.enrollmentNo}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${CATEGORY_BADGE[story.category]}`}
                  >
                    {story.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#102B46]/5 text-[#102B46] text-[11px] font-bold">
                    {story.tag}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-[#252E38] leading-relaxed text-justify">
                {story.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {story.reportUrl && (
                <div className="pt-1">
                  <a
                    href={story.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F8FAFC] border border-[#E2E7ED] text-xs font-bold text-[#174F7A] hover:bg-[#102B46] hover:text-white transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{story.reportLabel ?? "Read Full Report"}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Additional Placement Reports */}
      <section className="p-5 sm:p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl space-y-3">
        <h2 className="text-sm sm:text-base font-extrabold text-[#102B46]">
          Additional Placement &amp; Alumni Reports
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="https://www.nios.ac.in/media/documents/bolangir.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3.5 bg-white border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] text-xs font-semibold text-[#102B46] transition-colors"
          >
            <span>
              Successful candidates who joined various organisations after completing CCA and DTP (13 KB PDF)
            </span>
            <ExternalLink className="w-4 h-4 text-[#174F7A] shrink-0" aria-hidden="true" />
          </a>
          <a
            href="https://www.nios.ac.in/media/documents/bluedart.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 p-3.5 bg-white border border-[#E2E7ED] rounded-lg hover:border-[#174F7A] text-xs font-semibold text-[#102B46] transition-colors"
          >
            <span>
              Successful candidate who joined Blue Dart Courier Company after completing Sr. Secondary
            </span>
            <ExternalLink className="w-4 h-4 text-[#174F7A] shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>
    </InnerPageShell>
  );
}
