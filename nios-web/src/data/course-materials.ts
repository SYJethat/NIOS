export type CourseMaterialCategory = "Secondary" | "Sr. Secondary" | "Vocational" | "Special & General";

export interface CourseMaterialTable {
  headers: string[];
  rows: string[][];
}

export interface CourseMaterialItem {
  slug: string;
  title: string;
  category: CourseMaterialCategory;
  sourceUrl: string;
  paragraphs: string[];
  lists: string[][];
  tables: CourseMaterialTable[];
}

export const COURSE_MATERIALS: CourseMaterialItem[] = [
  {
    "slug": "aarambhikaa",
    "title": "Aarambhikaa",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/aarambhikaa.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Final Book-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Introduction",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "course-material-for-divyang-students",
    "title": "Course Material for Divyang Students",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/course-material-for-divyang-students.aspx",
    "paragraphs": [
      "Book -1",
      "Book-2",
      "-",
      "Book-1",
      "Book-2",
      "Book-3",
      "Book-1",
      "Book-2",
      "-",
      "Book-1 (Eng)",
      "Book-2(Hindi)",
      "Book -1",
      "Book-2",
      "Book -1",
      "Book-2",
      "Book-1(eng)",
      "Book-1(Hindi)",
      "Book -1",
      "Book-1 (Eng)",
      "Book-2 (Hindi)",
      "Book -1",
      "Book-1 (eng)",
      "Book-1(Hindi)",
      "Book -1",
      "Book-2",
      "Book-3",
      "Book -1 (Eng)",
      "Book-2 (Eng)",
      "Practical -1",
      "Book-1 (Hindi)",
      "Book-1 (Hindi)",
      "Book -1",
      "Book-2",
      "Book-3",
      "Book -1",
      "Book-2",
      "Book -1",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Secondary",
            "Senior Secondary"
          ],
          [
            "Subject",
            "Daisy Format",
            "E-pub Format",
            "Subject",
            "Daisy Format",
            "E-pub Format"
          ],
          [
            "Hindi (201)",
            "Book -1 Book-2",
            "-",
            "Hindi (301)",
            "Book-1 Book-2 Book-3",
            "-"
          ],
          [
            "English (202)",
            "Book-1 Book-2",
            "-",
            "History (315)",
            "Book-1 (Eng) Book-2(Hindi)",
            "-"
          ],
          [
            "Psychology (222)",
            "Book -1 Book-2",
            "-",
            "Accountancy (320)",
            "-",
            "Book-1"
          ],
          [
            "Social science (213)",
            "Book -1 Book-2",
            "-",
            "Political Science (317)",
            "Book-1(eng) Book-1(Hindi)",
            "-"
          ],
          [
            "Painting (225)",
            "Book -1",
            "-",
            "Home Science (321)",
            "Book-1 (Eng) Book-2 (Hindi)",
            "-"
          ],
          [
            "Data Entry Operations (229)",
            "Book -1",
            "-",
            "Data Entry Operations (336)",
            "Book-1 (eng) Book-1(Hindi)",
            "-"
          ],
          [
            "Home Science (216)",
            "Book -1 Book-2 Book-3",
            "-",
            "Business Studies (319)",
            "-",
            "Book-1"
          ],
          [
            "Mathematics (211)",
            "Book -1 (Eng) Book-2 (Eng) Practical -1 Book-1 (Hindi) Book-1 (Hindi)",
            "-",
            "Chemistry (313)",
            "-",
            "Book-1"
          ],
          [
            "Science and Technology (212)",
            "Book -1 Book-2 Book-3",
            "-",
            "Economics (318)",
            "-",
            "Book-1"
          ],
          [
            "Economics (214)",
            "Book -1 Book-2",
            "-",
            "Environmental Science (333)",
            "-",
            "Book-1"
          ],
          [
            "Business Studies (215)",
            "Book -1",
            "-",
            "Mathematics (311)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Physics (312)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Geography (316)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Psychology (328)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Sociology (331)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Painting (332)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Mass Communication (335)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Biology (314)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Computer Science (330)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "Accountancy (320)",
            "-",
            "Book-1"
          ],
          [
            "-",
            "-",
            "-",
            "English (315)",
            "Book-1",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "course-material-for-divyang-students-isl-230",
    "title": "ISL_230",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/course-material-for-divyang-students/isl_230.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": []
  },
  {
    "slug": "indian-knowledge-tradition",
    "title": "Indian Knowledge Tradition",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/indian-knowledge-tradition.aspx",
    "paragraphs": [
      "Downloading and installation of Hindi fonts",
      "For A Level",
      "Video",
      "For B Level",
      "Video",
      "For C Level"
    ],
    "lists": [
      [
        "Veda Adhyayan (245)",
        "Sanskrit Vyakarana (246)",
        "Bharatiya Darshan (247)",
        "Sanskrit Sahitya (248)"
      ],
      [
        "Veda Adhyayan (345)",
        "Sanskrit Vyakarana (346)",
        "Bharatiya Darshan (347)",
        "Sanskrit Sahitya (348)"
      ],
      [
        "गौशाला पद (भाग 1)",
        "गौशाला (भाग 2)",
        "मनुष्य के मित्र",
        "पौधों की सिंचाई"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "S.No",
            "For A Level",
            "Video"
          ],
          [
            "1",
            "Veda (A145)",
            "-"
          ],
          [
            "2",
            "Vijnana (A146)",
            "-"
          ],
          [
            "3",
            "Yoga (A147)",
            "-"
          ],
          [
            "4",
            "Sanskrit (A148)",
            "-"
          ],
          [
            "5",
            "Vocational Skills (A149)",
            "गौशाला पद (भाग 1) गौशाला (भाग 2) मनुष्य के मित्र पौधों की सिंचाई"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "S.No",
            "For B Level",
            "Video"
          ],
          [
            "1",
            "Veda (B145)",
            "-"
          ],
          [
            "2",
            "Vijnana (B146)",
            "-"
          ],
          [
            "3",
            "Yoga (B147)",
            "-"
          ],
          [
            "4",
            "Sanskrit (B148)",
            "-"
          ],
          [
            "5",
            "Vocational Skills (B149",
            "-"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "S.No",
            "For C Level"
          ],
          [
            "1",
            "Veda (C145)"
          ],
          [
            "2",
            "Vijnana (C146)"
          ],
          [
            "3",
            "Yoga (C147)"
          ],
          [
            "4",
            "Sanskrit (C148)"
          ],
          [
            "5",
            "Vocational Skills (C149"
          ]
        ]
      }
    ]
  },
  {
    "slug": "jan-swasthya",
    "title": "Jan Swasthya",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/jan-swasthya.aspx",
    "paragraphs": [],
    "lists": [
      [
        "पुस्तक 1 - आधार भूत जीव विज्ञान( (4189 KB)",
        "पुस्तक 2 (3251 KB)",
        "पुस्तक 3( (2551 KB)",
        "प्रैक्टिकल मैनुअल( (1051 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "ndrf-certificate-course",
    "title": "NDRF Certificate Course",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/ndrf-certificate-course.aspx",
    "paragraphs": [
      "L-1.1",
      "L-1.2",
      "L-2.1",
      "L-2.2",
      "L-2.3",
      "L-2.4",
      "L-2.5",
      "L-2.6",
      "L-2.7",
      "L-2.8",
      "L-3.1",
      "L-3.2",
      "L-3.3",
      "L-3.4",
      "L-4.1",
      "L-4.2",
      "L-4.3",
      "L-4.4",
      "L-4.5",
      "L-4.6",
      "L-4.7",
      "-",
      "L-6.1",
      "L-6.2",
      "L-6.3",
      "L-7.1",
      "L-7.2",
      "L-7.3",
      "L-7.4",
      "L-7.5",
      "L-7.6",
      "L-7.7",
      "L-7.8",
      "L-9.1",
      "L-9.2",
      "L-9.3",
      "L-9.4",
      "L-10.1",
      "L-10.2",
      "L-10.3",
      "L-10.4",
      "L-10.5"
    ],
    "lists": [
      [
        "Complete Book on Communicative English (674)",
        "Pre-Pages"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Lesson-1 (Getting to Know NDRF)",
            "-",
            "-",
            "L-1.1 L-1.2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-2 (Hello. I'm Shree Kumar)",
            "-",
            "-",
            "L-2.1 L-2.2 L-2.3 L-2.4 L-2.5 L-2.6 L-2.7 L-2.8",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-3 (Emergencies)",
            "-",
            "-",
            "L-3.1 L-3.2 L-3.3 L-3.4",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-4 (Rage of the Rain)",
            "-",
            "-",
            "L-4.1 L-4.2 L-4.3 L-4.4 L-4.5 L-4.6 L-4.7",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-5 (Steadfast In The Face Of Tremors)",
            "-",
            "-",
            "L-5.1",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-6 (Cyclones- In The Eye Of The Storm)",
            "-",
            "-",
            "L-6.1 L-6.2 L-6.3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-7 (When Disaster Strikes: Medical Emergencies)",
            "-",
            "-",
            "L-7.1 L-7.2 L-7.3 L-7.4 L-7.5 L-7.6 L-7.7 L-7.8",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-8 (Together We Can)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-9 (Each Life Matters)",
            "-",
            "-",
            "L-9.1 L-9.2 L-9.3 L-9.4",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-10 (Are You Okay?)",
            "-",
            "-",
            "L-10.1 L-10.2 L-10.3 L-10.4 L-10.5",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses",
    "title": "Secondary Courses",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses.aspx",
    "paragraphs": [
      "CURRICULA 2020 of SECONDARY COURSE",
      "Syllabus Bifurcation, Sample Question Paper, Marking Scheme & QPD of Secondary Course",
      "YouTube Link (Sign Language)",
      "Group A: Secondary Course offers a choice of languages i.e English, Hindi, Urdu, Bengali, Telugu, Gujarati, Kannada, Punjabi, Nepali, Assamese, Marathi, Sanskrit, Malayalam, Odia, Arabic, Persian and Tamil.",
      "Group B: Mathematics, Science and Technology, Social Science, Economics, Business Studies, Home Science, Data Entry Operations, Psychology, Indian Culture and Heritage, Accountancy,Painting and Data Entry Operations.",
      "For Certification, a minimum of five subjects including atleast one language or atmost two languages are compulsary. This course is equivalent to the Xth Standard."
    ],
    "lists": [
      [
        "General Instructions for Worksheet",
        "CURRICULA 2020 OF SECONDARY COURSE (72.80 MB)",
        "भारतीय ज्ञान परंपरा (245-248)",
        "Regional Languages Course Material"
      ],
      [
        "Telugu Medium",
        "Odia Medium",
        "Gujarati Medium",
        "Tamil Medium",
        "Punjabi Medium",
        "Malayalam Medium",
        "Marathi Medium",
        "Assamese Medium",
        "Kannada Medium",
        "Urdu Medium"
      ],
      [
        "Tutor Marked Assignments (TMA)",
        "Question Paper of Previous Examination",
        "Syllabus, Sample Paper & Marking Scheme (Secondary)",
        "Admission detail for various courses"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "CURRICULA 2020 of SECONDARY COURSE Syllabus Bifurcation, Sample Question Paper, Marking Scheme & QPD of Secondary Course",
            "NIOS LIVE Video"
          ],
          [
            "S.NO",
            "Topic/PDF files",
            "Video Links",
            "YouTube Link (Sign Language)"
          ],
          [
            "1.",
            "Hindi (201)",
            "",
            ""
          ],
          [
            "2.",
            "English (202)",
            "",
            ""
          ],
          [
            "3.",
            "Social science (213)",
            "",
            ""
          ],
          [
            "4.",
            "Indian Culture and Heritage (223)",
            "",
            ""
          ],
          [
            "5.",
            "Painting (225)",
            "",
            ""
          ],
          [
            "6.",
            "Data Entry Operations (229)",
            "",
            ""
          ],
          [
            "7.",
            "Home Science (216)",
            "",
            ""
          ],
          [
            "8.",
            "Mathematics (211)",
            "",
            "-"
          ],
          [
            "9.",
            "Science and Technology (212)",
            "",
            "-"
          ],
          [
            "10.",
            "Economics (214)",
            "",
            "-"
          ],
          [
            "11.",
            "Business Studies (215)",
            "",
            "-"
          ],
          [
            "12.",
            "Psychology (222)",
            "",
            "-"
          ],
          [
            "13.",
            "Accountancy (224)",
            "",
            "-"
          ],
          [
            "14.",
            "Sanskrit (209)",
            "-",
            "-"
          ],
          [
            "15.",
            "Urdu (206)",
            "-",
            "-"
          ],
          [
            "16.",
            "Arabic (235)",
            "-",
            "-"
          ],
          [
            "17.",
            "Sindhi (238)",
            "-",
            "-"
          ],
          [
            "18.",
            "Hindustani Music (242)",
            "-",
            "-"
          ],
          [
            "19.",
            "Carnatic Music (243)",
            "-",
            "-"
          ],
          [
            "20.",
            "Persian (236)",
            "-",
            "-"
          ],
          [
            "21.",
            "Veda Adhyayan (245)",
            "-",
            "-"
          ],
          [
            "22.",
            "Sanskrit Vyakarana (246)",
            "-",
            "-"
          ],
          [
            "23.",
            "Bharatiya Darshan (247)",
            "-",
            "-"
          ],
          [
            "24.",
            "Sanskrit Sahitya (248)",
            "-",
            "-"
          ],
          [
            "25.",
            "ENTREPRENEURSHIP (249)",
            "-"
          ],
          [
            "26.",
            "Folk Art (244)"
          ],
          [
            "27.",
            "Indian Sign Langauge (230)"
          ],
          [
            "28.",
            "Natyakala (285)",
            "-",
            "-"
          ],
          [
            "29.",
            "Logistics & Supply Chain Management (258)",
            "-",
            "-"
          ],
          [
            "30.",
            "Warehouse Principles & Inventory Management (259)",
            "-"
          ],
          [
            "31.",
            "Bhoti Langauge (234)",
            "-",
            "-"
          ],
          [
            "32.",
            "Bodh Darshan (241)",
            "-",
            "-"
          ],
          [
            "33.",
            "Physical Education (273)",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-arabic-235-syllabus",
    "title": "Arabic (235) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/Arabic-(235)-Syllabus.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "LG-1",
            "WS 1"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "LG-2",
            "WS 2"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "LG-3",
            "WS 3"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "LG-4",
            "WS 4"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "LG-5",
            "WS 5"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "LG-6",
            "WS 6"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "LG-7",
            "WS 7"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "LG-8",
            "WS 8"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "LG-9",
            "WS 9"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "WS 10"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "LG-11",
            "WS 11"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "LG-12",
            "WS 12"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "Lesson 21",
            "-",
            "-",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "Lesson 22",
            "-",
            "-",
            "-",
            "LG-22",
            "WS-22"
          ],
          [
            "Lesson 23",
            "-",
            "-",
            "-",
            "LG-23",
            "WS-23"
          ],
          [
            "Lesson 24",
            "-",
            "-",
            "-",
            "LG-24",
            "WS-24"
          ],
          [
            "Lesson 25",
            "-",
            "-",
            "-",
            "LG-25",
            "WS-25"
          ],
          [
            "Lesson 26",
            "-",
            "-",
            "-",
            "LG-26",
            "WS-26"
          ],
          [
            "Lesson 27",
            "-",
            "-",
            "-",
            "LG-27",
            "WS-27"
          ],
          [
            "Lesson 28",
            "-",
            "-",
            "-",
            "LG-28",
            "WS-28"
          ],
          [
            "Lesson 29",
            "-",
            "-",
            "-",
            "LG-29",
            "WS-29"
          ],
          [
            "Lesson 30",
            "-",
            "-",
            "-",
            "WS-30"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "WS-30"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-bgp",
    "title": "BGP",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/BGP.aspx",
    "paragraphs": [],
    "lists": [
      [
        "Veda Adhyayan Book 1 (4774 KB)",
        "Veda Adhyayan Book 2 (4774 KB)"
      ],
      [
        "Sanskrit Vyakarana Book 1 (5133 KB)",
        "Sanskrit Vyakarana Book 2 (3774 KB)",
        "Sanskrit Vyakarana Book 3 (3774 KB)"
      ],
      [
        "Bharatiya Darshan Book 1 (3133 KB)",
        "Bharatiya Darshan Book 2 (3774 KB)"
      ],
      [
        "Sanskrit Sahitya Book 1 (3133 KB)",
        "Sanskrit Sahitya Book 2 (3774 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-mathematics-211-syllabus",
    "title": "Mathematics (211) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/Mathematics-(211)-Syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 2 Formats Please, follow the links below for details:",
      "First Page",
      "-",
      "-",
      "-",
      "-",
      "-",
      "1. पाठ 1. संख्या प्धतियाँ (991 KB)",
      "1. L-1 (part1)",
      "2. L-1 (part2)",
      "Lesson 1",
      "Lesson 1",
      "कार्यपत्रक -1",
      "WS-1",
      "Rational and Irrational Numbers",
      "EXPONENT AND RADICALS",
      "LAW OF EXPONENT",
      "SURDS",
      "OPERATION ON SURDS",
      "Algebraic Expressions",
      "Polynomials",
      "Linear Equations",
      "Linear Equation in Two Variables",
      "Pair of Linear Equations",
      "4. L-5 (part1)",
      "5. L-5 (part2",
      "Quadratic Equations I",
      "Quadratic Equations II",
      "7. पाठ 7. समांतर श्रेढ़ी (406 KB)",
      "Lesson 7",
      "कार्यपत्रक -7",
      "WS-7",
      "Lesson 9",
      "Lesson 9",
      "Lesson 10",
      "Lesson 10",
      "Congruence of Triangles",
      "Congruence of Triangles Part 2",
      "Quadrilaterals",
      "Parallelogram Properties 1",
      "Parallelogram Properties 2",
      "Mid Point Theorm",
      "Converse of Mid Point Theorm",
      "Circles",
      "Components of Circles",
      "Angles in a Circle",
      "Properties of Chords of Circle",
      "Properties of Angles in Circle",
      "Cyclic Quadrilateral",
      "Lesson 16",
      "Tangent and Secant",
      "Angles between Chord and Tangent",
      "Properties of Tangent",
      "Construction Division of a Line Segment",
      "Construction of Triangle Angle Side Angle",
      "Construction of Right Angle Triangle final",
      "Construction of Triangle Two Sides and Median",
      "Construction of Tangent of a Circle",
      "Lesson 18",
      "Co ordinate Geometry",
      "FINDING THE MIDPOINT OF SEGMENTS",
      "FINDING THE DISTANCE OF A SEGMENT",
      "-",
      "Lesson 19",
      "1. L-20",
      "2 .L-20(Part-2)",
      "Lesson 20",
      "Lesson 20",
      "Data and their representaion",
      "Bar Graphs and Histograms",
      "1. L-24 (part 1",
      "2. L-24 (part 2)",
      "Lesson 24",
      "Lesson 24"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (251 MB)",
        "Click to Download Book 2 (160 MB)",
        "Click to Download Practical Manual (30 MB)"
      ],
      [
        "डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश (138 KB)",
        "बुक 1 डाउनलोड करने के लिए क्लिक करें (176028 KB)",
        "बुक 2 डाउनलोड करने के लिए क्लिक करें (230353 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "डेज़ी प्रारूप में सामग्री"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (251 MB) Click to Download Book 2 (160 MB) Click to Download Practical Manual (30 MB)",
            "डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश (138 KB) बुक 1 डाउनलोड करने के लिए क्लिक करें (176028 KB) बुक 2 डाउनलोड करने के लिए क्लिक करें (230353 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "MODULE I: ALGEBRA",
            "MODULE I: ALGEBRA",
            "-",
            "-",
            "Tutor Mark Assignment",
            "Learner Guide (229 KB)",
            "Learner Guide in Hindi (229 KB)",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "---",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Chapter 1. Number Systems (2 MB)",
            "1. पाठ 1. संख्या प्धतियाँ (991 KB)",
            "-",
            "1. L-1 (part1) 2. L-1 (part2)",
            "-",
            "Lesson 1",
            "Lesson 1",
            "कार्यपत्रक -1",
            "WS-1"
          ],
          [
            "2. Chapter 2. Exponents and Radicals (2.5 MB)",
            "2. पाठ 2. घातांक तथा करणी (1.1 MB)",
            "Rational and Irrational Numbers EXPONENT AND RADICALS LAW OF EXPONENT",
            "3. L.2-",
            "-",
            "Lesson 2",
            "Lesson 2",
            "कार्यपत्रक -2",
            "WS-2"
          ],
          [
            "3. Chapter 3. Algebraic Expressions and Polynomials (2.5 MB)",
            "3. पाठ 3. बीजीय व्यंजक तथा बहुपद (654 KB)",
            "SURDS OPERATION ON SURDS Algebraic Expressions Polynomials",
            "-",
            "-",
            "Lesson 3",
            "Lesson 3",
            "कार्यपत्रक -3",
            "WS-3"
          ],
          [
            "4. Chapter 4. Special Products and Factorization (2.5 MB)",
            "4. पाठ 4. विशेष गुणनफल तथा गुणनखंडन (920 KB)",
            "-",
            "-",
            "-",
            "Lesson 4",
            "Lesson 4",
            "कार्यपत्रक -4",
            "WS-4"
          ],
          [
            "5. Chapter 5. Linear Equations (2.5 MB)",
            "5. पाठ 5. रैखिक समीकरण (717 KB)",
            "Linear Equations Linear Equation in Two Variables Pair of Linear Equations",
            "4. L-5 (part1) 5. L-5 (part2",
            "-",
            "Lesson 5",
            "Lesson 5",
            "कार्यपत्रक -5",
            "WS-5"
          ],
          [
            "6. Chapter 6. Quadratic Equations (2.5 MB)",
            "6. पाठ 6. द्विघात समीकरण (376 KB)",
            "Quadratic Equations I Quadratic Equations II",
            "L-6",
            "-",
            "Lesson 6",
            "Lesson 6",
            "कार्यपत्रक -6",
            "WS-6"
          ],
          [
            "7. Chapter 7. Arithmetic Progressions (2.5 MB)",
            "7. पाठ 7. समांतर श्रेढ़ी (406 KB)",
            "Arithmetic Progression",
            "6. L-7",
            "Mathematics (211)",
            "Lesson 7",
            "Lesson 7",
            "कार्यपत्रक -7",
            "WS-7"
          ],
          [
            "MODULE II: COMMERCIAL MATHEMATICS",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 8. Percentage and its Applications (2.5 MB)",
            "पाठ 8. प्रतिशतता और इसके अनुप्रयोग (969 KB)",
            "-",
            "L-8",
            "-",
            "Lesson 8",
            "Lesson 8",
            "कार्यपत्रक -8",
            "WS-8"
          ],
          [
            "Chapter 9. Instalment Buying (3 MB)",
            "पाठ 9. किश्तों किस्तों मे ख़रीदारी (523 KB)",
            "-",
            "-",
            "-",
            "Lesson 9",
            "Lesson 9",
            "कार्यपत्रक -9",
            "WS-9"
          ],
          [
            "MODULE III: GEOMETRY",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 10. Lines and Angles (17 MB)",
            "पाठ 10. रेखाएँ तथा कोण (2.1 MB)",
            "Angles and Triangles",
            "-",
            "-",
            "Lesson 10",
            "Lesson 10",
            "कार्यपत्रक -10",
            "WS-10"
          ],
          [
            "Chapter 11. Congruence of Triangles (17 MB)",
            "पाठ 11. त्रिभुजों की सर्वांगसमता (2.00 MB)",
            "Congruence of Triangles Congruence of Triangles Part 2",
            "L-11",
            "-",
            "Lesson 11",
            "Lesson 11",
            "कार्यपत्रक -11",
            "WS-11"
          ],
          [
            "Chapter 12. Concurrent Lines (17 MB)",
            "पाठ 12. संगामी रेखाएँ (429 KB)",
            "-",
            "-",
            "-",
            "Lesson 12",
            "Lesson 12",
            "कार्यपत्रक -12",
            "WS-12"
          ],
          [
            "Chapter 13. Quadrilaterals (17 MB)",
            "पाठ 13. चतुर्भुज (2.5 MB)",
            "Quadrilaterals Parallelogram Properties 1 Parallelogram Properties 2",
            "-",
            "-",
            "Lesson 13",
            "Lesson 13",
            "कार्यपत्रक -13",
            "WS-13"
          ],
          [
            "Chapter 14. Similarity of Triangles (17 MB)",
            "पाठ 14. त्रिभुजों की समरूपता (2.00 MB)",
            "-",
            "-",
            "-",
            "Lesson 14",
            "Lesson 14",
            "कार्यपत्रक -14",
            "WS-14"
          ],
          [
            "Chapter 15. Circles (17 MB)",
            "पाठ 15. वृत (1.6 MB)",
            "Mid Point Theorm Converse of Mid Point Theorm Circles Components of Circles",
            "-",
            "-",
            "Lesson 15",
            "Lesson 15",
            "कार्यपत्रक -15",
            "WS-15"
          ],
          [
            "Chapter 16. Angles in a Circle and Cyclic Quadrilateral (17 MB)",
            "पाठ 16. एक वृत मैं कोण तथा चक्रीय चतुर्भुज (1.6 MB)",
            "Angles in a Circle Properties of Chords of Circle Properties of Angles in Circle Cyclic Quadrilateral",
            "-",
            "-",
            "Lesson 16",
            "Lesson 16",
            "कार्यपत्रक -16",
            "WS-16"
          ],
          [
            "Chapter 17. Secants, Tangents and their Properties (17 MB)",
            "पाठ 17. छेदक, स्पर्श रेखा तथा उनकी विशेषताऐ (1.6 MB)",
            "Tangent and Secant Angles between Chord and Tangent Properties of Tangent",
            "-",
            "-",
            "Lesson 17",
            "Lesson 17",
            "कार्यपत्रक -17",
            "WS-17"
          ],
          [
            "Chapter 18. Constructions (17 MB)",
            "पाठ 18. रचना (883 KB)",
            "Construction Division of a Line Segment Construction of Triangle Angle Side Angle Construction of Right Angle Triangle final Construction of Triangle Two Sides and Median Construction of Tangent of a Circle",
            "-",
            "-",
            "Lesson 18",
            "Lesson 18",
            "कार्यपत्रक -18",
            "WS-18"
          ],
          [
            "Chapter 19. Co-ordinate Geometry (17 MB)",
            "पाठ 19. निर्देशांक ज्यामिति (1.3 MB)",
            "Co ordinate Geometry FINDING THE MIDPOINT OF SEGMENTS FINDING THE DISTANCE OF A SEGMENT",
            "L-19",
            "-",
            "Lesson 19",
            "Lesson 19",
            "कार्यपत्रक -19",
            "WS-19"
          ],
          [
            "MODULE IV: MENSURATION Chapter 20. Perimeters and Area of Plane Figures (17 MB)",
            "MODULE IV: MENSURATION पाठ 20. समतल आकृतियों के परिमाप और क्षेत्रफल (678 KB)",
            "-",
            "1. L-20 2 .L-20(Part-2)",
            "-",
            "Lesson 20",
            "Lesson 20",
            "कार्यपत्रक -20",
            "WS-20"
          ],
          [
            "Chapter 21. Surface Area and Volume of Solid Figures (17 MB)",
            "पाठ 21. ढोस आकृतियों के पृष्टिय क्षेत्रफल और आयतन (1.00 MB)",
            "-",
            "L-21",
            "-",
            "Lesson 21",
            "Lesson 21",
            "कार्यपत्रक -21",
            "WS-21"
          ],
          [
            "MODULE V: TRIGNOMETRY",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 22. Introduction to Trigonometry (17 MB)",
            "पाठ 22. त्रिकोणमिती का परिचय (1.00 MB)",
            "-",
            "-",
            "-",
            "Lesson 22",
            "Lesson 22",
            "कार्यपत्रक -22",
            "WS-22"
          ],
          [
            "Chapter 23. Trigonometric Ratios of Some Special Angles (17 MB)",
            "पाठ 23. कुछ विशष कोणों के त्रिकोणमितिय अनुपात (747 KB)",
            "Introduction to Trigonometry",
            "-",
            "-",
            "Lesson 23",
            "Lesson 23",
            "कार्यपत्रक -23",
            "WS-23"
          ],
          [
            "MODULE VI: STATISTICS",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 24. Data and Their Representation (17 MB)",
            "पाठ 24. आँकढे और उनका निरुपन (2.00 MB)",
            "Data and their representaion Bar Graphs and Histograms",
            "1. L-24 (part 1 2. L-24 (part 2)",
            "-",
            "Lesson 24",
            "Lesson 24",
            "कार्यपत्रक -24",
            "WS-24"
          ],
          [
            "Chapter 25. Measures of Central Tendency (17 MB)",
            "पाठ 25. केन्द्रीय प्रविरती के मापक (522 KB)",
            "-",
            "L-25",
            "-",
            "Lesson 25",
            "Lesson 25",
            "कार्यपत्रक -25",
            "WS-25"
          ],
          [
            "Chapter 26. Introduction to Probability (17 MB)",
            "पाठ 26. प्रायिकता से परिचय (482 KB)",
            "Introduction to Probability",
            "-",
            "-",
            "Lesson 26",
            "Lesson 26",
            "कार्यपत्रक -26",
            "WS 26"
          ],
          [
            "Lab Manual (1370 KB)",
            "प्रयोगशाला मैन्युअल (482 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-sanskrit-209-syllabus",
    "title": "Sanskrit (209) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/Sanskrit-(209)-Syllabus.aspx",
    "paragraphs": [
      "Please, follow the links below for details:"
    ],
    "lists": [
      [
        "ePub प्रारूप में किताबें (1687 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "- पीडीएफ में सामग्री - Book 1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "- प्रारम्भिक पृष्ठ (117 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- पाठ्यक्रम (32 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ 1. सुभाषितानि (172 KB)",
            "-",
            "-",
            "-",
            "LG-1",
            "WS 1"
          ],
          [
            "- पाठ 2. प्रेरणा (143 KB)",
            "-",
            "-",
            "-",
            "LG-2",
            "WS 2"
          ],
          [
            "- पाठ 3. त्याज्यं न धैर्यम् (136 KB)",
            "-",
            "-",
            "-",
            "LG-3",
            "WS 3"
          ],
          [
            "- पाठ 4. कस्मात् किं शिक्षेत? (127 KB)",
            "-",
            "-",
            "-",
            "LG-4",
            "-"
          ],
          [
            "- पाठ 5. प्राणस्य श्रेष्ठत्वम् (165 KB)",
            "-",
            "-",
            "-",
            "LG-5",
            "-"
          ],
          [
            "- पाठ 6. यद्भविष्यों विनश्यति (141 KB)",
            "-",
            "-",
            "-",
            "LG-6",
            "-"
          ],
          [
            "- पाठ 7. अयोध्यां प्रत्यागमनम् (163 KB)",
            "-",
            "-",
            "-",
            "LG-7",
            "-"
          ],
          [
            "- पाठ 8. विरहकातरं तपोवनम् (131 KB)",
            "-",
            "-",
            "-",
            "LG-8",
            "-"
          ],
          [
            "- पाठ 9. भारतीयविज्ञानम् (175 KB)",
            "-",
            "-",
            "-",
            "LG-9",
            "-"
          ],
          [
            "- पाठ 10. प्रहेलिका (151 KB)",
            "-",
            "-",
            "-",
            "LG-10",
            "WS-10"
          ],
          [
            "- पाठ 11. रचनाकौशलम् (125 KB)",
            "-",
            "-",
            "-",
            "LG-11",
            "WS-11"
          ],
          [
            "- अनुक्रमणिका - पुस्तक-1 (22 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- फीडबैक फॉर्म (19 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Book 2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- प्रारम्भिक पृष्ठ (116 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ्यक्रम (32 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- पाठ 12. यक्ष - युधिष्ठिर संवाद (114 KB)",
            "-",
            "-",
            "-",
            "LG-12",
            "WS-12"
          ],
          [
            "- पाठ 13. करुणापरा हि साधव: (118 KB)",
            "-",
            "-",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "- पाठ 14. शरीरमाध्यं खलु धर्मसाधनम् (81 KB)",
            "-",
            "-",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "- पाठ 15. ईश: क्व अस्ति (87 KB)",
            "-",
            "-",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "- पाठ 16. गीतामृतम् (84 KB)",
            "-",
            "-",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "- पाठ 17. स्वस्तिपन्थामनुचरेम (91 KB)",
            "-",
            "-",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "- पाठ 18. कर्तव्यनिष्ठा (79 KB)",
            "-",
            "-",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "- पाठ 19. पुत्रोSहं पृथिव्या: (119 KB)",
            "-",
            "-",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "- पाठ 20. सत्याग्रहाश्रम: (95 KB)",
            "-",
            "-",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "- पाठ 21. तेजसां हि न वय: समीक्ष्यते (88 KB)",
            "-",
            "-",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "- पाठ 22. पत्रलेखनम् (73 KB)",
            "-",
            "-",
            "-",
            "LG-22",
            "WS-22"
          ],
          [
            "- अनुक्रमणिका ii & iii (पुस्तक-2) (29 KB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-science-and-technology-212-syllabus",
    "title": "Science and Technology (212) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/Science-and-Technology-(212)-Syllabus.aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "Course Material is available in 2 Formats Please, follow the links below for details:",
      "1. Melting Point of Ice",
      "2. Boiling Point of Water",
      "1. L.2 (part1)",
      "2. L-2 (part2)",
      "1. Separation of Mixtures Using Different Techniques",
      "2. Distinguish Between Mixture and Compound",
      "3. Separation of Components of a Mixture",
      "4. Distinguishing Between Solutions",
      "1. Chemical-Reactions",
      "2. Exothermic and Endothermic Reactions",
      "1. L-5 (part1)",
      "2. L-5 (part2)",
      "1. Identification of the Acidic, Basic, Neutral Nature Of Salt",
      "2. Reaction between an acid and a base to show the process of neutralization",
      "1. L-9 (part1)",
      "2. L-9 (part-2)",
      "1. L-12 (Part1)",
      "2. L-12 (part12)",
      "1. L-13",
      "2. L-13 (part-2)",
      "1.L- 25(part1)",
      "2. L-25(Part2 )",
      "1. L-28(p-1)",
      "2. L-28(part-2)",
      "1. L-30",
      "2. L-30 (part-2)"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (244 MB)",
        "Click to Download Book 2 (190 MB)",
        "Click to Download Book 3 (49 MB)",
        "Tutor Mark Assignment (TMA)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "--"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (244 MB) Click to Download Book 2 (190 MB) Click to Download Book 3 (49 MB) Tutor Mark Assignment (TMA)",
            "--"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "Online",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Audio",
            "Practicals",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Curriculum (41.1 MB)",
            "विषय सामग्री पर एक विह्ंगम दृष्टि (71 KB)",
            "-",
            "-",
            "-",
            "Learner Guide in English Medium (11356 KB)",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Measurement in Science and Technology (41.1 MB)",
            "1. विज्ञान और प्रोंधोयोगिकी में मापन (525 KB)",
            "L-1",
            "",
            "-",
            "1. Melting Point of Ice 2. Boiling Point of Water",
            "- Lesson 1",
            "-",
            "कार्यपत्रक -1",
            "WS-01"
          ],
          [
            "2. Matter in Our Surroundings (41.1 MB)",
            "2. हमारे आसपास के द्रव्य (5.51 MB)",
            "L-2",
            "",
            "1. L.2 (part1) 2. L-2 (part2)",
            "1. Separation of Mixtures Using Different Techniques 2. Distinguish Between Mixture and Compound 3. Separation of Components of a Mixture 4. Distinguishing Between Solutions",
            "- Lesson 2",
            "-",
            "कार्यपत्रक -2",
            "WS-2"
          ],
          [
            "3. Atom and Molecules (41.1 MB)",
            "3. परमाणु और अणु (858 KB)",
            "L-3",
            "",
            "L-3",
            "1. The Law of Conservation of Mass in a Chemical Reaction",
            "- Lesson 3",
            "-",
            "कार्यपत्रक -3",
            "WS-3"
          ],
          [
            "4. Chemical Reaction and Equations (41.1 MB)",
            "4. रासायनिक अभिक्रियाऐ और समीकरण (2.01 MB)",
            "L-4",
            "",
            "-",
            "1. Chemical-Reactions 2. Exothermic and Endothermic Reactions",
            "- Lesson 4",
            "-",
            "कार्यपत्रक -4",
            "WS-4"
          ],
          [
            "5. Atomic Structure (41.1 MB)",
            "5. परमाणु संरचना (694 KB)",
            "L-5",
            "",
            "1. L-5 (part1) 2. L-5 (part2)",
            "1. Rutherford's Scattering Experiment",
            "- Lesson 5",
            "-",
            "कार्यपत्रक -5",
            "WS-5"
          ],
          [
            "6. Periodic Classification of Elements (41.1 MB)",
            "6. तत्वों का आवर्त वर्गीकरण (761 KB)",
            "L-6",
            "",
            "1. L-6",
            "1. Modern Periodic Table",
            "- Lesson 6",
            "-",
            "कार्यपत्रक -6",
            "WS-6"
          ],
          [
            "7. Chemical Bonding (41.1 MB)",
            "7. रासायनिक आबंधन (543 KB)",
            "L-7",
            "",
            "-",
            "-",
            "-Lesson 7",
            "-",
            "कार्यपत्रक -7",
            "WS-7"
          ],
          [
            "8. Acids, Bases and Salts (41.1 MB)",
            "8. अम्ल, क्षार और लवण (1.39 MB)",
            "L-8",
            "",
            "L-8",
            "1. Identification of the Acidic, Basic, Neutral Nature Of Salt 2. Reaction between an acid and a base to show the process of neutralization",
            "- Lesson 8",
            "-",
            "कार्यपत्रक -8",
            "WS-8"
          ],
          [
            "9. Motion and its Description (41.1 MB)",
            "9. गति और इसका वर्णन (3.53 MB)",
            "L-9",
            "",
            "1. L-9 (part1) 2. L-9 (part-2)",
            "-",
            "- Lesson 9",
            "-",
            "कार्यपत्रक -9",
            "WS-9"
          ],
          [
            "10. Force and Motion (41.1 MB)",
            "10. बल और गति (7.58 MB)",
            "L-10",
            "",
            "1. L-10",
            "-",
            "- Lesson 10",
            "-",
            "कार्यपत्रक -10",
            "WS-10"
          ],
          [
            "11. Gravitation (41.1 MB)",
            "11. गुरुत्त्वाकर्षण (3.71 MB)",
            "L-11",
            "",
            "1. L-11",
            "-",
            "- Lesson 11",
            "-",
            "कार्यपत्रक -11",
            "WS-11"
          ],
          [
            "12. Sources of Energy (41.1 MB)",
            "12. ऊर्जा के स्रोत (941 KB)",
            "L-12",
            "",
            "1. L-12 (Part1) 2. L-12 (part12)",
            "-",
            "-Lesson 12",
            "-",
            "कार्यपत्रक -12",
            "WS-12"
          ],
          [
            "13. Work and Energy (41.1 MB)",
            "13. कार्य एवं ऊर्जा (3.45 MB)",
            "L-13",
            "",
            "1. L-13 2. L-13 (part-2)",
            "-",
            "-Lesson 13",
            "-",
            "कार्यपत्रक -13",
            "WS-13"
          ],
          [
            "14. Thermal Energy (41.1 MB)",
            "14. तापीय ऊर्जा (1.78 MB)",
            "L-14",
            "",
            "L-14",
            "-",
            "Lesson 14",
            "-",
            "कार्यपत्रक -14",
            "WS-14"
          ],
          [
            "15. Light Energy (41.1 MB)",
            "15. प्रकाश ऊर्जा (1.68 MB)",
            "-",
            "",
            "1. L-15",
            "-",
            "-Lesson 15",
            "-",
            "कार्यपत्रक -15",
            "WS-15"
          ],
          [
            "16. Electrical Energy (41.1 MB)",
            "16. विधुत ऊर्जा (2.20 MB)",
            "-",
            "",
            "1. L-16",
            "-",
            "- Lesson 16",
            "-",
            "कार्यपत्रक -16",
            "WS-16"
          ],
          [
            "17. Magnetic Effect of Electric Current (41.1 MB)",
            "17. विद्यूत धारा का चुम्बकीय प्रभाव (2.88 MB)",
            "-",
            "",
            "1. L-17",
            "-",
            "-Lesson 17",
            "-",
            "कार्यपत्रक -17",
            "WS-17"
          ],
          [
            "18. Sound and Communication (41.1 MB)",
            "18. ध्वनि और संचार (1.49 MB)",
            "-",
            "",
            "1. L-18",
            "-",
            "-Lesson 18",
            "-",
            "कार्यपत्रक -18",
            "WS-18"
          ],
          [
            "18. Sound and Communication (41.1 MB)",
            "18. ध्वनि और संचार (1.49 MB)",
            "-",
            "",
            "- L-18",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "19. Classification of Living Organisms (37.3 MB)",
            "19. जीवों का वर्गीकरण (6.04 MB)",
            "-",
            "-",
            "L-19",
            "-",
            "- Lesson 19",
            "-",
            "-",
            "WS-19"
          ],
          [
            "20. History of Life on Earth (37.3 MB)",
            "20. पृथ्वी पर जीवन के विकास का इतिहास (1.18 MB)",
            "-",
            "",
            "-",
            "-",
            "- Lesson 20",
            "-",
            "-",
            "WS-20"
          ],
          [
            "21. Building Blocks of Life - Cell and Tissues (37.3 MB)",
            "21. जीवन की मूलभूत इकाइया (कोशिका तथा ऊतक) (2.64 MB)",
            "-",
            "",
            "1. L-21",
            "-",
            "- Lesson 21",
            "-",
            "-",
            "WS-21"
          ],
          [
            "22. Life Processes - 1 : Nutrition, Transportation, Respiration and Excretion (37.3 MB)",
            "22. जैविक प्रक्रिया -I: पोषण, अभिगमन, श्वसन, उत्सर्जन (10 MB)",
            "-",
            "",
            "L-22 (part-1)",
            "-",
            "-Lesson 22",
            "-",
            "-",
            "WS-22"
          ],
          [
            "23. Life Processes - 2 : Control and Coordination (37.3 MB)",
            "23. जैविक प्रक्रिया - II : समन्वय तथा नियंत्रण (3.15 MB)",
            "-",
            "-",
            "L-23",
            "-",
            "- Lesson 23",
            "-",
            "-",
            "WS-23"
          ],
          [
            "24. Life Processes - 3 : Reproduction (37.3 MB)",
            "24. जैव प्रक्रिया - III : जनन (4.42 MB)",
            "-",
            "",
            "L-24",
            "-",
            "- Lesson 24",
            "-",
            "-",
            "WS-24"
          ],
          [
            "25. Heredity (37.3 MB)",
            "25. अनुवांशिकी (1.48 MB)",
            "-",
            "-",
            "1.L- 25(part1) 2. L-25(Part2 )",
            "-",
            "-Lesson 25",
            "-",
            "-",
            "-"
          ],
          [
            "26. Air and Water (37.3 MB)",
            "26. वायु तथा जल (832 KB)",
            "-",
            "-",
            "-",
            "-",
            "-Lesson 26",
            "-",
            "कार्यपत्रक -26",
            "WS-26"
          ],
          [
            "27. Metals and Non-metals (37.3 MB)",
            "27. धातु तथा अधातु (1.72 MB)",
            "-",
            "L-27",
            "-",
            "1. Show that metallic oxides are basic in nature",
            "- Lesson 27",
            "-",
            "कार्यपत्रक -27",
            "WS-27"
          ],
          [
            "28. Carbon and Its Compounds (37.3 MB)",
            "28. कार्बन तथा इसके यौगिक (721 KB)",
            "-",
            "1. L-28(p-1) 2. L-28(part-2)",
            "-",
            "-",
            "-Lesson 28",
            "-",
            "कार्यपत्रक -28",
            "WS-28"
          ],
          [
            "29. Natural Environment (37.3 MB)",
            "29. प्राकृतिक पर्यावरण (5.37 MB)",
            "-",
            "",
            "L-29",
            "-",
            "-Lesson 29",
            "-",
            "-",
            "-"
          ],
          [
            "30. Human Impact on Environment (37.3 MB)",
            "30. पर्यावरण पर मनुष्य का प्रभाव (4.75 MB)",
            "-",
            "",
            "1. L-30 2. L-30 (part-2)",
            "-",
            "-Lesson 30",
            "-",
            "-",
            "-"
          ],
          [
            "31. Food Production (37.3 MB)",
            "31. खाद्य उत्पादन (876 KB)",
            "-",
            "-",
            "L-31",
            "-",
            "-Lesson 31",
            "-",
            "-",
            "-"
          ],
          [
            "32. Health and Hygiene (37.3 MB)",
            "32. स्वास्थ्य और स्वास्थ्य विज्ञान (2.84 MB)",
            "-",
            "",
            "1. L-32",
            "-",
            "-Lesson 32",
            "-",
            "-",
            "-"
          ],
          [
            "Lab Manual (10.4 MB)",
            "प्रयोगशाला पुस्तिका (9.62 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-social-science-213-syllabus",
    "title": "Social Science (213) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/Social-Science-(213)-Syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links below for details:",
      "Tutor Mark Assignment",
      "Material in DAISY Format",
      "Material in ePUB format - English Medium",
      "Material in ePUB format - Hindi Medium",
      "Book-1",
      "Book-2",
      "L-00(1)",
      "L-00(2 )",
      "L-00(3)",
      "L-01(1)",
      "L-01(2)",
      "L-01(3)",
      "L-01(4)",
      "- L 2 Medieval India, Part 2 Video",
      "L 2 part 1, Europe In Medieval Times",
      "L-02(1)",
      "L-02(2)",
      "L-02(3)",
      "L 3 MODERN WORLD - I , Part 1 Video",
      "L 3 ,MODERN WORLD - I , part 2 Video",
      "L-03(1)",
      "L-03(2)",
      "L-03(3)",
      "L-03(4)",
      "L-03(5)",
      "L-03(6)",
      "L-03(7)",
      "L-03(8)",
      "- SST L 4 part 1 industrial revalution Video",
      "SST L 4, World War 1 Video",
      "SST L 4, World War II Video",
      "L-04(1)",
      "L-04(2)",
      "L-04(3)",
      "L-04(4)",
      "L-04(5)",
      "L-04(1)",
      "L-04(2)",
      "- L-05(1)",
      "L-05(2)",
      "L-05(3)",
      "L-05(4)",
      "L-05(5)",
      "L-05(6)",
      "L-06(0)",
      "L-06(1)",
      "L-06(2)",
      "L-6 (1)",
      "L-6 (2)",
      "L-07(1)",
      "L-07(2)",
      "L-07(3)",
      "L-07(4)",
      "L-07(5)",
      "L-07(6)",
      "L-07(0)",
      "L-08(1)",
      "L-08(2)",
      "L-08(3)",
      "L-08(4)",
      "L-08(5)",
      "L-08(6)",
      "L-08(7)",
      "L-09(1)",
      "L-09(2)",
      "L-09(3)",
      "L-09(4)",
      "L-09(5)",
      "L-09(6)",
      "L-09(7)",
      "L-09(8)",
      "L-09(0)",
      "L-9 1.L-09(1)",
      "2.L-09(2)",
      "3.L-09(3)",
      "L-10(1)",
      "L-10(2)",
      "L-10(3)",
      "L-11(1)",
      "L-11(2)",
      "L-11 (1)",
      "L-11 (2)",
      "L-14(1)",
      "L-14(2)",
      "L-14 (1)",
      "L-14 (2)",
      "L-15(1)",
      "L-15(2)",
      "L-15(3)",
      "L-18(1)",
      "L-18(2)",
      "L-21(1)",
      "L-21(2)",
      "L-22(1)",
      "L-22(2)",
      "L-23(1)",
      "L-23(2)",
      "L-23(3)",
      "L-23(0)",
      "L-23 (1)",
      "L-23 (2)",
      "L-24(1)",
      "L-24(2)",
      "L-24(0)",
      "L-25(1)",
      "L-25(2)",
      "L-25(3)",
      "L-25(0)",
      "L-26(0)",
      "L-26(1)",
      "L-27(1)",
      "L-27(2)",
      "L-27(0)"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (221492 KB)",
        "Click to Download Book 2 (182702 KB)"
      ],
      [
        "Book in ePUB Part 1 (19509 KB)",
        "Book in ePUB Part 2 (10662 KB)"
      ],
      [
        "Book in ePUB Part 1 (13549 KB)",
        "Book in ePUB Part 2 (5049 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "Material in ePUB format - English Medium",
            "Material in ePUB format - Hindi Medium"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (221492 KB) Click to Download Book 2 (182702 KB)",
            "Book in ePUB Part 1 (19509 KB) Book in ePUB Part 2 (10662 KB)",
            "Book in ePUB Part 1 (13549 KB) Book in ePUB Part 2 (5049 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Sign Language Video",
            "Audio",
            "Urdu",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1 Book-2",
            "पुस्तक-1 पुस्तक-2",
            "-",
            "-",
            "---",
            "-",
            "Learner Guide",
            "Learner Guide in Hindi",
            "General Instructions for Worksheet"
          ],
          [
            "INTRODUCTION TO SOCIAL SCIENCE (147 KB)",
            "पाठ",
            "- L 0 PART 01 INTRODUCTION TO SOCIAL SCIENCE",
            "L-00(1) L-00(2 ) L-00(3)",
            "-",
            "L-00",
            "L-00",
            "L-00",
            "-",
            "WS-00"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "ANCIENT WORLD (157 KB)",
            "पाठ 1",
            "- Lesson 1, Ancient World Part 1",
            "L-01(1) L-01(2) L-01(3) L-01(4)",
            "-",
            "L-1",
            "L- 1",
            "L- 1",
            "कार्यपत्रक -1",
            "WS-1"
          ],
          [
            "MEDIEVAL WORLD",
            "पाठ 2",
            "- L 2 Medieval India, Part 2 Video L 2 part 1, Europe In Medieval Times",
            "L-02(1) L-02(2) L-02(3)",
            "-",
            "L-2",
            "L- 2",
            "L-2",
            "कार्यपत्रक -2",
            "WS-2"
          ],
          [
            "MODERN WORLD - I (258 KB)",
            "पाठ 3",
            "L 3 MODERN WORLD - I , Part 1 Video L 3 ,MODERN WORLD - I , part 2 Video",
            "L-03(1) L-03(2) L-03(3) L-03(4) L-03(5) L-03(6) L-03(7) L-03(8)",
            "-",
            "L-3",
            "L-3",
            "L- 3",
            "कार्यपत्रक -3",
            "WS-3"
          ],
          [
            "MODERN WORLD - Ii (389 KB)",
            "पाठ 4",
            "- SST L 4 part 1 industrial revalution Video SST L 4, World War 1 Video SST L 4, World War II Video",
            "L-04(1) L-04(2) L-04(3) L-04(4) L-04(5)",
            "L-04(1) L-04(2)",
            "L-4",
            "L- 4",
            "L- 4",
            "कार्यपत्रक -4",
            "WS-4"
          ],
          [
            "IMPACT OF BRITISH RULE ON INDIA: ECONOMIC, SOCIAL AND CULTURAL (1757-1857) (389 KB)",
            "पाठ 5",
            "-",
            "- L-05(1) L-05(2) L-05(3) L-05(4) L-05(5) L-05(6)",
            "--",
            "L-5",
            "L- 5",
            "L- 5",
            "कार्यपत्रक -5",
            "WS-5"
          ],
          [
            "RELIGIOUS AND SOCIAL AWKENING IN COLONIAL INDIA (398 KB)",
            "पाठ 6",
            "-",
            "L-06(0) L-06(1) L-06(2)",
            "L-6 (1) L-6 (2)",
            "L-6",
            "L-6",
            "L- 6",
            "कार्यपत्रक -6",
            "WS-6"
          ],
          [
            "POPULAR RESISTANCE TO THE BRITISH RULE (298 KB)",
            "पाठ 7",
            "- SST L 7 POPULAR RESISTANCE TO BRITISH RULE Video",
            "L-07(1) L-07(2) L-07(3) L-07(4) L-07(5) L-07(6) L-07(0)",
            "-",
            "L-7",
            "L- 7",
            "- L- 7",
            "-",
            "WS-7"
          ],
          [
            "INDIAN NATIONAL MOVEMENT (254 KB)",
            "पाठ 8",
            "- SST L 8 part 2 Video",
            "L-08(1) L-08(2) L-08(3) L-08(4) L-08(5) L-08(6) L-08(7)",
            "-",
            "L-8",
            "L-8",
            "- L- 8",
            "कार्यपत्रक -8",
            "WS-8"
          ],
          [
            "PHYSIOGRAPHY OF INDIA (354 KB)",
            "पाठ 9",
            "-",
            "L-09(1) L-09(2) L-09(3) L-09(4) L-09(5) L-09(6) L-09(7) L-09(8) L-09(0)",
            "L-9 1.L-09(1) 2.L-09(2) 3.L-09(3)",
            "L-9",
            "L- 9",
            "- L- 9",
            "कार्यपत्रक -9",
            "WS-9"
          ],
          [
            "CLIMATE (218 KB)",
            "पाठ 10",
            "- SST L 10 Climate Final Geography Video",
            "L-10(1) L-10(2) L-10(3)",
            "L-10",
            "L-10",
            "L- 10",
            "-L- 10",
            "-",
            "WS-10"
          ],
          [
            "BIO-DIVERSITY (2151 KB)",
            "पाठ 11",
            "-",
            "L-11(1) L-11(2)",
            "L-11 (1) L-11 (2)",
            "L-11",
            "L- 11",
            "-L- 11",
            "-",
            "WS-11"
          ],
          [
            "AGRICULTURE IN INDIA(424 KB)",
            "पाठ 12",
            "- Lesson 12 Agriculture in India",
            "L-12(1)",
            "L-12",
            "L-12",
            "L- 12",
            "- L- 12",
            "-",
            "WS-12"
          ],
          [
            "TRANSPORT AND COMMUNICATION(594 KB)",
            "पाठ 13",
            "- SST L 13 TRANSPORT AND COMMUNICATION Video",
            "L-13(1)",
            "-",
            "L-13",
            "- L- 13",
            "- L- 13",
            "-",
            "WS-13"
          ],
          [
            "POPULATION: OUR GREATEST RESOURCE(600 KB)",
            "पाठ 14",
            "- SST L 14,Population Video",
            "L-14(1) L-14(2)",
            "L-14 (1) L-14 (2)",
            "L-14",
            "L- 14",
            "- L- 14",
            "-",
            "WS-14"
          ],
          [
            "CONSTITUTIONAL VALUES AND POLITICAL SYSTEM IN INDIA(284 KB)",
            "पाठ 15",
            "- SST L 15,CONSTITUTION VALUES & POLITICAL SYSTEM IN INDIA Video",
            "L-15(1) L-15(2) L-15(3)",
            "-",
            "L-15",
            "- L- 15",
            "L- 15",
            "कार्यपत्रक -15",
            "WS 15"
          ],
          [
            "FUNDAMENTAL RIGHTS AND FUNDAMENTAL DUTIES(477 KB)",
            "पाठ 16",
            "- SST L 16 FUNDAMENTAL RIGHT & FUNDAMENTAL DUTIES Pol Sc Video",
            "L-16(1)",
            "-",
            "L-16",
            "-L- 16",
            "L- 16",
            "कार्यपत्रक -16",
            "WS-16"
          ],
          [
            "INDIA - A WELFARE STATE(347 KB)",
            "पाठ 17",
            "- SST L 17, INDIA A WELFARE STATE Video",
            "L-17(1)",
            "L-17",
            "L-17",
            "-L- 17",
            "L- 17",
            "कार्यपत्रक -17",
            "WS-17"
          ],
          [
            "LOCAL GOVERNMENTS AND FIELD ADMINISTRATION(625 KB)",
            "पाठ 18",
            "- SST Local Goverment and Field Administration Video",
            "L-18(1) L-18(2)",
            "-",
            "L-18",
            "-L- 18",
            "L- 18",
            "कार्यपत्रक -18",
            "WS-18"
          ],
          [
            "GOVERNANCE AT THE STATE LEVEL(468 KB)",
            "पाठ 19",
            "- Lesson-19 GOVERNANCE AT THE STATE LEVEL",
            "L-19(1)",
            "L-19",
            "L-19",
            "- L- 19",
            "L- 19",
            "कार्यपत्रक -19",
            "WS-19"
          ],
          [
            "GOVERNANCE AT THE UNION LEVEL(944 KB)",
            "पाठ 20",
            "-",
            "L-20(1)",
            "-",
            "L-20",
            "-L- 20",
            "L- 20",
            "कार्यपत्रक -20",
            "WS-20"
          ],
          [
            "POLITICAL PARTIES AND PRESSURE GROUPS(1562 KB)",
            "पाठ 21",
            "- SST L 21,POLITICAL PARTIES & PRESSURE GROUPS Video",
            "L-21(1) L-21(2)",
            "-",
            "L-21",
            "- L- 21",
            "L- 21",
            "कार्यपत्रक -21",
            "WS-21"
          ],
          [
            "PEOPLE'S PARTICIPATION IN THE DEMOCRATIC PROCESS(499 KB)",
            "पाठ 22",
            "-",
            "L-22(1) L-22(2)",
            "-",
            "L-22",
            "- L- 22",
            "L- 22",
            "कार्यपत्रक -22",
            "WS-22"
          ],
          [
            "CHALLENGES TO INDIAN DEMOCRACY(5580 KB)",
            "पाठ 23",
            "- SST L 23",
            "L-23(1) L-23(2) L-23(3) L-23(0)",
            "L-23 (1) L-23 (2)",
            "L-23",
            "- L-23",
            "L- 23",
            "कार्यपत्रक -23",
            "WS-23"
          ],
          [
            "NATIONAL INTEGRATION AND SECULARISM(525 KB)",
            "पाठ 24",
            "- SST L 24,National Integration and Secularism Video",
            "L-24(1) L-24(2) L-24(0)",
            "-",
            "L-24",
            "- L- 24",
            "L- 24",
            "कार्यपत्रक -24",
            "WS-24"
          ],
          [
            "SOCIO-ECONOMIC DEVELOPMENT AND EMPOWERMENT OF DISADVANTAGED GROUPS(825 KB)",
            "पाठ 25",
            "--",
            "L-25(1) L-25(2) L-25(3) L-25(0)",
            "-",
            "L-25",
            "- L- 25",
            "L- 25",
            "कार्यपत्रक -25",
            "WS- 25"
          ],
          [
            "ENVIRONMENTAL DEGRADATION AND DISASTER MANAGEMENT(426 KB)",
            "पाठ 26",
            "-",
            "L-26(0) L-26(1)",
            "L-26",
            "L-26",
            "L- 26",
            "L- 26",
            "कार्यपत्रक -26",
            "WS-26"
          ],
          [
            "PEACE AND SECURITY(526 KB)",
            "पाठ 27",
            "- SST L 27,PEACE & SECURITY Video",
            "L-27(1) L-27(2) L-27(0)",
            "-",
            "L-27",
            "- L-27",
            "L- 27",
            "कार्यपत्रक -27",
            "WS-27"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "- QP",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-accountancy-224",
    "title": "Accountancy 224",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/accountancy-224.aspx",
    "paragraphs": [
      "L-7 (1)",
      "L-7(2 )",
      "L-11 (1)",
      "L-11(2)"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Introduction",
            "Accounts Hindi Complete Book",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1 Introduction To Accounting",
            "Lesson 1",
            "L-1",
            "",
            "L-1",
            "-",
            "-",
            "-",
            "WS -1",
            "WS -1"
          ],
          [
            "Lesson 2 Accounting Concepts And Conventions",
            "Lesson 2",
            "L-2",
            "",
            "--",
            "-",
            "-",
            "-",
            "WS -2",
            "WS -2"
          ],
          [
            "L 03 accounting terms",
            "Lesson 3",
            "L-3",
            "",
            "L-3",
            "-",
            "-",
            "-",
            "WS -3",
            "WS -3"
          ],
          [
            "Lesson 4 Accounting Equations",
            "Lesson 4",
            "L-4",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-4",
            "WS-4"
          ],
          [
            "Accounting for business transaction",
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Part 3 Accounting for Business Transaction",
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5 Double Entry System",
            "Lesson 5",
            "L-5",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-5",
            "WS-5"
          ],
          [
            "Lesson 6 Journal",
            "Lesson 6",
            "L-6",
            "",
            "L-6",
            "-",
            "-",
            "-",
            "WS-6",
            "WS-6"
          ],
          [
            "Cash Book Part 2 Sr Secoundry",
            "Lesson 7",
            "L-7",
            "",
            "L-7 (1) L-7(2 )",
            "-",
            "-",
            "-",
            "WS-7",
            "WS-7"
          ],
          [
            "BANK RECONCILIATION STATEMENT Video",
            "Lesson 8",
            "L-8",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-8",
            "WS-8"
          ],
          [
            "Lesson 09 Purchases & Sales book",
            "Lesson 9",
            "L-9",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-9",
            "WS-9"
          ],
          [
            "Lesson 10 Ledger",
            "Lesson 10",
            "L-10",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-10",
            "WS-10"
          ],
          [
            "Lesson 11 Trial Balance and Accounting Errors",
            "Lesson 11",
            "L-11",
            "",
            "L-11 (1) L-11(2)",
            "-",
            "-",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "Lesson 12 Depreciation",
            "Lesson 12",
            "L-12",
            "",
            "L-12",
            "-",
            "-",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "L 13 PROVISIONS AND RESERVE",
            "Lesson 13",
            "L-13",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "Lesson 14 Financial Statements (without adjustments)",
            "Lesson 14",
            "L-14",
            "",
            "L.14",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15 Financial Statements With Adjestments",
            "Lesson 15",
            "L-15",
            "",
            "L-15",
            "-",
            "-",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16 COMPUTERS IN ACCOUNTING",
            "Lesson 16",
            "L-16",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "Lesson 17 Introduction to Tally",
            "Lesson 17",
            "L-17",
            "",
            "L-17",
            "-",
            "-",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-assamese-medium",
    "title": "Assamese medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/assamese-medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "211 Maths",
        "Book 1 Book 2 Book 3 (Practical)"
      ],
      [
        "Book 1",
        "Book 2",
        "Book 3 (Practical)"
      ],
      [
        "216 Home Science",
        "215 Business Studies",
        "222 Psychology",
        "229_DEO"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-bharatiya-darshan-247",
    "title": "Bharatiya Darshan (247)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/bharatiya-darshan-(247).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Bharatiya Darshan Book 1 (3133 KB)",
            "Book-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Introduction",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "L-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "L-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "L-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "L-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "L-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "L-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Bharatiya Darshan Book 2 (3774 KB)",
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 2 Introduction",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "L-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "L-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "L-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "L-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "L-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "L-25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-bhoti-language-234",
    "title": "Bhoti Language (234)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/bhoti-language-(234).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "CURRICULUM",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learing Outcome",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-bodh-darshan-241",
    "title": "Bodh Darshan (241)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/bodh-darshan-(241).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "CURRICULUM",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Gramodyog Rojgar Yojana",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learing Outcome",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-business-studies-215-syllabus",
    "title": "Business Studies (215) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/business-studies-(215)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links below for details:",
      "Material in ePUB format",
      "Learner Guide",
      "Material in DAISY Format",
      "WS -1",
      "L 2.",
      "कार्यपत्रक -4",
      "WS-4"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (322214 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in ePUB format",
            "Learner Guide",
            "Material in DAISY Format"
          ],
          [
            "English",
            "Hindi",
            "-",
            "-"
          ],
          [
            "Book in ePUB (12064 KB)",
            "Book in ePUB (3540 KB)",
            "Learner Guide in Urdu Medium (1728 KB)",
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (322214 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "English"
          ],
          [
            "Curriculum (270 KB)",
            "विषयवस्तु (51 KB)",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 1",
            "पाठ्यक्रम 1 : व्यवसाय - परिचय",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1. Nature and Scope of Business (69 KB)",
            "पाठ 1 व्यवसाय की प्रकृति तथा क्षेत्र (1.00 MB)",
            "L-1",
            "L 1.",
            "L-1",
            "-",
            "-",
            "कार्यपत्रक -1",
            "WS -1"
          ],
          [
            "Lesson 2. Industry and Commerce (42 KB)",
            "पाठ 2 उद्योग तथा वाणिज्य (1.00 MB)",
            "L-2",
            "L 2.",
            "-",
            "-",
            "-",
            "कार्यपत्रक -2",
            "WS -2"
          ],
          [
            "Module 2",
            "पाठ्यक्रम 2 : व्यवसायिक संगढ्नों के प्रकार",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3. Sole Proprietorship, Partnership & Hindu Undivided Family (31 KB)",
            "पाठ 3 एकल स्वामित्व, साझेदारी तथा हिन्दू अविभाजित परिवार",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -3",
            "WS -3"
          ],
          [
            "Lesson 4. Cooperative Societies and Joint Stock Companies. (40 KB)",
            "पाठ 4 सहकारी समितियाँ तथा संयुक्त पूंजी कंपनियाँ",
            "L-4",
            "L 4..",
            "-",
            "-",
            "-",
            "कार्यपत्रक -4",
            "WS-4"
          ],
          [
            "Module 3",
            "पाठ्यक्रम 3 : सेवा क्ष्रेत्र (सर्विस सैक्टर)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5. Transport Services (45 KB)",
            "पाठ 5 परिवहन सेवाएँ (938 KB)",
            "L-5",
            "L 5.",
            "L-5",
            "-",
            "-",
            "कार्यपत्रक -5",
            "WS-5"
          ],
          [
            "Lesson 6. Warehousing (25 KB)",
            "पाठ 6 भंडारण सेवाएँ (3.00 MB)",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -6",
            "WS-6"
          ],
          [
            "Lesson 7. Communication Services (80 KB)",
            "पाठ 7 संप्रेषन सेवाएँ (3.00 MB)",
            "L-7",
            "L 7.",
            "-",
            "-",
            "-",
            "कार्यपत्रक -7",
            "WS-7"
          ],
          [
            "Lesson 8. Postal and Courier Services (38 KB)",
            "पाठ 8 डाक एवम कोरियर सेवाएँ (2.00 MB)",
            "lL-8",
            "L 8.",
            "L-8",
            "-",
            "-",
            "कार्यपत्रक -8",
            "WS-8"
          ],
          [
            "Lesson 9. Banking Services (30 KB)",
            "पाठ 9 बैंकिंग सेवाएँ (1.7 MB)",
            "L-9",
            "L 9.",
            "-",
            "-",
            "-",
            "कार्यपत्रक -9",
            "WS-9"
          ],
          [
            "Lesson 10. Insurance Services (38 KB)",
            "पाठ 10 बीमा (1.4 MB)",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -10",
            "WS-10"
          ],
          [
            "Lesson 11. Outsourcing (41 KB)",
            "पाठ 11 बाहयसत्रोतीकरण (1.4 MB)",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -11",
            "WS-11"
          ],
          [
            "Module 4",
            "पाठ्यक्र्म 4 : क्र्य, विक्रय तथा वितरण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12. Purchase and Sale (42 KB)",
            "पाठ 12 क्र्य-विक्रय (652 KB)",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -12",
            "WS-12"
          ],
          [
            "Lesson 13. Channels of Distribution",
            "पाठ 13 वितरण के माध्यम (2.4 MB)",
            "L-13",
            "L 13",
            "-",
            "-",
            "-",
            "कार्यपत्रक -13",
            "WS-13"
          ],
          [
            "Lesson 14. Retail Trade (41 KB)",
            "पाठ 14 फुटकर व्यापार (2.4 MB)",
            "L-14",
            "L 14",
            "-",
            "-",
            "-",
            "कार्यपत्रक -14",
            "WS-14"
          ],
          [
            "Lesson 15. Advertising (98 KB)",
            "पाठ 15 विज्ञापन (2.1 MB)",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -15",
            "WS-15"
          ],
          [
            "Lesson 16. Sales Promotion and Personal Selling (98 KB)",
            "पाठ 16 विक्रय प्रवर्तन ऐवम व्यक्तिगत विक्रय (1.4 MB)",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक -16",
            "WS-16"
          ],
          [
            "Module 5",
            "पाठ्यक्रम 5 : उपभोक्ता जागरूकता",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17. Rights and Responsibilities of Consumers (98 KB)",
            "पाठ 17 उपभोक्ता के अधिकार एव्म उत्तरदायित्व (321 KB)",
            "L-17",
            "L 17",
            "-",
            "-",
            "-",
            "कार्यपत्रक -17",
            "WS-17"
          ],
          [
            "Lesson 18. Consumer Protection (98 KB)",
            "पाठ 18 उपभोक्ता संरक्षण (248 KB)",
            "L-18",
            "L 18",
            "-",
            "-",
            "-",
            "कार्यपत्रक -18",
            "WS-18"
          ],
          [
            "- Module 6",
            "पाठ्यक्रम 6 व्यापार मैं जीवकोपार्जन के अवसर",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19. Choosing a Career (98 KB)",
            "पाठ 19 जीविका का चयन (604 KB)",
            "L-19",
            "L 19.",
            "-",
            "-",
            "-",
            "कार्यपत्रक -19",
            "WS-19"
          ],
          [
            "Lesson 20. Entrepreneurship (98 KB)",
            "पाठ 20 उद्यमिता (281 KB)",
            "L-20",
            "- L 20",
            "L-20",
            "-",
            "-",
            "कार्यपत्रक -20",
            "WS-20"
          ],
          [
            "Module 7",
            "पाठ्यक्रम 7 : प्र्योगात्मक /परियोजना कार्य",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21. Project Work (98 KB)",
            "पाठ 21 प्रयोगात्मक /परियोजना कार्य (144 KB)",
            "L-21",
            "L 21.",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-carnatic-music",
    "title": "Carnatic Music",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/carnatic-music.aspx",
    "paragraphs": [
      "English",
      "Carnatic Music Book 1 (Complete Theory Book)",
      "Hindi",
      "Carnatic Music Audio Files",
      "Youtube Audio Link"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Audio",
            "Video",
            "Learner's Guide (Hindi)",
            "Learner's Guide (English",
            "-",
            "Worksheet (English",
            "Worksheet (Hindi)"
          ],
          [
            "English Carnatic Music Book 1 (Complete Theory Book)",
            "Hindi (संपूर्ण पुस्तक)",
            "Carnatic Music Audio Files Youtube Audio Link",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Theory",
            "सैद्धांतिक",
            "-",
            "-",
            "Hindi",
            "English",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 1",
            "अध्याय 1",
            "-",
            "-",
            "एलजी-1",
            "LG-1",
            "-",
            "Worksheet 1",
            "कार्यपत्रक 1"
          ],
          [
            "Chapter 2",
            "अध्याय 2",
            "-",
            "-",
            "एलजी-2",
            "LG-2",
            "-",
            "Worksheet 2",
            "कार्यपत्रक 2"
          ],
          [
            "Chapter 3",
            "अध्याय 3",
            "-",
            "-",
            "एलजी-3",
            "LG-3",
            "-",
            "Worksheet 3",
            "कार्यपत्रक 3"
          ],
          [
            "Chapter 4",
            "अध्याय 4",
            "-",
            "-",
            "एलजी-4",
            "LG-4",
            "-",
            "Worksheet 4",
            "कार्यपत्रक -4"
          ],
          [
            "Chapter 5",
            "अध्याय 5",
            "-",
            "-",
            "एलजी-5",
            "LG-5",
            "-",
            "Worksheet 5",
            "कार्यपत्रक -5"
          ],
          [
            "Chapter 6",
            "अध्याय 6",
            "-",
            "-",
            "एलजी-6",
            "LG-6",
            "-",
            "Worksheet 6",
            "कार्यपत्रक -6"
          ],
          [
            "Chapter 7",
            "अध्याय 7",
            "-",
            "-",
            "एलजी-7",
            "LG-7",
            "-",
            "Worksheet 7",
            "कार्यपत्रक -7"
          ],
          [
            "Carnatic Music Book 2 (Complete Practical Book)",
            "सम्पूर्ण पुस्तक (प्रयोगिक)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical",
            "प्रयोगिक",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 1",
            "अध्याय 1",
            "-",
            "-",
            "प्रयोo-1",
            "prac-1",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 2",
            "अध्याय 2",
            "-",
            "-",
            "प्रयोo-2",
            "prac-2",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 3",
            "अध्याय 3",
            "-",
            "-",
            "प्रयोo-3",
            "prac-3",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 4",
            "अध्याय 4",
            "-",
            "-",
            "प्रयोo-4",
            "prac-4",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 5",
            "अध्याय 5",
            "-",
            "-",
            "प्रयोo-5",
            "prac-5",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 6",
            "अध्याय 6",
            "-",
            "-",
            "प्रयोo-6",
            "prac-6",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 7",
            "अध्याय 7",
            "-",
            "-",
            "प्रयोo-7",
            "prac-7",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 8",
            "अध्याय 8",
            "-",
            "-",
            "प्रयोo-8",
            "prac-8",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 9",
            "अध्याय 9",
            "-",
            "-",
            "प्रयोo-9",
            "prac-9",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 10",
            "अध्याय 10",
            "-",
            "-",
            "प्रयोo-10",
            "prac-10",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 11",
            "अध्याय 11",
            "-",
            "-",
            "प्रयोo-11",
            "prac-11",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-data-entry-operations-229-syllabus",
    "title": "Data Entry Operations (229) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/data-entry-operations-(229)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links in Internet Explorer below for details:",
      "DEO_229_Book (English)",
      "Content",
      "L-1 (1)",
      "L-1(2 )"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download (109388 KB)"
      ],
      [
        "Book in ePUB (3426 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Syllabus (37 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "DEO_229_Book (English) Content",
            "Complete Book (Hindi)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "पाठ-1",
            "L-1",
            "Basics of Computer 2",
            "1. L-1(1) 2. L-1 (2) 3. L-1(3) 4. L-1(4)",
            "L-1 (1) L-1(2 )",
            "-",
            "LG-1",
            "-",
            "कार्यपत्रक -1",
            "Worksheet-1"
          ],
          [
            "Lesson 2",
            "पाठ-2",
            "L-2",
            "DATA ENTRY LEVEL SEC",
            "1. L-2(1) 2. L-2(2) 3. L-2(3) 4. L-2(4)",
            "-",
            "-",
            "LG-2",
            "-",
            "कार्यपत्रक -2",
            "Worksheet-2"
          ],
          [
            "Lesson 3",
            "पाठ-3",
            "L-3",
            "Basics Of Word Processing",
            "1. L-3(1 ) 2. L-3(2)",
            "L-3",
            "-",
            "LG-3",
            "-",
            "कार्यपत्रक -3",
            "Worksheet-3"
          ],
          [
            "Lesson 4",
            "पाठ-4",
            "L-4",
            "Formatting Documents",
            "1. L-4(1) 2. L-4(2)",
            "-",
            "-",
            "LG-4",
            "-",
            "कार्यपत्रक -4",
            "Worksheet 4"
          ],
          [
            "Lesson 5",
            "पाठ-5",
            "L-5",
            "MAIL MERGE VIDEO",
            "L-5(1 )",
            "L-5",
            "-",
            "LG-5",
            "-",
            "कार्यपत्रक -5",
            "Worksheet 5"
          ],
          [
            "Lesson 6",
            "पाठ-6",
            "L-6",
            "Basics of Spreadsheet",
            "-",
            "L-6",
            "-",
            "LG-6",
            "-",
            "कार्यपत्रक -6",
            "Worksheet 6"
          ],
          [
            "Lesson 7",
            "पाठ-7",
            "L-7",
            "Formatting Worksheets",
            "L-7(1)",
            "L-7",
            "-",
            "LG-7",
            "-",
            "कार्यपत्रक -7",
            "Worksheet-7"
          ],
          [
            "Lesson 8",
            "पाठ-8",
            "L-8",
            "Formulas, Functions and Charts",
            "1. L-8(1)",
            "-",
            "-",
            "LG-8",
            "-",
            "कार्यपत्रक -8",
            "Worksheet-8"
          ],
          [
            "Lesson 9",
            "पाठ-9",
            "L-9",
            "Creating Presentation",
            "1. L-9(1) 2. L-9(2)",
            "-",
            "-",
            "LG-9",
            "-",
            "कार्यपत्रक -9",
            "Worksheet-9"
          ],
          [
            "Practical Lab Manual",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-economics-214-syllabus",
    "title": "Economics (214) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/economics-(214)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links below for details:",
      "Material in DAISY Format",
      "Material in ePUB format - English",
      "Material in ePUB format - Hindi",
      "1. L-10 (P1)",
      "2. L-10 (p2)"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (82121 KB)",
        "Click to Download Book 2 (104628 KB)"
      ],
      [
        "Book in ePUB (4064 KB)"
      ],
      [
        "Book in ePUB (3672 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "--"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (82121 KB) Click to Download Book 2 (104628 KB)",
            "--"
          ],
          [
            "Material in ePUB format - English",
            "Material in ePUB format - Hindi"
          ],
          [
            "Book in ePUB (4064 KB)",
            "Book in ePUB (3672 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Urdu",
            "Hindi",
            "English"
          ],
          [
            "Module 1: Understanding Economics",
            "मोड्यूल -1 : अर्थशास्त्र को समझना",
            "-",
            "-",
            "--",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "--",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. What is Economics (727 KB)",
            "1. अर्थशास्त्र क्या हे (727 KB)",
            "L-1",
            "What is economic s",
            "-",
            "-",
            "-",
            "-",
            "L-1",
            "WS -1",
            "WS -1"
          ],
          [
            "2. Human Wants (735 KB)",
            "2. मानवीय आवश्यकताएँ (735 KB)",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "L-2",
            "WS-2",
            "WS -2"
          ],
          [
            "3. Goods and Services (478 KB)",
            "3. वस्तुएँ और सेवाएँ (478 KB)",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "L-3",
            "WS -3",
            "WS -3"
          ],
          [
            "Module 2: About Economy",
            "मोड्यूल -2 : अर्थव्यवस्था के विषय मैं",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "4. Economy - Its Meaning and Types (710 KB)",
            "4. अर्थव्यवस्था - अभिप्राय तथा प्रकार (710 KB)",
            "L-4",
            "Economy Its Meaning & Type",
            "-",
            "-",
            "-",
            "-",
            "L-4",
            "WS-4",
            "WS-4"
          ],
          [
            "5. Central Problems of an Economy(532 KB)",
            "5. अर्थव्यवस्था की केन्द्रीय समस्याएँ (532 KB)",
            "L-5",
            "Central Problems of an Economy",
            "-",
            "-",
            "-",
            "-",
            "L-5",
            "WS-5",
            "WS-5"
          ],
          [
            "6. Basic Economic Activities (1.29 MB)",
            "6. मूल आर्थिक गतिविधियां (1.29 MB)",
            "L-6",
            "1. Basic Economic Activities 2. collection and classification",
            "-",
            "-",
            "-",
            "-",
            "L-6",
            "WS-6",
            "WS-6"
          ],
          [
            "Module 3: Producing Goods and Services",
            "मोड्यूल -3 : वस्तुओ और सेवाओ का उत्पादन करना",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "7. Production (336 KB)",
            "7. उत्पादन (336 KB)",
            "L-7",
            "1. Production 2. Presentation of Data",
            "-",
            "-",
            "-",
            "-",
            "L-7",
            "WS-7",
            "WS-7"
          ],
          [
            "8. Cost and Revenue(476 KB)",
            "8. लागत तथा आगम (476 KB)",
            "L-8",
            "Cost and Revenue",
            "-",
            "-",
            "-",
            "-",
            "L-8",
            "WS-8",
            "WS-8"
          ],
          [
            "Module 4: Distribution of Goods and Services",
            "मोड्यूल -4 : वस्तुओ और सेवाओ का वितरण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "9. Demand(1.38 MB)",
            "9. माँग (1.38 MB)",
            "L-9",
            "Demand",
            "L-9",
            "-",
            "-",
            "-",
            "L-9",
            "WS-9",
            "WS-9"
          ],
          [
            "10. Supply (534 KB)",
            "10. आपूर्ति (534 KB)",
            "L-10",
            "-",
            "1. L-10 (P1) 2. L-10 (p2)",
            "-",
            "-",
            "-",
            "L-10",
            "WS-10",
            "WS-10"
          ],
          [
            "11. Determination of Price and Quantity (799 KB)",
            "11. कीमत और मात्रा का निर्धारण (799 KB)",
            "L-11",
            "Determination of Price",
            "-",
            "-",
            "-",
            "-",
            "L-11",
            "WS-11",
            "WS-11"
          ],
          [
            "12. Market (415 KB)",
            "12. बाजार (415 KB)",
            "L-12",
            "Market",
            "-",
            "-",
            "-",
            "-",
            "L-12",
            "WS-12",
            "WS-12"
          ],
          [
            "13. Role of Government in Determination of Price and QuantitySystem (405 KB)",
            "13. कीमत और मात्रा के निर्धारण मे सरकार की भूमिका (405 KB)",
            "L-13",
            "Role of Govt in Determination of Price & Quantity",
            "-",
            "-",
            "-",
            "-",
            "L-13",
            "WS-13",
            "WS-13"
          ],
          [
            "Module 5: Money, Banking and Insurance",
            "मोड्यूल -5 मुद्रा, बैंकिंग तथा बीमा",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "14. Money and Its Roles(1.38 MB)",
            "14. मुद्रा और उसकी भूमिका (1.38 MB)",
            "L-14",
            "- Money And Its Role economices",
            "-",
            "-",
            "-",
            "-",
            "L-14",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Banking and Credit (534 KB)",
            "15. बैंकिंग और साख (534 KB)",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "L-15",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Savings and Insurance (799 KB)",
            "16. बचत और बीमा (799 KB)",
            "L-16",
            "- Savings and Insurance",
            "-",
            "-",
            "-",
            "-",
            "L-16",
            "WS-16",
            "WS-16"
          ],
          [
            "Module 6: Presentation and Analysis of Data in Economics",
            "मोड्यूल -6 : अर्थव्यवस्था मे आंकढ़ो का प्रस्तुतिकरण और विषलेषन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "17. Collection and Presentation of Data(1.38 MB)",
            "17. आंकढ़ो का संकलन और प्रस्तुतीकरण (1.38 MB)",
            "L-17",
            "1. Collection and Presentation of Data 2. Presentation Of Data Part 02",
            "-",
            "-",
            "-",
            "-",
            "L-17",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Analysis of Data (534 KB)",
            "18. आंकढ़ो का विषलेषन (534 KB)",
            "L-18",
            "ECO SECONDARY ANALYSIS OF DATA",
            "-",
            "-",
            "-",
            "-",
            "L-18",
            "WS-18",
            "WS-18"
          ],
          [
            "Module 7: Indian Economy",
            "मोड्यूल -7 : भारतीय अर्थव्यवस्था",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "19. An Overview of Indian Economy(1.38 MB)",
            "19. भारतीय अर्थव्यवस्था - एक विहंगम दृष्टि (1.38 MB)",
            "L-19",
            "AN OVER VIEW OF INDIAN ECONOMY",
            "-",
            "-",
            "-",
            "-",
            "L-19",
            "WS-19",
            "WS-19"
          ],
          [
            "20. Sectoral Aspects of Indian Economy (534 KB)",
            "20. भारतीय अर्थव्यवस्था - के क्षेत्रक पहलू (534 KB)",
            "L-20",
            "Sectoral Aspects of Indian Economy",
            "-",
            "-",
            "-",
            "-",
            "L-20",
            "WS-20",
            "WS-20"
          ],
          [
            "21. Challenges before Indian Economy (799 KB)",
            "21. भारतीय अर्थव्यवस्था के सम्मुख चुनौतियाँ (799 KB)",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "L-21",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Indian Economy in Global Context (415 KB)",
            "22. भारतीय अर्थव्यवस्था - विशव के संदर्भ मैं (415 KB)",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "L-22",
            "WS-22",
            "WS-22"
          ],
          [
            "Module 8: Contemporary Economic Issues",
            "मोड्यूल 8 : समकालिक आर्थिक समस्याएँ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "23. Environment and Sustainable Development (1.38 MB)",
            "23. पर्यावरण तथा धारणीय विकास (1.38 MB)",
            "L-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "L-23",
            "WS-23",
            "WS-23"
          ],
          [
            "24. Consumer Awareness (534 KB)",
            "24. उपभोक्ता जागरूकता (534 KB)",
            "L-24",
            "-",
            "-",
            "--",
            "-",
            "L-24",
            "WS-24",
            "WS-24"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "--",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-english-202-syllabus",
    "title": "English (202) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/english-(202)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links below for details:",
      "Material in DAISY Format",
      "Material in ePUB format",
      "Part1",
      "Part 2",
      "Part 3",
      "Part4",
      "Part5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 6",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 6",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 5",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 4"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (134921 KB)",
        "Click to Download Book 2 (191772 KB)"
      ],
      [
        "Book in ePUB Part 1 (3672 KB)",
        "Book in ePUB Part 2 (42372 KB)",
        "Syllabus Bifurcation of English (202)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "Material in ePUB format"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (134921 KB) Click to Download Book 2 (191772 KB)",
            "Book in ePUB Part 1 (3672 KB) Book in ePUB Part 2 (42372 KB) Syllabus Bifurcation of English (202)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Learner Guide (229 KB)",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First page",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Snake Bite (138 KB)",
            "-",
            "L-1",
            "Part1 Part 2 Part 3 Part4 Part5",
            "-",
            "Lesson 1",
            "WS 1"
          ],
          [
            "How the Squirrel Got Its Stripes (148 KB)",
            "",
            "L-2",
            "Part 1 Part 2 Part 3",
            "-",
            "Lesson 2",
            "WS 2"
          ],
          [
            "Kondiba-A Hero (256 KB)",
            "",
            "L-3",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 3",
            "WS 3"
          ],
          [
            "Tall Trees (150 KB)",
            "-",
            "L-4",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 4",
            "WS-4"
          ],
          [
            "A Tiger Comes to Town-I (289 KB)",
            "",
            "L-5",
            "Part 1 Part 2 Part 3 Part 4 Part 5 Part 6",
            "-",
            "Lesson 5",
            "WS-5"
          ],
          [
            "A Tiger Comes to Town-II (366 KB)",
            "-",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5 Part 6",
            "-",
            "Lesson 6",
            "WS-6"
          ],
          [
            "The Shoeshine (185 KB)",
            "",
            "L-7",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 7",
            "WS-7"
          ],
          [
            "A Birthday Letter (162 KB)",
            "-",
            "L-8",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 8",
            "WS-8"
          ],
          [
            "Nine Gold Medals (265 KB)",
            "",
            "L-9",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 9",
            "WS-9"
          ],
          [
            "Noise: How It Affects Our Lives (190 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 10",
            "WS-10"
          ],
          [
            "My Elder Brother (192 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 11",
            "WS-11"
          ],
          [
            "Indian Weavers (152 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 12",
            "WS-12"
          ],
          [
            "The Last Stone Mason (206 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 13",
            "WS-13"
          ],
          [
            "Stealing and Atonement (130 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 14",
            "WS-14"
          ],
          [
            "My Vision for India (155 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 15",
            "WS-15"
          ],
          [
            "My Only Cry (349 KB)",
            "-",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 16",
            "WS-16"
          ],
          [
            "Caring for Others (181 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 17",
            "WS-17"
          ],
          [
            "The Little Girl (208 KB)",
            "Part-1 Part-2",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 18",
            "WS-18"
          ],
          [
            "A Prayer for Healing (224 KB)",
            "-",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 19",
            "WS-19"
          ],
          [
            "New Good Things from Rubbish (227 KB)",
            "-",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 20",
            "WS-20"
          ],
          [
            "The Village Pharmacy (217 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 21",
            "WS-21"
          ],
          [
            "The Truth (110 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 22",
            "WS-22"
          ],
          [
            "The Return of the Lion (One Act Play) (111 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 23",
            "WS-23"
          ],
          [
            "Co-operate and Prosper (373 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4 Part 5",
            "-",
            "Lesson 24",
            "WS-24"
          ],
          [
            "Once Upon a Time (122 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3",
            "-",
            "Lesson 25",
            "WS-25"
          ],
          [
            "Ustad Bismillah Khan (316 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "Lesson 26",
            "WS-26"
          ],
          [
            "The Parrot Who Wouldn't Talk (806 KB)",
            "",
            "-",
            "Part 1 Part 2 Part 3 Part 4",
            "-",
            "L esson 27",
            "WS-27"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-entrepreneurship-249",
    "title": "ENTREPRENEURSHIP (249)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/entrepreneurship-(249).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Enterpreneurship Introduction",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "CURRICULUM",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Gramodyog Rojgar Yojana",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learing Outcome",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-folk-art",
    "title": "Folk art",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/folk-art.aspx",
    "paragraphs": [
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "English",
            "Hindi",
            "English",
            "Hindi"
          ],
          [
            "Book-1 (Theory)",
            "पुस्तक-1 (सिद्धांत)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2 (Practical)",
            "पुस्तक-1(प्रायोगिक)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Folk Art Pre-Pages",
            "पूर्व पृष्ठ (सिद्धांत)",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Folk Art Post-Pages",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Pre Pages",
            "पूर्व पृष्ठ (प्रायोगिक)",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L1",
            "प्रायोगिक पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L2",
            "प्रायोगिक पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L3",
            "प्रायोगिक पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L4",
            "प्रायोगिक पाठ-4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L5",
            "प्रायोगिक पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L6",
            "प्रायोगिक पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L7",
            "प्रायोगिक पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L8",
            "प्रायोगिक पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L9",
            "प्रायोगिक पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L10",
            "प्रायोगिक पाठ-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L11",
            "प्रायोगिक पाठ-11",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-L12",
            "प्रायोगिक पाठ-12",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Post Pages",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-gujrati-medium-secondary",
    "title": "Gujrati_medium_Secondary",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/gujrati_medium_secondary.aspx",
    "paragraphs": [
      "Mathematics 211",
      "Science and Technology 212",
      "Social Science 213",
      "Economics 214",
      "Business Studies 215",
      "Home Science 216",
      "Psychology 222",
      "Indian Culture and Heritage 223",
      "Accountancy 224",
      "Painting 225",
      "Data Entry Operations 229",
      "Gujarati 207"
    ],
    "lists": [],
    "tables": []
  },
  {
    "slug": "secondary-courses-hindi-201-syllabus",
    "title": "Hindi (201) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/hindi-(201)-syllabus.aspx",
    "paragraphs": [
      "डेज़ी प्रारूप में सामग्री",
      "ePub प्रारूप में सामग्री",
      "L-13(part1)",
      "L-13(part2)"
    ],
    "lists": [
      [
        "डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश (138 KB)",
        "बुक 1 डाउनलोड करने के लिए क्लिक करें (213595 KB)",
        "बुक 2 डाउनलोड करने के लिए क्लिक करें (213595 KB)"
      ],
      [
        "शिक्षार्थी गाइड के लिए क्लिक करें (2647 KB)"
      ],
      [
        "ePub प्रारूप में किताबें - Part I (138 KB) zip",
        "ePub प्रारूप में किताबें - Part II (138 KB) zip"
      ],
      [
        "L-7(1)",
        "L-7(2)"
      ],
      [
        "L-9(1)",
        "L-9(2)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "डेज़ी प्रारूप में सामग्री",
            "ePub प्रारूप में सामग्री"
          ],
          [
            "डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश (138 KB) बुक 1 डाउनलोड करने के लिए क्लिक करें (213595 KB) बुक 2 डाउनलोड करने के लिए क्लिक करें (213595 KB) शिक्षार्थी गाइड के लिए क्लिक करें (2647 KB)",
            "ePub प्रारूप में किताबें - Part I (138 KB) zip ePub प्रारूप में किताबें - Part II (138 KB) zip"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "Learner's Guide",
            "Worksheet Hindi"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "General Instructions for Worksheet"
          ],
          [
            "बहादुर (कहानी) (111 MB)",
            "",
            "L-1",
            "-",
            "-",
            "पाठ 1",
            "कार्यपत्रक -1"
          ],
          [
            "दोहे (कविता) (111 MB)",
            "",
            "L-2",
            "-",
            "-",
            "पाठ 2",
            "कार्यपत्रक -2"
          ],
          [
            "गिल्लू (रेखाचित्र) (111 MB)",
            "",
            "L-3",
            "-",
            "-",
            "पाठ 3",
            "कार्यपत्रक -3"
          ],
          [
            "आहवान (कविता) (111 MB)",
            "",
            "L-4",
            "-",
            "-",
            "पाठ 4",
            "कार्यपत्रक -4"
          ],
          [
            "राबर्ट नर्सिंग होम मैं (रेपोतार्ज) (111 MB)",
            "",
            "L-5",
            "-",
            "-",
            "पाठ 5",
            "कार्यपत्रक -5"
          ],
          [
            "भारत की ये बहादुर बेटियाँ (फीचर) (111 MB)",
            "",
            "L-6",
            "---",
            "-",
            "पाठ 6",
            "कार्यपत्रक -6"
          ],
          [
            "आजादी (कविता) (111 MB)",
            "",
            "L-7(1) L-7(2)",
            "---",
            "-",
            "पाठ 7",
            "कार्यपत्रक -7"
          ],
          [
            "चन्द्रगहना से लौटती बेर (कविता) (111 MB)",
            "",
            "L-8",
            "L-8",
            "-",
            "पाठ 8",
            "कार्यपत्रक -8"
          ],
          [
            "अख़बार की दुनिया (गद्य) (111 MB)",
            "",
            "L-9(1) L-9(2)",
            "L-9",
            "-",
            "पाठ 9",
            "कार्यपत्रक -9"
          ],
          [
            "पढ़ें कैसे (गद्य) (111 MB)",
            "",
            "-",
            "L-10",
            "-",
            "पाठ 10",
            "कार्यपत्रक -10"
          ],
          [
            "सार कैसे लिखें (लेखन) (111 MB)",
            "",
            "L-11",
            "L-11",
            "-",
            "पाठ 11",
            "कार्यपत्रक -11"
          ],
          [
            "इसे जगाओ (कविता) (111 MB)",
            "",
            "L-12",
            "L-12",
            "-",
            "पाठ 12",
            "कार्यपत्रक -12"
          ],
          [
            "सुखी राजकुमार (कहानी) (111 MB)",
            "",
            "-",
            "L-13(part1) L-13(part2)",
            "-",
            "पाठ 13",
            "कार्यपत्रक -13"
          ],
          [
            "बूढ़ी पृथ्वी का दुख (कविता) (111 MB)",
            "",
            "L-14",
            "L-14",
            "-",
            "पाठ 14",
            "कार्यपत्रक -14"
          ],
          [
            "अँधेर नगरी (नाटक) (27.5 MB)",
            "",
            "L-15",
            "L-15",
            "-",
            "पाठ 15",
            "कार्यपत्रक -15"
          ],
          [
            "अपना पराया (वैज्ञानिक) (27.6 MB)",
            "",
            "L-16",
            "L-16",
            "-",
            "पाठ 16",
            "कार्यपत्रक -16"
          ],
          [
            "बीती विभावरी जाग री (कविता) (27.6 MB)",
            "",
            "L-17",
            "-",
            "-",
            "पाठ 17",
            "कार्यपत्रक -17"
          ],
          [
            "नाखून क्यों बढ़ते हैं (ललित निबंध) (27.6 MB)",
            "",
            "L-18",
            "L-18",
            "-",
            "पाठ 18",
            "कार्यपत्रक -18"
          ],
          [
            "शतरंज के खिलाडी (कहानी) (27.6 MB)",
            "",
            "L-19",
            "L-19",
            "-",
            "पाठ 19",
            "कार्यपत्रक -19"
          ],
          [
            "उनको प्रणाम (कविता) (27.6 MB)",
            "",
            "L-20",
            "-",
            "-",
            "पाठ 20",
            "कार्यपत्रक -20"
          ],
          [
            "पत्र कैसे लिखें (लेखन) (27.6 MB)",
            "",
            "L-21",
            "-",
            "-",
            "पाठ 21",
            "कार्यपत्रक -21"
          ],
          [
            "निबंध कैसे लिखें (लेखन) (27.6 MB)",
            "",
            "-",
            "-",
            "-",
            "पाठ 22",
            "कार्यपत्रक -22"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-hindustani-music",
    "title": "Hindustani Music",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/hindustani-music.aspx",
    "paragraphs": [
      "Hindustani Music Audio Files",
      "Youtube Audio Link"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Hindustani Music Book 1 (Complete Theory Book)",
            "Hindustani Music Book 1",
            "",
            "Hindustani Music Audio Files Youtube Audio Link",
            "- Tutor Mark Assignment",
            "General Instructions for Worksheet"
          ],
          [
            "Hindustani Music Book 2 (Complete Practical Book)",
            "Hindustani Music Book 2 (Complete Practical Book)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Theory",
            "Curriculum Theory",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Page",
            "Pre-Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 1",
            "L-1",
            "-",
            "-",
            "-",
            "LG-1",
            "LG-1",
            "WS-1",
            "WS-1"
          ],
          [
            "Chapter 2",
            "L-2",
            "-",
            "-",
            "-",
            "LG-2",
            "LG-2",
            "WS-2",
            "WS-2"
          ],
          [
            "Chapter 3",
            "- L- 3",
            "-",
            "-",
            "-",
            "LG-3",
            "LG-3",
            "WS-3",
            "WS-3"
          ],
          [
            "Chapter 4",
            "- L- 4",
            "-",
            "-",
            "-",
            "LG-4",
            "LG-4",
            "WS-4",
            "WS-4"
          ],
          [
            "Chapter 5",
            "- L- 5",
            "-",
            "-",
            "-",
            "LG-5",
            "LG-5",
            "WS-5",
            "WS-5"
          ],
          [
            "Chapter 6",
            "- L- 6",
            "-",
            "-",
            "-",
            "LG-6",
            "LG-6",
            "WS-6",
            "WS-6"
          ],
          [
            "Chapter 7",
            "- L- 7",
            "-",
            "-",
            "-",
            "LG-7",
            "LG-7",
            "WS-7",
            "WS-7"
          ],
          [
            "Chapter 8",
            "L-8",
            "-",
            "-",
            "-",
            "LG-8",
            "LG-8",
            "WS-8",
            "WS-8"
          ],
          [
            "Chapter 9",
            "- L- 9",
            "-",
            "-",
            "-",
            "LG-9",
            "LG-9",
            "WS-9",
            "WS-9"
          ],
          [
            "Chapter 10",
            "L- 10",
            "-",
            "-",
            "-",
            "LG-10",
            "LG-10",
            "WS-10",
            "WS-10"
          ],
          [
            "Practical",
            "Curriculum Practical",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Page",
            "Pre-Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 1",
            "L-1",
            "-",
            "-",
            "-",
            "LG-1",
            "LG-1",
            "-",
            "-"
          ],
          [
            "Chapter 2",
            "L-2",
            "-",
            "-",
            "-",
            "LG-2",
            "LG-2",
            "-",
            "-"
          ],
          [
            "Chapter 3",
            "L-3",
            "-",
            "-",
            "-",
            "LG-3",
            "LG-3",
            "-",
            "-"
          ],
          [
            "Chapter 4",
            "L-4",
            "-",
            "-",
            "-",
            "LG-4",
            "LG-4",
            "-",
            "-"
          ],
          [
            "Chapter 5",
            "L-5",
            "-",
            "-",
            "-",
            "LG-5",
            "LG-5",
            "-",
            "-"
          ],
          [
            "Chapter 6",
            "L-6",
            "-",
            "-",
            "-",
            "LG-6",
            "LG-6",
            "-",
            "-"
          ],
          [
            "Chapter 7",
            "L-7",
            "-",
            "-",
            "-",
            "LG-7",
            "LG-7",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-home-science-216-syllabus",
    "title": "Home Science (216) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/home-science-(216)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links below for details:",
      "Material in DAISY Format",
      "Material in ePUB format - English",
      "First Page",
      "Book-1",
      "L 1 (P-1)",
      "L-1(P-2)i",
      "Book-2",
      "Book-2",
      "1. L-22 (P-1)",
      "2. L 22 (p-2)"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (221492 KB)",
        "Click to Download Book 2 (182702 KB)",
        "Click to Download Book 3 (64841 KB)"
      ],
      [
        "Book in ePUB Part 1 (6346 KB)",
        "Book in ePUB Part 2 (8512 KB)",
        "Practical Manual in ePUB (1673 KB)"
      ],
      [
        "बुक 1 डाउनलोड करने के लिए क्लिक करें (9392 KB)",
        "बुक 2 डाउनलोड करने के लिए क्लिक करें (4266 KB)",
        "बुक 3 डाउनलोड करने के लिए क्लिक करें (653 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "-"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (221492 KB) Click to Download Book 2 (182702 KB) Click to Download Book 3 (64841 KB)"
          ],
          [
            "Material in ePUB format - English",
            "ePub प्रारूप में सामग्री"
          ],
          [
            "Book in ePUB Part 1 (6346 KB) Book in ePUB Part 2 (8512 KB) Practical Manual in ePUB (1673 KB)",
            "बुक 1 डाउनलोड करने के लिए क्लिक करें (9392 KB) बुक 2 डाउनलोड करने के लिए क्लिक करें (4266 KB) बुक 3 डाउनलोड करने के लिए क्लिक करें (653 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "URDU",
            "Hindi",
            "English"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "Learner Guide",
            "Learner Guide in Hindi",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. What is Home Science (147 KB)",
            "Book-1 1. गृह विज्ञान क्‍या है (141 KB)",
            "L-1",
            "L 1 (P-1) L-1(P-2)i",
            "L-1(1) L-1(2)",
            "-",
            "-",
            "L- 1",
            "-",
            "L-1",
            "WS -1",
            "WS-1"
          ],
          [
            "2. Food and its Nutrients (289 KB)",
            "2. भोजन और उसके पोषक तत्‍व (212 KB)",
            "L-2",
            "L-2",
            "L-2(1) L-2(2) L-2(3) L-2(4)",
            "-",
            "-",
            "L- 2",
            "-",
            "L-2",
            "WS -2",
            "WS -2"
          ],
          [
            "3. Food Groups (2.89 MB)",
            "3. भोजन समूह (154 KB)",
            "L-3",
            "L-3",
            "-",
            "-",
            "-",
            "L- 3",
            "-",
            "L-3",
            "WS -3",
            "WS -3"
          ],
          [
            "4. Methods of Cooking Food (252 KB)",
            "4. भोजन पकाने की विधियॉं (195 KB)",
            "L-4",
            "L-4",
            "L-4(1) L-4(2)",
            "L-4",
            "-",
            "L- 4",
            "-",
            "L-4",
            "WS-4",
            "WS-4"
          ],
          [
            "5. Preservation of Food (215 KB)",
            "5. खाद्य परिरक्षण (182 KB)",
            "L-5",
            "L-5",
            "-",
            "-",
            "-",
            "L- 5",
            "-",
            "L-5",
            "WS-5",
            "WS-5"
          ],
          [
            "6. Environment (279 KB)",
            "6. पर्यावरण (236 KB)",
            "L-6",
            "L-6",
            "L-6(1) L-6(2) L-6(3)",
            "-",
            "-",
            "L- 6",
            "-",
            "L-6",
            "WS-6",
            "WS-6"
          ],
          [
            "7. Health (354 KB)",
            "7. स्‍वास्‍थ (256 KB)",
            "L-7",
            "L-7",
            "-",
            "-",
            "-",
            "L- 7",
            "-",
            "L-7",
            "WS-7",
            "WS-7"
          ],
          [
            "8. Communicable and Lifestyle Diseases (188 KB)",
            "8. संक्रामक रोग एवं जीवनशैली रोग (169 KB)",
            "L-8",
            "L-8",
            "L-8(1) L-8(2)",
            "-",
            "-",
            "L- 8",
            "-",
            "L-8",
            "WS-8",
            "WS-8"
          ],
          [
            "9. Care and Maintenance of Fabric (737 KB)",
            "9. वस्‍ञ की देखरेख तथा अनुरक्षण (311 KB)",
            "L-9",
            "L-9",
            "L-9(1) L-9(2) L-9(3) L-9(4) L-9(5) L-9(6) L-9(7)",
            "-",
            "-",
            "L- 9",
            "-",
            "L-9",
            "WS-9",
            "WS-9"
          ],
          [
            "10. Fibre to Fabric (399 KB)",
            "10. तन्‍तु से वस्‍ञ (259 KB)",
            "L-10",
            "L-10",
            "L-10(1) L-10(2 )",
            "-",
            "-",
            "L- 10",
            "-",
            "L-10",
            "WS-10",
            "WS-10"
          ],
          [
            "11. Fabric Finishes (251 KB)",
            "11. वस्‍ञ परिसज्‍जा (282 KB)",
            "L-11",
            "L-11",
            "-",
            "-",
            "-",
            "L- 11",
            "-",
            "L-11",
            "WS-11",
            "WS-11"
          ],
          [
            "Curriculum (30 KB)",
            "पठ्यचर्या (56 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2 12. Housing (617 KB)",
            "Book-2 12. आवासन (269 KB)",
            "L-12",
            "L-12",
            "L-12(1) L-12(2)",
            "-",
            "-",
            "L- 12",
            "-",
            "L-12",
            "WS-12",
            "WS-12"
          ],
          [
            "13. Safety in Home (186 KB)",
            "13. घर की सुरक्षा (219 KB)",
            "L-13",
            "L-13",
            "L-13(1) L-13(2)",
            "L-13",
            "-",
            "L- 13",
            "-",
            "L-13",
            "WS-13",
            "WS-13"
          ],
          [
            "14. Introduction to Resources (270 KB)",
            "14. संसाधनों का परिचय (190 KB)",
            "L-14",
            "L-14",
            "L-14(1) L-14(2)",
            "-",
            "-",
            "L- 14",
            "-",
            "L-14",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Managing Time and Energy (148 KB)",
            "15. समय और ऊजा का प्रबंधन (153 KB)",
            "L-15",
            "L-15",
            "L-15(1) L-15(2)",
            "-",
            "-",
            "L- 15",
            "-",
            "L-15",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Managing Income (208 KB)",
            "16. आय का प्रबंधन (176 KB)",
            "L-16",
            "L-16",
            "L-16",
            "-",
            "-",
            "L- 16",
            "-",
            "L-16",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Life Begins (166 KB)",
            "17. जीवन आरंभ (229 KB)",
            "L-17",
            "L-17",
            "L-17(1) L-17(2) L-17(3)",
            "-",
            "-",
            "L- 17",
            "-",
            "L-17",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Concept of Development (284 KB)",
            "18. विकास की अवधारणा (289 KB)",
            "L-18",
            "L-18",
            "L-18(1) L-18(2)",
            "-",
            "-",
            "L- 18",
            "-",
            "L-18",
            "WS-18",
            "WS-18"
          ],
          [
            "19. My Family and I (311 KB)",
            "19. मेरा परिवार और मैं (283 KB)",
            "L-19",
            "L-19",
            "L-19(1 ) L-19(2)",
            "-",
            "-",
            "L- 19",
            "-",
            "L-19",
            "WS-19",
            "WS-19"
          ],
          [
            "20. Adolescence: Charms and Challenges (418 KB)",
            "20. किशोरावस्‍थाः रोमांच और चुनौतियॉं (281 KB)",
            "L-20",
            "L-20",
            "L-20(1) L-20(2)",
            "-",
            "-",
            "L20",
            "-",
            "L-20",
            "WS-20",
            "WS-20"
          ],
          [
            "21. Ethics in Daily Life (185 KB)",
            "21. दैनिक जीवन में नैतिकता (144 KB)",
            "L-21",
            "1. L-21",
            "L-21(1) L-21(2)",
            "-",
            "-",
            "L 21",
            "-",
            "L-21",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Consumer! Beware, Be Aware (6.29 MB)",
            "22. जागो, ग्राहक जागो' (439 KB)",
            "L-22",
            "1. L-22 (P-1) 2. L 22 (p-2)",
            "L-22",
            "-",
            "-",
            "L 22",
            "-",
            "L-22",
            "WS-22",
            "WS-22"
          ],
          [
            "Question Paper Design (26 KB)",
            "प्रश्न् प्रञ डिजाइन (50 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Manual (68 KB)",
            "प्रयोगिक पुस्तिका (123 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-indian-sign-language-230",
    "title": "Indian Sign Language (230)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/indian-sign-language-(230).aspx",
    "paragraphs": [
      "Course Material is available in -- Formats Please, follow the links below for details:",
      "Indian Sign Language (230) Curriculam",
      "Material in DAISY Format",
      "Material in ePUB format",
      "Material in PDF (English)",
      "Theory (First Page)",
      "Module 1: Understanding Indian Sign Language",
      "Module 1: Understanding Indian Sign Language",
      "Lesson-2",
      "Part-1 Part-2 Part-3",
      "-",
      "-",
      "-",
      "Lesson-4",
      "Part-1 Part-2",
      "-",
      "-",
      "-",
      "-",
      "-",
      "Lesson-8",
      "-",
      "-",
      "-",
      "-",
      "-",
      "-",
      "-",
      "-",
      "-",
      "Practicals (First Page)",
      "(Practical Manual)",
      "Group-1 : Language Description",
      "Practicals",
      "Group-1 : Language Description",
      "-",
      "PRACTICAL - 1.1",
      "PRACTICAL - 1.2",
      "PRACTICAL - 1.3",
      "PRACTICAL - 1.4",
      "PRACTICAL - 1.5",
      "-",
      "-",
      "-",
      "-"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Download Complete Book- ISL (230)"
      ],
      [
        "Book in ePUB Part 1 (3672 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "Material in ePUB format"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Download Complete Book- ISL (230)",
            "Book in ePUB Part 1 (3672 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF (English)",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Theory (First Page) Module 1: Understanding Indian Sign Language",
            "-",
            "Module 1: Understanding Indian Sign Language",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "1. Indian Sign Language as a complete language: concept, characteristics, and common misunderstandings about sign language",
            "-",
            "Lesson -1",
            "-",
            "-",
            "-"
          ],
          [
            "2. The history of ISL: its origin, development, and relationship with other signed and spoken languages",
            "-",
            "Lesson-2 Part-1 Part-2 Part-3",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "3.Deaf communities and sign languages in other countries, in comparison to ISL",
            "-",
            "Lesson-3",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 2: Sign Language in Society",
            "-",
            "Module 2: Sign Language in Society",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "4. The community of Indian Sign Language users, their commonalities and diversity",
            "-",
            "Lesson-4 Part-1 Part-2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "5. Aspects of deaf culture and linguistic identity",
            "-",
            "Lesson-5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "6. Legislative provisions for ISL in India",
            "-",
            "Lesson-6",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "7. Status of use of ISL in deaf education",
            "-",
            "Lesson-7",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 3: Structure and Grammar of ISL",
            "-",
            "Module 3: Structure and Grammar of ISL",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "8. Manual and non-manual components of ISL",
            "-",
            "Lesson-8",
            "-",
            "-",
            "-"
          ],
          [
            "9. Word-level structures",
            "-",
            "Lesson-9",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "10. Sentence types",
            "-",
            "Lesson-10",
            "-",
            "-",
            "-"
          ],
          [
            "11. The meaning of signs",
            "-",
            "Lesson-11",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 4: Creative Expressions in ISL",
            "-",
            "Module 4: Creative Expressions in ISL",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "12. Stories",
            "-",
            "Lesson-12",
            "-",
            "-"
          ],
          [
            "13. Poems and songs",
            "-",
            "Lesson-13",
            "-",
            "-"
          ],
          [
            "14. Jokes and humour",
            "-",
            "Lesson-14",
            "-",
            "-"
          ],
          [
            "15. Mime and drama",
            "-",
            "Lesson-15",
            "-",
            "-"
          ],
          [
            "16. Newsreading",
            "-",
            "Lesson-16",
            "-",
            "-"
          ],
          [
            "17. Sign language in social media",
            "-",
            "Lesson-17",
            "-",
            "-"
          ],
          [
            "Practicals (First Page) (Practical Manual) Group-1 : Language Description",
            "-",
            "Practicals Group-1 : Language Description",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 1.1: Compare linguistics features of signed languages and spoken (written) languages",
            "-",
            "PRACTICAL - 1.1",
            "-"
          ],
          [
            "PRACTICAL - 1.2: React to a set of given statements about sign languages and distinguish facts from myths in these statements",
            "-",
            "PRACTICAL - 1.2",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 1.3: Identify features of Indian Sign Language in comparison with other sign languages.",
            "-",
            "PRACTICAL - 1.3",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 1.4: Identify features of Indian deaf communities in comparison with other deaf communities.",
            "-",
            "PRACTICAL - 1.4",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 1.5: Assign a given set of ISL signs to different time periods to distinguish older signs from more recently evolved signs.",
            "-",
            "PRACTICAL - 1.5",
            "-",
            "-",
            "-"
          ],
          [
            "Group2: Language context",
            "-",
            "Group-2 : Language context",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 2.1: Identify and discuss different sub-groups in the ISL community.",
            "-",
            "PRACTICAL - 2.1",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 2.2: Comparison of ISL across different areas of the country.",
            "-",
            "PRACTICAL - 2.2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 2.3: RPwD Act 2016 and discuss points related to deaf community and the linguistic rights of ISL users in India",
            "-",
            "PRACTICAL - 2.3",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 2.4: Language skills of sign language interpreters in India",
            "-",
            "PRACTICAL - 2.4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 2.5: Cultural aspects of using deaf teachers and Indian Sign Language in education",
            "-",
            "PRACTICAL - 2.5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Group-3 : ISL grammar and usage",
            "-",
            "Group-3 : ISL grammar and usage",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.1: Distiguish between ISL signs and material",
            "-",
            "PRACTICAL - 3.1",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.2: Use language resources to search for ISL materials",
            "-",
            "PRACTICAL - 3.2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3: ISL Grammar and Usage",
            "-",
            "PRACTICAL - 3.3",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.1: Non-manual components of ISL",
            "-",
            "PRACTICAL - 3.3.1",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.2: Sentence types: Simple statements, questions, negatives",
            "-",
            "PRACTICAL - 3.3.2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.3: Describing people and objects (Adjectives and Opposites)",
            "-",
            "PRACTICAL - 3.3.3",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.4: Pronouns and kinship terms",
            "-",
            "PRACTICAL - 3.3.4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.5: Expression of time, numbers and measures",
            "-",
            "PRACTICAL - 3.3.5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.6: Verbs and uses of the sign space",
            "-",
            "PRACTICAL - 3.3.6",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 3.3.7: Possession (Having and not having)",
            "-",
            "PRACTICAL - 3.3.7",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Group-4 : Creative language production",
            "-",
            "PRACTICAL - 4.0",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Group-5 : Language Production/ Interpersonal Communicative Skills",
            "-",
            "Group-5 : Language Production/ Interpersonal Communicative Skills",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 5.1: Personal diary in ISL about examples of sign language",
            "-",
            "PRACTICAL - 5.1",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 5.2: Meet a CODA (Child of Deaf Adult) or SODA (Sibling of Deaf Adult) and interview them.",
            "-",
            "PRACTICAL - 5.2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 5.3: How to give a presentation in ISL in Live Programme?",
            "-",
            "PRACTICAL - 5.3",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 5.4: Use ISL in a mock interview situation",
            "-",
            "PRACTICAL - 5.4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 5.5: Use an online chat application to have a conversation with another ISL user via sign language video",
            "-",
            "PRACTICAL - 5.5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL - 5.6: Sign the same story to a child and to an adult. Adjust your signing style to suit the child/adult.",
            "-",
            "PRACTICAL - 5.6",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper (Practical)",
            "-",
            "Paper (Practical)"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-kannada-medium",
    "title": "Kannada medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/kannada-medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "212 Science and Technology",
        "Book 1 Book 2 Book 3"
      ],
      [
        "Book 1",
        "Book 2",
        "Book 3"
      ],
      [
        "Mathematics (211)",
        "Social Science (213",
        "Economics (214)",
        "Home Science (216)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-lscm-258",
    "title": "LSCM (258)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/lscm-(258).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "English",
            "Hindi",
            "English",
            "Hindi"
          ],
          [
            "Book-1 Prepages-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2 Prepages-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "MODULE I: INTRODUCTION TO LOGISTICS ASSESSMENT",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Logistics Management: An Introduction",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "2. Logistics Functions",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "3. Importance of Logistics",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "4. Logistics - A System &amp; Concept of Business",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "5. Technology in Logistics Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "MODULE II: BASICS OF LOGISTICS CONCEPTSITS SUB- SECTORS",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "6. Logistic Management-Its Sub-Sector",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "7. Logistics-Efficient Transportation System",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "8. Logistics-Courier / Express Services",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "9. Logistics-E-Commerce in Business Expansion",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "10. EXIM : FREIGHT FORWARDING, CUSTOM CLEARANCE AND COLD CHAIN",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "11. Liquid Logistics and Rail Logistics",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "MODULE III: INTRODUCTION - SUPPLY CHAIN MANAGEMENT ASSESSMENT",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "12. Supply Chain Management: An Introduction",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "13. Importance of Supply Chain Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "14. Activities of Supply Chain Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "15. Barriers to Supply Chain Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "MODULE IV: PHYSICAL SUPPLY",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "16. Supply Chain: Business Process",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "17. Distribution and Planning Strategy",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "18. Warehousing Operation Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "19. Transportation Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "20. Inventory Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "MODULE V: SUPPLY CHAIN MANAGEMENT AND EXTERNAL DRIVERS OF CHANGE",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "21. Components of Supply Chain Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "22. Distribution Strategy",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "23. Choice of Market",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "24. Consignment Note",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-malayalam-medium",
    "title": "Malayalam Medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/malayalam-medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "Economics",
        "214 Economics Part 1 214 Economics Part 2",
        "215 Business Studies",
        "Home Science",
        "216 Home Science Part 1 216 Home Science Part 2 216 Home Science Part 3",
        "223 IndianCulture",
        "224 Accountancy",
        "229 Data Entry Opearations",
        "Social Science",
        "213 Social Science Part 1 213 Social Science Part 2",
        "Psychology (222)",
        "222 Psychology Part 1 222 Psychology Part 2"
      ],
      [
        "214 Economics Part 1",
        "214 Economics Part 2"
      ],
      [
        "216 Home Science Part 1",
        "216 Home Science Part 2",
        "216 Home Science Part 3"
      ],
      [
        "213 Social Science Part 1",
        "213 Social Science Part 2"
      ],
      [
        "222 Psychology Part 1",
        "222 Psychology Part 2"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-marathi-medium",
    "title": "Marathi Medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/marathi-medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "224_ACCOUNTANCY",
        "229_DEO",
        "214 Economics",
        "215 Business Studies",
        "222 Psychology",
        "223 Indian Culture and Heritage",
        "Maths",
        "Book 1 Book 2 Book 3 (Practical)",
        "212 Science & Technology",
        "Book 1 Book 2 Book 3 (Practical)",
        "213_Social_Science",
        "Book 1 Book2",
        "216 Home Science",
        "Book 1 Book2"
      ],
      [
        "Book 1",
        "Book 2",
        "Book 3 (Practical)"
      ],
      [
        "Book 1",
        "Book 2",
        "Book 3 (Practical)"
      ],
      [
        "Book 1",
        "Book2"
      ],
      [
        "Book 1",
        "Book2"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-maths-video",
    "title": "Maths video",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/maths-video.aspx",
    "paragraphs": [
      "Khan Academy Video tutorials of Mathematics (311) in Hindi Version"
    ],
    "lists": [
      [
        "Geometric Sequence",
        "Adding Complex Numbers",
        "Subtracting Complex Numbers",
        "Subtracting Complex Numbers",
        "Complex Numbers",
        "Solving and graphing linear inequalities in two variables 1",
        "Plot ordered pairs",
        "Inverse of a 2x2 matrix",
        "Complex Conjugates Example",
        "Graphing Linear Inequalities in Two Variables Example",
        "Product rule for more than two functions",
        "Quadrants of Coordinate Plane"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-natyakala-285",
    "title": "Natyakala (285)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/natyakala-(285).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Sanskrit",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "English",
            "Hindi",
            "English",
            "Hindi"
          ],
          [
            "Book-1 (Theory)",
            "पुस्तक-1 (सिद्धान्त)",
            "पुस्तक-१ (सिद्धान्त)",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum",
            "पाठ्यक्रम",
            "पाठ्यक्रमः",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Initial Pages",
            "आरंभिक पेज",
            "प्रारम्भिक पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1",
            "अध्याय-1",
            "अध्यायः-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2",
            "अध्याय-2",
            "अध्यायः-2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3",
            "अध्याय-3",
            "अध्यायः-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4",
            "अध्याय-4",
            "अध्यायः-4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5",
            "अध्याय-5",
            "अध्यायः-5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6",
            "अध्याय-6",
            "अध्यायः-6",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-7",
            "अध्याय-7",
            "अध्यायः-7",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-8",
            "अध्याय-8",
            "अध्यायः-8",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-9",
            "अध्याय-9",
            "अध्यायः-9",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10",
            "अध्याय-10",
            "अध्यायः-10",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-11",
            "अध्याय-11",
            "अध्यायः-11",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-12",
            "अध्याय-12",
            "अध्यायः-12",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13",
            "अध्याय-13",
            "अध्यायः-13",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-14",
            "अध्याय-14",
            "अध्यायः-14",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2 (Practical)",
            "पुस्तक-२ (प्रैक्टिकल)",
            "पुस्तक-२ (व्यावहारिक)",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1",
            "अध्याय-1",
            "अध्यायः-1",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2",
            "अध्याय-2",
            "अध्यायः-2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3",
            "अध्याय-3",
            "अध्यायः-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4",
            "अध्याय-4",
            "अध्यायः-4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5",
            "अध्याय-5",
            "अध्यायः-5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6",
            "अध्याय-6",
            "अध्यायः-6",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-painting-225-syllabus",
    "title": "Painting (225) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/painting-(225)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 2 Formats Please, follow the links below for details:",
      "1. 02PAINTING HISTROY & ART 700CE TO 1200 CE",
      "2. Post Mauryan and Gupta Period Art and Architecture",
      "1. L-9 PAINTING CONTEMOPARY INDIAN ART",
      "2. 09PAINTING CONTEMOPARY INDIAN ART",
      "1. 01INTRODUCTION TO DRAWING MATERIALS HINDI",
      "2. 01INTRODUCTION TO DRAWING MATERIALS ENGLISH",
      "Practical - 2 Object (Guideline)",
      "1. NATURE STUDY",
      "2. 02 LIFE SKETCHING (Practical)",
      "1. COMPOSITION DRAWINNG",
      "2. STILL LIFE DRAWING (Practical)"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (40637 KB)",
        "Click to Download Book 2 (12749 KB)",
        "Click to Download Book 3 (16126 KB)"
      ],
      [
        "L-6 (1)",
        "L-6(2)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Urdu",
            "Hindi",
            "English"
          ],
          [
            "Curriculum (119 KB)",
            "Curriculum and Sample Question Paper (67 KB)",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "Learner Guide",
            "Learner Guide in Hindi",
            "Urdu",
            "General Instructions for Worksheet"
          ],
          [
            "Painting in English Medium (15 KB)",
            "Painting in Hindi Medium (60 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "Initial Page",
            "-",
            "-"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "F-1",
            "-",
            "-"
          ],
          [
            "Lesson -1 History and appreciation of Indian art from 3000 B.C - 600 A.D",
            "Lesson -1",
            "01PAINTING HISTROY & ART 3000 BCE TO 600 CE",
            "L-01",
            "-",
            "-",
            "L 1",
            "- L 1",
            "L-1",
            "कार्यपत्रक -1",
            "Worksheet-1"
          ],
          [
            "Lesson - 2 History and appreciation of art from 7th Century A.D - 12 Century A.D",
            "Lesson -2",
            "1. 02PAINTING HISTROY & ART 700CE TO 1200 CE 2. Post Mauryan and Gupta Period Art and Architecture",
            "L-02",
            "-",
            "-",
            "- L 2",
            "- L 2",
            "L-2",
            "कार्यपत्रक -2",
            "Worksheet-2"
          ],
          [
            "Lesson - 3 History and appreciation of art from 13 Century A.D - 18 Century A.D",
            "Lesson -3",
            "-",
            "L-03",
            "-",
            "-",
            "L 3",
            "L 3",
            "L-3",
            "कार्यपत्रक -3",
            "Worksheet-3"
          ],
          [
            "Lesson - 4 Introduction to Indian Folk Art",
            "Lesson -4",
            "04 PAINTING FOLK ART OF INDIA",
            "L-04",
            "L-4",
            "-",
            "L 4",
            "L 4",
            "L-4",
            "कार्यपत्रक -4",
            "Worksheet-4"
          ],
          [
            "Lesson - 5 Renaissance Lesson - 6 Impressionism and Post Impressionism",
            "Lesson -5",
            "05PAINTING RENAISSANCE 14 CE TO 17 CE",
            "L-05",
            "-",
            "-",
            "L 5",
            "L 5",
            "L-5",
            "कार्यपत्रक -5",
            "Worksheet-5"
          ],
          [
            "Lesson - 6 IMPRESSIONISM",
            "Lesson -6",
            "- 06PAINTING IMPRESSIONISM",
            "L-06",
            "L-6 (1) L-6(2)",
            "-",
            "- L 6",
            "L 6",
            "L-6",
            "कार्यपत्रक -6",
            "Worksheet-6"
          ],
          [
            "Lesson - 7 Cubism Sur-realism and Abstract Art",
            "Lesson -7",
            "- Cubism ,Surrealism and Abstract",
            "L-07",
            "-",
            "-",
            "- L 7",
            "L 7",
            "L-7",
            "कार्यपत्रक -7",
            "Worksheet-7"
          ],
          [
            "Lesson - 8 pioneers of contemporary Indian Art",
            "Lesson -8",
            "- 08PAINTING PIONEERS OF CONTEMPORARY INDIAN ART",
            "L-08",
            "-",
            "-",
            "- L 8",
            "- L 8",
            "L-8",
            "कार्यपत्रक -8",
            "Worksheet-8"
          ],
          [
            "Lesson - 9 Contemporary Indian Art",
            "Lesson -9",
            "1. L-9 PAINTING CONTEMOPARY INDIAN ART 2. 09PAINTING CONTEMOPARY INDIAN ART",
            "L-09",
            "-",
            "-",
            "-L 9",
            "- L 9",
            "L-9",
            "कार्यपत्रक -9",
            "Worksheet-9"
          ],
          [
            "Practical - 1 Tools and Material (Guideline)",
            "Practical 1 (Guidelines)",
            "1. 01INTRODUCTION TO DRAWING MATERIALS HINDI 2. 01INTRODUCTION TO DRAWING MATERIALS ENGLISH",
            "-",
            "-",
            "-",
            "P 1",
            "P 1",
            "P-1",
            "-",
            "-"
          ],
          [
            "Practical - 2 Object (Guideline)",
            "Practical 2 (Guidelines)",
            "- 03 OBJECT STUDY (Practical)",
            "-",
            "-",
            "-",
            "- P 2",
            "-P 2",
            "P-2",
            "-",
            "-"
          ],
          [
            "Practical - 3 Nature study (Guideline)",
            "Practical 3 (Guidelines)",
            "1. NATURE STUDY 2. 02 LIFE SKETCHING (Practical)",
            "-",
            "-",
            "-",
            "-P 3",
            "- Pl 3",
            "P-3",
            "-",
            "-"
          ],
          [
            "Practical - 4 Human Figure (Guideline)",
            "Practical 4 (Guidelines)",
            "Human Figure Drawing With Pencil",
            "-",
            "-",
            "-",
            "- P 4",
            "-P 4",
            "P-4",
            "-",
            "-"
          ],
          [
            "Practical - 5 Study of Animals and Birds (Guideline)",
            "Practical 5 (Guidelines)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical - 6 Composition (Guideline)",
            "Practical 6 (Guidelines )",
            "1. COMPOSITION DRAWINNG 2. STILL LIFE DRAWING (Practical)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Pre-page .",
            "Practical Pre-page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical -1",
            "Practical-1",
            "-",
            "Aud-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical -2",
            "Practical-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical -3",
            "Practical-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical -4",
            "Practical-4",
            "-",
            "Aud-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-persian-236",
    "title": "Persian (236)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/persian-(236).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Persian Book 1_II",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-"
          ],
          [
            "Introduction-Book1",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "WS 1"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "WS 2"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "WS 3"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "WS 4"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "WS 5"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "WS 6"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "WS7"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "WS 8"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "WS 9"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "WS 10"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "WS 11"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "WS 12"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "WS-13"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "WS-15"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "WS-16"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "WS-17"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "WS-18"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "-",
            "WS-19"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "-",
            "WS-20"
          ],
          [
            "Lesson 21",
            "-",
            "-",
            "-",
            "-",
            "WS-21"
          ],
          [
            "Lesson 22",
            "-",
            "-",
            "-",
            "-",
            "WS-22"
          ],
          [
            "Introduction-Book2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "-",
            "-",
            "-",
            "-",
            "WS-23"
          ],
          [
            "Lesson 24",
            "-",
            "-",
            "-",
            "-",
            "WS-24"
          ],
          [
            "Lesson 25",
            "-",
            "-",
            "-",
            "-",
            "WS-25"
          ],
          [
            "Lesson 26",
            "-",
            "-",
            "-",
            "-",
            "WS-26"
          ],
          [
            "Lesson 27",
            "-",
            "-",
            "-",
            "-",
            "WS-27"
          ],
          [
            "Lesson 28",
            "-",
            "-",
            "-",
            "-",
            "WS-28"
          ],
          [
            "Lesson 29",
            "-",
            "-",
            "-",
            "-",
            "WS-29"
          ],
          [
            "Lesson 30",
            "-",
            "-",
            "-",
            "-",
            "WS-30"
          ],
          [
            "Lesson 31",
            "-",
            "-",
            "-",
            "-",
            "WS-31"
          ],
          [
            "Lesson 32",
            "-",
            "-",
            "-",
            "-",
            "WS-32"
          ],
          [
            "Lesson 33",
            "-",
            "-",
            "-",
            "-",
            "WS-33"
          ],
          [
            "Lesson 34",
            "-",
            "-",
            "-",
            "-",
            "WS-34"
          ],
          [
            "Lesson 35",
            "-",
            "-",
            "-",
            "-",
            "WS-35"
          ],
          [
            "Lesson 36",
            "-",
            "-",
            "-",
            "-",
            "WS-36"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-physical-education-273",
    "title": "Physical Education (273)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/physical-education-(273).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Content",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Book",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "CURRICULUM & QPD",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learing Outcome",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-psychology-222-syllabus",
    "title": "Psychology (222) Syllabus",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/psychology-(222)-syllabus.aspx",
    "paragraphs": [
      "Course Material is available in 3 Formats Please, follow the links below for details:",
      "Material in DAISY Format",
      "Material in ePUB Format",
      "ePUB प्रारूप में सामग्री",
      "Psychilogy Sensory Processes",
      "SENSORY PROCESSES",
      "L-5",
      "P-1",
      "P-2"
    ],
    "lists": [
      [
        "Instruction for Reading the books in DAISY Format (138 KB)",
        "Click to Download Book 1 (203561 KB)",
        "Click to Download Book 2 (217488 KB)"
      ],
      [
        "Click to Download Book 1 (1914 KB)",
        "Click to Download Book 2 (1024 KB)"
      ],
      [
        "बुक 1 डाउनलोड करने के लिए क्लिक करें (1830 KB)",
        "बुक 2 डाउनलोड करने के लिए क्लिक करें (1216 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format",
            "--"
          ],
          [
            "Instruction for Reading the books in DAISY Format (138 KB) Click to Download Book 1 (203561 KB) Click to Download Book 2 (217488 KB)"
          ],
          [
            "Material in ePUB Format",
            "ePUB प्रारूप में सामग्री"
          ],
          [
            "Click to Download Book 1 (1914 KB) Click to Download Book 2 (1024 KB)",
            "बुक 1 डाउनलोड करने के लिए क्लिक करें (1830 KB) बुक 2 डाउनलोड करने के लिए क्लिक करें (1216 KB)"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Curriculum (177 KB)",
            "पाठ्यचर्या (2.75 MB)",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 1: Foundations of Psychology",
            "मॉड्यूल 1: मनोविज्ञान के आधार",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. An Introduction to Psychology (1.44 MB)",
            "1. मनोविज्ञान से परिचय (2.60 MB)",
            "L-1",
            "INTRODUCTION TO PSYCHOLOGY",
            "L-1",
            "-",
            "LG-1",
            "-",
            "WS-1",
            "WS-1"
          ],
          [
            "2. Methods of Psychology (1.45 MB)",
            "2. मनोविज्ञान की पदतियाँ (2.61 MB)",
            "L-2",
            "METHODS OF PSYCHOLOGY",
            "L-2",
            "-",
            "LG-2",
            "-",
            "WS-2",
            "WS 2"
          ],
          [
            "3. Individual Differences (1.41 MB)",
            "3. वयक्तिक भिन्नताएँ (2.64 MB)",
            "L-3",
            "INDIVIDUAL DIFFERENCES",
            "L-3 (Part-2)",
            "-",
            "LG-3",
            "-",
            "WS-3",
            "WS 3"
          ],
          [
            "Module 2: Basic Psychological Processess",
            "मॉड्यूल 2: मनोविज्ञान की मूलभूत प्रक्रियाएँ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "4. Learning (1.37 MB)",
            "4. सीखना (अधिगम) (2.66 MB)",
            "L-4",
            "LEARNING",
            "L-4",
            "-",
            "LG-4",
            "-",
            "WS-4",
            "WS 4"
          ],
          [
            "5. Sensory Processes: Attention and Perception (1.31 MB)",
            "5. संवादी प्रक्रियाएँ : अवधान और प्रत्यक्षीकरण (2.67 MB)",
            "L-5",
            "Psychilogy Sensory Processes SENSORY PROCESSES",
            "L-5 P-1 P-2",
            "-",
            "LG-5",
            "-",
            "WS-5",
            "WS 5"
          ],
          [
            "6. Memory (1.16 MB)",
            "6. स्मृति (2.68 MB)",
            "L-6",
            "MEMORY",
            "-",
            "-",
            "LG-6",
            "-",
            "WS-6",
            "WS 6"
          ],
          [
            "7. Thinking and Problem Solving (1.11 MB)",
            "7. चिंतन और समस्या समाधान (2.70 MB)",
            "L-7",
            "Thinking and Problem Solving",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "WS-7"
          ],
          [
            "8. Motivation and Emotion (1.05 MB)",
            "8. अभिप्रेरना (2.71 MB)",
            "L-8",
            "Lesson 8 : Motivation and Emotion",
            "-",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "WS-8"
          ],
          [
            "Module 3: Human Development",
            "मॉड्यूल 3: मानव विकास",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "9. Nature and Determinants of Development (1.02 MB)",
            "9. विकास की प्रकृति और इसके निर्धारक (2.72 MB)",
            "L-9",
            "NATURE AND DETERMINANTS Video",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "WS-9"
          ],
          [
            "10. Childhood (942 KB)",
            "10. बाल्यकाल (2.73 MB)",
            "L-10",
            "L 10 childhood Video",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "WS 10"
          ],
          [
            "11. Adolescence and Its Challenges (415 KB)",
            "11. किशोरोवस्था और इसकी चुनोतियाँ (2.73 MB)",
            "L-11",
            "Lesson 11 Adolescence And Its Challenges Video",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "12. Adulthood and Ageing (221 KB)",
            "12. प्रोढ़ता और बढ़ती आयु (2.74 MB)",
            "L-12",
            "Lesson 12 Adulthood and Aging Video",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "Module 4: Social Psychological Processes",
            "मॉड्यूल 4: सामाजिक मनोविज्ञानिक प्रक्रियाएँ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "13. Group and Leadership (1.50 MB)",
            "13. समूह और नेतृत्व (1.88 MB)",
            "L-13",
            "L 13 Group and leadership",
            "-",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "14. Communication (1.51 MB)",
            "14. संचार (1.89 MB)",
            "L-14",
            "L 14 Communication",
            "-",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Attitudes, Beliefs and Social Cognition (1.45 MB)",
            "15. अभिवृति, विश्वास और सामाजिक संज्ञान (1.91 MB)",
            "L-15",
            "Attitude",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Social and Educational Problem (1.38 MB)",
            "16. सामाजिक और शेक्षिक समस्याएँ (1.92 MB)",
            "L-16",
            "-",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "Module 5: Health and Well Being",
            "मॉड्यूल 5: स्वास्थ्य और सुख",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "17. Happiness and Well-being (1.33 MB)",
            "17. प्रसनता और सुख (1.93 MB)",
            "L-17",
            "-",
            "-",
            "-",
            "L G-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Mental Disorders and Their Treatment (1.18 MB)",
            "18. मनोविकार और उनका उपचार (1.93 MB)",
            "L-18",
            "-",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19. Mental Health and Hygiene (1.10 MB)",
            "19. मानसिक स्वस्थ्य और स्वच्छता (1.94 MB)",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "Module 6: Work Life and Environmental Concerns",
            "मॉड्यूल 6: कार्य-जीवन और पारिवेशिक चिन्ताएँ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "20. Aptitude, Interest and Job Requirements (1.05 MB)",
            "20. अभिवृति, रुचि और कार्य अपेक्षाएँ (1.95 MB)",
            "L-20",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21. Preparation for the Vocational Role (1.01 MB)",
            "21. व्यावसायिक भूमिका के लिए तैयारी (1.96 MB)",
            "L-21",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22. The World of Organizations (0.98 MB)",
            "22. संगठन का जगत (1.97 MB)",
            "L-22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "23. Environmental Stress (521 KB)",
            "23. परिवेशीय तनाव (1.97 MB)",
            "L-23",
            "-",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "Module 7: Yoga: A Way of Life",
            "मॉड्यूल 7: योग : जीवन का एक ढंग",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "24. Healthy Mind in Healthy Body (469 KB)",
            "24. स्वस्थ शरीर में स्वस्थ मन (1.98 MB)",
            "L-24",
            "-",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS-24"
          ],
          [
            "25. Sel-Development and Yoga (421 KB)",
            "25. आत्म-विकास और योग (1.99 MB)",
            "L-25",
            "-",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "26. Nurturing the Whole being: An Indian Perspective (360 KB)",
            "26. सम्पूर्ण अस्तित्व का पोषण : भारतीय दृष्टिकोण (2.00 MB)",
            "L-26",
            "-",
            "-",
            "-",
            "﻿﻿﻿ LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "27. Controlling and Disciplining the Mind (257 KB)",
            "27. मन का नियंत्रण और अनुशासन (2.02 MB)",
            "L-27",
            "-",
            "-",
            "-",
            "﻿﻿﻿ LG-27",
            "-",
            "WS-27",
            "WS-27"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-punjabi-medium",
    "title": "Punjabi Medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/punjabi-medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "210 - Punjabi",
        "213 - Social Science (Book -1)",
        "213 - Social Science (Book -2)",
        "214- Economics",
        "215 - Business Studies",
        "216 - Home Science (book-1)",
        "216 - Home Science (book-2)",
        "224 - Accountancy",
        "222- Psychology",
        "223- Indian Culture & Heritage",
        "Painting (225) in Punjabi medium"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-sanskrit-sahitya-248",
    "title": "Sanskrit Sahitya (248)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/sanskrit-sahitya-(248).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "English",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Sanskrit Sahitya Book 1 (3133 KB)",
            "Book-1",
            "Book-1",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sanskrit Sahitya Book 2 (3774 KB)",
            "Book-2",
            "Book-1 & 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "प्रथम पृष्ठ",
            "Prepages",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-1_सुभाषितानि- १",
            "पाठ-1",
            "L-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-2_सुभाषितानि- २",
            "पाठ-2",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-3_प्रहेलिकाः समस्याश्लोकाः च",
            "पाठ-3",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-4_वेतालपञ्चविंशतिः-१",
            "पाठ-4",
            "L-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-5_वेतालपञ्चविंशतिः-२",
            "पाठ-5",
            "L-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-6_शुकसप्ततिः",
            "पाठ-6",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-7_पञ्चतन्त्रम्",
            "पाठ-7",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-8_काव्यशास्त्रप्रवेशः-१",
            "पाठ-8",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-9_काव्यशास्त्रप्रवेशः-२",
            "पाठ-9",
            "L-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-10_काव्यशास्त्रप्रवेशः-३",
            "पाठ-10",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-11_काव्यप्रकाराः",
            "पाठ-11",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-12_राम-हनूमत्-संगमः",
            "पाठ-12",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-13_हनुमत्कृता रामलक्ष्मणप्रशंसा",
            "पाठ-13",
            "L-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-14_रामकृता हनुमत्प्रशंसा",
            "पाठ-14",
            "L-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-15_रामसुग्रीवयोः सख्यम्",
            "पाठ-15",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-16_कर्णस्य परितापः",
            "पाठ-16",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-17_अस्त्रस्य वृत्तान्तः",
            "पाठ-17",
            "L-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-18_कवचकुण्डलदानम्",
            "पाठ-18",
            "L-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-19_वनेचरस्य चरानुरूपं वचनम्",
            "पाठ-19",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-20_कपटस्य दुर्योधनस्य धर्माचरणम्",
            "पाठ-20",
            "L-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-21_शङ्कितस्य दुर्योधनस्य नीतिकौशलम्",
            "पाठ-21",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-22_युधिष्ठिरस्य प्रबोधः",
            "पाठ-22",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-sanskrit-vyakarana-246",
    "title": "Sanskrit Vyakarana (246)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/sanskrit-vyakarana-(246).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "- Sanskrit Vyakarana Book 1 (5133 KB)",
            "Book-1",
            "Book-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-1"
          ],
          [
            "Sanskrit Vyakarana Book 2 (3774 KB)",
            "Book-2",
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2"
          ],
          [
            "Sanskrit Vyakarana Book 3 (3774 KB)",
            "Book-3",
            "Book-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-3"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -1_व्याकरणपरिचयः",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -2_संज्ञाप्रकरणम् - १",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -3_संज्ञाप्रकरणम् - २",
            "-",
            "-",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -4_संज्ञाप्रकरणम् - ३",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -5_परिभाषाप्रकरणम्",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -6_अच्सन्धौ यण्-अयवायावादिसन्धिः",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -7_अच्सन्धौ एकादेशः प्रकृतिभाश्च",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -8_हल्सन्धौ रुत्व-श्चुत्वादिसन्धिः",
            "-",
            "-",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -9_हल्सन्धौ अनुस्वारसन्धिः विसर्गसन्धिश्च",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -10_अजन्तपुंलिङ्गे अदन्तशब्दरूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -11_अजन्तपुंलिङ्गे अदन्तशब्दानां सर्वनाम्नां च रूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -12_अजन्तपुंलिङ्गे इकारादिशब्दानां रूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -13_अजन्तस्त्रीलिङ्गे रमानदीशब्दरूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-14_अजन्तनपुंसकलिङ्गम्",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -15_हलन्तप्रकरणे लिह्-दुह् इत्यादिशब्दानां रूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -16_हलन्तप्रकरणे इदं राजनं इत्यादिशब्दानां रूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -17_हलन्तप्रकरणे तत् इत्यादिशब्दानां रूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -18_हलन्तप्रकरणे महत् इत्यादिशब्दानां रूपाणि",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -19_कारकसामान्यपरिचयः, प्रथमाकारकविभक्तिः",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -20_द्वितीयाकारकविभक्तिः -१",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -21_द्वितीयाकारकविभक्तिः - २",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -22_कारकविभक्तौ तृतीया, चतुर्थी च",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -23_कारकविभक्तौ पञ्चमी षष्ठी सप्तमी च",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -24_उपपदविभक्तौ द्वितीया, तृतीया, चतुर्थी, पञ्चमी च",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -25_उपपदविभक्तौ षष्ठी, सप्तमी च",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -26_कृत्यप्रकरणम्",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -27_पूर्वकृदन्तप्रकरणम्-१",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -28_पूर्वकृदन्तप्रकरणम्-२",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ -29_उत्तरकृदन्तप्रकरणम्",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Book-1"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Book-2"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Book-3"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-secondary-course-regional-language",
    "title": "Secondary_Course_Regional_language",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/secondary_course_regional_language.aspx",
    "paragraphs": [],
    "lists": [
      [
        "Bengali 203",
        "Marathi 204",
        "Telugu 205",
        "Urdu 206",
        "Gujrati 207",
        "Kannada 208",
        "Sanskrit 209",
        "Punjabi 210",
        "Assamese 228",
        "Nepali 231",
        "Malayalam 232",
        "Odia 233",
        "Arabic 235",
        "Persian 236",
        "Tamil 237"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-secondary-urdu-medium",
    "title": "Secondary_urdu_medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/secondary_urdu_medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "206 - Urdu",
        "211-Mathematics",
        "212 - Science & Technology",
        "213-Social Science",
        "214 - Economics",
        "215 - Business Studies",
        "216 - Home Science",
        "222 - Psychology",
        "223 - Indian Culture in Heritage",
        "224- Accountancy",
        "229 - Data Entry Operations"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-sindhi-238",
    "title": "Sindhi (238)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/sindhi-(238).aspx",
    "paragraphs": [
      "Tutor Mark",
      "Assignment",
      "Part-1",
      "Part-2"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sindhi (238)",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-"
          ],
          [
            "Lesson -1",
            "",
            "-",
            "-",
            "LG-1",
            "WS-1"
          ],
          [
            "Lesson -2",
            "",
            "-",
            "-",
            "LG-2",
            "WS-2"
          ],
          [
            "Lesson -3",
            "",
            "-",
            "-",
            "LG-3",
            "WS-3"
          ],
          [
            "Lesson -4",
            "",
            "-",
            "-",
            "LG-4",
            "WS-4"
          ],
          [
            "Lesson -5",
            "",
            "-",
            "-",
            "LG-5",
            "WS-5"
          ],
          [
            "Lesson -6",
            "",
            "-",
            "-",
            "LG-6",
            "WS-6"
          ],
          [
            "Lesson -7",
            "",
            "-",
            "-",
            "LG-7",
            "WS-7"
          ],
          [
            "Lesson -8",
            "",
            "-",
            "-",
            "LG-8",
            "WS-8"
          ],
          [
            "Lesson -9",
            "Part-1 Part-2",
            "-",
            "-",
            "LG-9",
            "WS-9"
          ],
          [
            "Lesson -10",
            "",
            "-",
            "-",
            "LG-10",
            "WS-10"
          ],
          [
            "Lesson -11",
            "",
            "-",
            "-",
            "LG-11",
            "WS-11"
          ],
          [
            "Lesson -12",
            "",
            "-",
            "-",
            "LG-12",
            "WS-12"
          ],
          [
            "Lesson -13",
            "",
            "-",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "Lesson -14",
            "",
            "-",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "Lesson-15",
            "",
            "-",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "Lesson-16",
            "",
            "-",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "Lesson-17",
            "",
            "-",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "Lesson-18",
            "",
            "-",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "Lesson-19",
            "-",
            "-",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "Lesson -20",
            "-",
            "-",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "Lesson -21",
            "-",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-tamil-medium",
    "title": "tamil_medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/tamil_medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "211 - Mathematics",
        "212 - Science & Technology",
        "213 - Social Science",
        "214 - Economics",
        "215 - Business Studies",
        "216 - Home Science",
        "222 - Psychology",
        "223 - Indian Culture in Heritage",
        "224- Accountancy",
        "225 - Painting",
        "229 - Data Entry Operation"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-telugu-medium",
    "title": "Telugu_Medium",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/telugu_medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "211 - Mathematics",
        "212 - Science & Technology",
        "213 - Social Science",
        "214 - Economics",
        "215 - Business Studies",
        "216 - Home Science",
        "222 - Psychology",
        "223 - Indian Culture in Heritage",
        "229 - Data Entry Opertions"
      ]
    ],
    "tables": []
  },
  {
    "slug": "secondary-courses-urdu-206",
    "title": "Urdu (206)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/urdu-(206).aspx",
    "paragraphs": [
      "Book 2"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Book 1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "- Chapter 1",
            "-",
            "-",
            "-",
            "L-1",
            "WS- 1"
          ],
          [
            "- Chapter 2",
            "-",
            "-",
            "-",
            "L-2",
            "WS- 2"
          ],
          [
            "- Chapter 3",
            "-",
            "-",
            "-",
            "L-3",
            "WS 3"
          ],
          [
            "- Chapter 4",
            "-",
            "-",
            "-",
            "L-4",
            "WS-4"
          ],
          [
            "- Chapter 5",
            "-",
            "-",
            "-",
            "L-5",
            "WS-5"
          ],
          [
            "- Chapter 6",
            "-",
            "-",
            "-",
            "L-6",
            "WS-6"
          ],
          [
            "Chapter 7",
            "-",
            "-",
            "-",
            "L-7",
            "WS-7"
          ],
          [
            "- Chapter 8",
            "-",
            "-",
            "-",
            "L-8",
            "WS-8"
          ],
          [
            "- Chapter 9",
            "-",
            "-",
            "-",
            "L-9",
            "WS-9"
          ],
          [
            "- Chapter 10",
            "-",
            "-",
            "-",
            "L-10",
            "WS-10"
          ],
          [
            "- Chapter 11",
            "-",
            "-",
            "-",
            "L-11",
            "WS-11"
          ],
          [
            "- Chapter 12",
            "-",
            "-",
            "-",
            "L-12",
            "WS-12"
          ],
          [
            "Chapter 13",
            "-",
            "-",
            "-",
            "L-13",
            "WS-13"
          ],
          [
            "Chapter 14",
            "-",
            "-",
            "-",
            "L-14",
            "WS-14"
          ],
          [
            "Chapter 15",
            "-",
            "-",
            "-",
            "L-15",
            "WS-15"
          ],
          [
            "Book 2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter 16",
            "-",
            "-",
            "-",
            "L-16",
            "WS-16"
          ],
          [
            "Chapter 17",
            "-",
            "-",
            "-",
            "L-17",
            "WS-17"
          ],
          [
            "Chapter 18",
            "-",
            "-",
            "-",
            "L-18",
            "WS-18"
          ],
          [
            "Chapter 19",
            "-",
            "-",
            "-",
            "L-19",
            "WS-19"
          ],
          [
            "Chapter 20",
            "-",
            "-",
            "-",
            "L-20",
            "WS-20"
          ],
          [
            "Chapter 21",
            "-",
            "-",
            "-",
            "L-21",
            "WS-21"
          ],
          [
            "Chapter 22",
            "-",
            "-",
            "-",
            "L-22",
            "WS-22"
          ],
          [
            "Chapter 23",
            "-",
            "-",
            "-",
            "L-23",
            "WS-23"
          ],
          [
            "Chapter 24",
            "-",
            "-",
            "-",
            "L-24",
            "WS-24"
          ],
          [
            "Chapter 25",
            "-",
            "-",
            "-",
            "L-25",
            "WS-25"
          ],
          [
            "Chapter 26",
            "-",
            "-",
            "-",
            "L-26",
            "WS-26"
          ],
          [
            "Chapter 27",
            "-",
            "-",
            "-",
            "L-27",
            "WS-27"
          ],
          [
            "Chapter 28",
            "-",
            "-",
            "-",
            "L-28",
            "WS-28"
          ],
          [
            "Chapter 29",
            "-",
            "-",
            "-",
            "L-29",
            "WS-29"
          ],
          [
            "Chapter 30",
            "-",
            "-",
            "-",
            "L-30",
            "WS-30"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "L-17",
            "WS-17"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-veda-adhyayan-245",
    "title": "Veda Adhyayan (245)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/veda-adhyayan-(245).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Veda Adhyayan Book 1 (4774 KB)",
            "Book-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Veda Adhyayan Book 2 (4774 KB)",
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-1 वेदविषयप्रवेशः",
            "L-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-2_वेदानां कालः, पाठप्रकाराः,मन्त्राणां च ऋषिच्छन्दोदेवताविनियोगाः",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-3_वेदभाष्यकाराः",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-4_वेदभाष्यपद्धतिः",
            "L-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-5 वैदिकाख्यानं, दार्शनिकानां नये वेदविमर्शः च",
            "L-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-6 वैदिकयागाः",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-7_वैदिकदेवता",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-8_सूर्यसूक्तं संज्ञानसूक्तं च",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-9 पूषन्-सूक्तम् उषस्सूक्तं च",
            "L-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-10_वरुणसूक्तम्",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- पाठ-11 यमसूक्तम्",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-12 शुनःशेपोपाख्यानम्- १",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-13 शुनःशेपोपाख्यानम् - २",
            "L-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-14_ शुनःशेपोपाख्यानम्- ३",
            "L-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-15 विश्वामित्रनदीसंवादः",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-16 अष्टाध्याय्याः प्रथमद्वितीयौ (१-२) अध्यायौ",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-17_अष्टाध्याय्याः तृतीयः (३) अध्यायः",
            "L-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-18 अष्टाध्याय्याः तृतीयचतुर्थौ (३,४) अध्यायौ",
            "L-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-19 अष्टाध्याय्याः चतुर्थः (४) अध्यायः",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-20 अष्टाध्याय्याः पञ्चमषष्ठौ (५,६) अध्यायौ",
            "L-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-21 अष्टाध्याय्याः षष्ठसप्तमौ (६, ७) अध्यायौ",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-22 अष्टाध्याय्याः सप्तमः (७) अध्यायः",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-23_ अष्टाध्याय्याः अष्टमः (८) अध्यायः- १",
            "L-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "पाठ-24_ अष्टाध्याय्याः अष्टमः (८) अध्यायः- २",
            "L-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "secondary-courses-warehouse-principles-inventory-management-259",
    "title": "Warehouse Principles & Inventory Management (259)",
    "category": "Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/secondary-courses/warehouse-principles-inventory-management-(259).aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Curriculum",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Book-1 (Cover Page )",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1 (Basic Concepts of Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2 (Warehouse: An Opportunity to Development)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3 (Types of Warehouses)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4 (Warehouse Organization Structure -Roles and Responsibilities)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5 (Functions of Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6 (Benefits and Drawbacks of Using Warehouses)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-7 (Process Involved in Shipment of Goods)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-8 (Procedure for Arranging Freight)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-9 (Put Away of Goods)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10 (The Safety Rules In A Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-11 (Cargo-Procedure)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-12 (Familiarisation with the Industry)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13 (5S Concept on the Shop Floor)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-14 (Inventory - An Introuduction )",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-15 (Types of Inventory)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-16 (Meaning of Supply and Demand)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-17 (Importance of Inventory Management)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-18 (Inventory Management Techniques)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-19 (Factors Determining Distribution Process in Logistics)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-20 (Cost-Effectiveness of Transportation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-21 (Warehouse Automation, Optimization)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-22 (ERP Used In WMS)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-23 (Career Opportunities In Logistics)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper & Marking Scheme",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Vaidik Information",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses",
    "title": "Sr. Secondary Courses",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses.aspx",
    "paragraphs": [
      "General Instructions for Worksheet",
      "CURRICULA 2020 OF SR.SECONDARY COURSE",
      "Syllabus Bifurcation, Sample Question Paper, Marking Scheme & QPD of Sr. Secondary Course",
      "YouTube Link (Sign Language)",
      "Business Studies (319)-New (effective from session: 2023-24)",
      "Psychology (328)-New (effective from session: 2023-24)",
      "Inventory Management (378) (Only For Logistic Sector Skill Project Learners)",
      "Basics of Transportation (379) (Only For Logistic Sector Skill Project Learners)",
      "Krishi : Production, Processing and Marketing (383)",
      "Entrepreneurship (349)",
      "This course is designed for those who have passed the Secondary Course (Xth standard or equivalent examination) from any recognised examination board and would like to continue their education towards a Senior Secondary (XII) Certification.",
      "Group A: For Senior Secondary Course, the languages offered are Hindi, English, Urdu,Sanskrit, Bengali, Tamil,Odia and Punjabi",
      "Other Group: The subjects offered at Senior Secondary level include Mathematics, Physics, Chemistry, Biology, History, Geography, Political Science, Economics, Business Studies, Accountancy, Psychology, Computer Science, Sociology, Painting, Environmental Sc.,Mass Communication, Data Entry Operations, Introduction to Law and Library and Information Sc.",
      "A minimum of five subjects including atleast one language or atmost 2 languages are compulsary for Certification."
    ],
    "lists": [
      [
        "Note : If the files are open in the Google Chrome then go to about:plugins and disable Chrome PDF Viewer, if it is open other than Chrome then directly one can see the Hyperlinks",
        "भारतीय ज्ञान परंपरा (345-348)"
      ],
      [
        "Regional Languages Course Material"
      ],
      [
        "Odia Medium",
        "Gujarati Medium",
        "Bengali Medium",
        "Urdu Medium"
      ],
      [
        "Tutor Marked Assignments (TMA)",
        "Syllabus, Sample Paper & Marking Scheme (Senior Secondary)",
        "Question Paper of Previous Examination"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "CURRICULA 2020 OF SR.SECONDARY COURSE Syllabus Bifurcation, Sample Question Paper, Marking Scheme & QPD of Sr. Secondary Course",
            "NIOS LIVE Video"
          ],
          [
            "Topic/PDF files",
            "Video Links",
            "YouTube Link (Sign Language)"
          ],
          [
            "Hindi (301)-New (effective from session: 2023-24)",
            "(Old)",
            "(Old)"
          ],
          [
            "English (302)-Old English (302)-New (effective from session: 2025-26)",
            "",
            ""
          ],
          [
            "Bengali (303)",
            "-",
            "-"
          ],
          [
            "Odia (305)",
            "-",
            "-"
          ],
          [
            "Tamil (304)",
            "-",
            "-"
          ],
          [
            "Urdu (306)",
            "-",
            "-"
          ],
          [
            "Sanskrit (309)",
            "",
            "-"
          ],
          [
            "Punjabi (310)",
            "-",
            "-"
          ],
          [
            "Mathematics (311)",
            "",
            "-"
          ],
          [
            "Physics (312)",
            "",
            "-"
          ],
          [
            "Chemistry (313)",
            "",
            "-"
          ],
          [
            "Biology (314)",
            "",
            "-"
          ],
          [
            "History (315)",
            "-",
            "-"
          ],
          [
            "Geography (316)-New (effective from session: 2023-24)",
            "(Old)",
            "-"
          ],
          [
            "Political Science (317)",
            "-",
            "-"
          ],
          [
            "Economics (318)",
            "",
            "-"
          ],
          [
            "Business Studies (319)-New (effective from session: 2023-24)",
            "-",
            "-"
          ],
          [
            "Accountancy (320)",
            "-",
            "-"
          ],
          [
            "Home Science (321)",
            "",
            "-"
          ],
          [
            "Psychology (328)-New (effective from session: 2023-24)",
            "",
            "-"
          ],
          [
            "Computer Science (330)",
            "",
            "-"
          ],
          [
            "Sociology (331)",
            "",
            "-"
          ],
          [
            "Painting (332)-New (effective from session: 2023-24)",
            "-",
            "-"
          ],
          [
            "Mass Communications (335)",
            "-",
            "-"
          ],
          [
            "Data Entry Operations (336)",
            "-",
            "-"
          ],
          [
            "Environmental Science (333)",
            "",
            "-"
          ],
          [
            "Tourism (337)",
            "-",
            "-"
          ],
          [
            "Introduction to Law (338)",
            "",
            "-"
          ],
          [
            "Library & Information Science (339)",
            "",
            "-"
          ],
          [
            "Arabic (341)",
            "-",
            "-"
          ],
          [
            "--",
            "-",
            "-"
          ],
          [
            "PERSIAN (342)",
            "-",
            "-"
          ],
          [
            "Malayalam (343)",
            "-",
            "-"
          ],
          [
            "SINDHI (344)",
            "-",
            "-"
          ],
          [
            "Veda Adhyayan (345)",
            "-",
            "-"
          ],
          [
            "Sanskrit Vyakarana (346)",
            "-",
            "-"
          ],
          [
            "Bharatiya Darshan (347)",
            "-",
            "-"
          ],
          [
            "Sanskrit Sahitya (348)",
            "-",
            "-"
          ],
          [
            "Employability (350)",
            "-",
            "-"
          ],
          [
            "Military History (375)",
            "",
            "-"
          ],
          [
            "Military Studies (374)",
            "",
            "-"
          ],
          [
            "Physical Education (373)",
            "",
            "-"
          ],
          [
            "Early Childhood Care And Education (376)",
            "",
            "-"
          ],
          [
            "Natyakala (385)",
            "-"
          ],
          [
            "Transportation and Warehouse Management (377) (Only For Logistic Sector Skill Project Learners)",
            "-"
          ],
          [
            "Inventory Management (378) (Only For Logistic Sector Skill Project Learners)",
            "-"
          ],
          [
            "Basics of Transportation (379) (Only For Logistic Sector Skill Project Learners)",
            "-"
          ],
          [
            "Bhoti Language (380)",
            "-"
          ],
          [
            "Bodh Darshan (381)",
            "-"
          ],
          [
            "Krishi : Production, Processing and Marketing (383)",
            "-"
          ],
          [
            "Entrepreneurship (349)",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-accountancy-320",
    "title": "Accountancy (320)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Accountancy-(320).aspx",
    "paragraphs": [
      "L-13 (part1)",
      "L-13 (part2)"
    ],
    "lists": [
      [
        "Book 2 (Eng. Medium) (5.69 MB)",
        "Book 3 (Eng. Medium) (15.98 MB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 (Eng. Medium) (5.05 MB)",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book 2 (Eng. Medium) (5.69 MB) Book 3 (Eng. Medium) (15.98 MB)",
            "पुस्तक-2 पुस्तक-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Accounting - An Introduction",
            "Lesson 1",
            "Lesson 1 Part 1 Accounting - An Introduction",
            "L-1",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "-",
            "-",
            "- Lesson 1 Part 2 Accounting Terms",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "2. Accounting Concepts",
            "Lesson 2",
            "- Lesson 2 Accounting Concepts",
            "L.2",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "3. Accounting Conventions and Standards",
            "Lesson 3",
            "- Lesson 3 Accounting Conventions",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "4. Accounting for Business Transactions",
            "Lesson 4",
            "- Lesson 4 Accounting for Business Transactions Part 1",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "-",
            "-",
            "- Lesson 4 Accounting for Business Transactions Part 2 Rules of Accounting",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "- Lesson 4 Accounting for Business Transactions Part 3 Accounting Equation",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "5. Journal",
            "Lesson 5",
            "- Lesson 5 Journal",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "6. Ledger",
            "Lesson 6",
            "-",
            "L-6",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "7. Cash Book",
            "Lesson 7",
            "- Lesson 7 Cash Book Part 2",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "WS 7"
          ],
          [
            "8. Special Purpose Books",
            "Lesson 8",
            "- Lesson 8 Special Purpose Books Part 1",
            "-",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "WS 8"
          ],
          [
            "-",
            "-",
            "- Lesson 8 Special Purpose Books Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "9. Trial Balance",
            "Lesson 9",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "WS 9"
          ],
          [
            "10. Bank Reconciliation Statement",
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "WS 10"
          ],
          [
            "11. Bills of Exchange",
            "Lesson 11",
            "-",
            "-",
            "-",
            "LG-11",
            "-",
            "-",
            "WS-11"
          ],
          [
            "12. Errors and their Rectification",
            "Lesson 12",
            "- Lesson- 12 Errors and their rectification",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "13. Computer and Computerised Accounting System",
            "Lesson 13",
            "- Lesson -13 computer and computerised accounting system",
            "L-13 (part1) L-13 (part2)",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "14. Depreciation",
            "Lesson 14",
            "- Lesson 14 Depreciation Part 1",
            "L-14",
            "-",
            "LG-14",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "- Lesson 14 Depreciation Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "15. Provision and Reserves",
            "Lesson 15",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Financial Statements - An Introduction",
            "Lesson 16",
            "-",
            "L-16",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Financial Statements - I",
            "Lesson 17",
            "- Lesson -17 financial statement analysis part 1",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Financial Statements II",
            "Lesson 18",
            "- Lesson 18 Financial Statement Part 2",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19. Not for Profit Organisations - An Introduction",
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20. Financial Statements (Not for Profit Organisations)",
            "Lesson 20",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21. Accounts From Incomplete Records",
            "Lesson 21",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Partnership - An Introduction",
            "Lesson 22",
            "-",
            "L-22",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "Ws-22"
          ],
          [
            "23. Admission of a Partner",
            "Lesson 23",
            "-",
            "L-23",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "24. Retirement and Death of a Partner",
            "Lesson 24",
            "-",
            "-",
            "-",
            "LG-24",
            "-",
            "-",
            "-"
          ],
          [
            "25. Dissolution of a partnership firm",
            "Lesson 25",
            "-",
            "-",
            "-",
            "LG_25",
            "-",
            "-",
            "WS-25"
          ],
          [
            "26. Company - An Introduction",
            "Lesson 26",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "-",
            "WS-26"
          ],
          [
            "27. Issue of Shares",
            "Lesson 27",
            "-",
            "L-27",
            "-",
            "LG-27",
            "-",
            "-",
            "WS-27"
          ],
          [
            "28. Forfeiture of Shares",
            "Lesson 28",
            "-",
            "-",
            "-",
            "LG-28",
            "-",
            "-",
            "WS-28"
          ],
          [
            "29. Reissue of Forfeited Shares",
            "Lesson 29",
            "- Lesson - 29 : Reissue of forfeited Shares",
            "L-29",
            "-",
            "LG-29",
            "-",
            "-",
            "WS-29"
          ],
          [
            "30. Issue of Debentures",
            "Lesson 30",
            "-",
            "-",
            "-",
            "LG-30",
            "-",
            "-",
            "WS-30"
          ],
          [
            "31. Financial Statements Analysis-An Introduction",
            "Lesson 31",
            "-",
            "-",
            "-",
            "LG-31",
            "-",
            "-",
            "WS-31"
          ],
          [
            "32. Accounting Ratios-I",
            "Lesson 32",
            "-",
            "-",
            "-",
            "LG-32",
            "-",
            "-",
            "Ws-32"
          ],
          [
            "33. Accounting Ratios-II",
            "Lesson 33",
            "-",
            "-",
            "-",
            "LG-33",
            "-",
            "-",
            "WS-33"
          ],
          [
            "34. Cash Flow Statement",
            "Lesson 34",
            "-",
            "-",
            "-",
            "LG-34",
            "-",
            "-",
            "WS-34"
          ],
          [
            "35. Electronic Spread Sheet",
            "Lesson 35",
            "-",
            "-",
            "-",
            "LG-35",
            "-",
            "-",
            "WS-35"
          ],
          [
            "36. Use of Spread-sheet in Business Application",
            "Lesson 36",
            "-",
            "-",
            "-",
            "LG-36",
            "-",
            "-",
            "WS-36"
          ],
          [
            "37. Graphs and Charts for Business",
            "Lesson 37",
            "-",
            "-",
            "-",
            "LG-37",
            "-",
            "-",
            "WS-37"
          ],
          [
            "38. Database Management System for Accounting",
            "Lesson 38",
            "-",
            "-",
            "-",
            "LG-38",
            "-",
            "-",
            "WS-38"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-bengali-303",
    "title": "Bengali (303)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Bengali-(303).aspx",
    "paragraphs": [
      "Please, follow the links below for details:"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide Begali",
            "Worksheet Begali"
          ],
          [
            "Syllabus",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-"
          ],
          [
            "Book 1 (4.8 MB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 2 (3.5 MB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 3 (2.7 MB)",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 27",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 28",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 29",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 30",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 31",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 32",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 33",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 34",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 35",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-biology-314",
    "title": "Biology (314)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Biology-(314).aspx",
    "paragraphs": [
      "Book-1﻿",
      "Book-2﻿",
      "Lab Manual",
      "पुस्तक -1﻿",
      "पुस्तक -2﻿",
      "लैब मैनुअल",
      "Curriculum (651 KB)",
      "First Page",
      "-",
      "-",
      "-",
      "-",
      "-",
      "L.1 (part1)",
      "L.1 (part2)",
      "WS 1",
      "Kingdom Monera,Protista & Fungi-II (Sr . Secondary) L-2",
      "part 02 lession 02",
      "part 01 lession 02",
      "Lesson 3 Kingdoms Animalia",
      "Lesson 3 Kingdoms Plantae",
      "L.3 (Part 1)",
      "L3 (Part 2 )",
      "Lesson 8 Absorption , Transport and Water Loss in Plants Part 1",
      "Lesson 8 - Absorption, Transport and Water Loss in Plants Part 2",
      "Lesson 13 Nutrition and Digestion Part 01",
      "Lesson 13 Nutrition and Digestion Part 02",
      "Lesson 17 Coordination Through Hormones - The Endocrine System",
      "Lesson 17 Nervous System",
      "Lesson 21 Reproduction and Population Control Part 01",
      "Lesson 21 Reproduction and Population Control Part 02",
      "LESSON 22 PRINCIPLES OF GENETICS PART 1",
      "LESSON 22 PRINCIPLES OF GENETICS PART 2",
      "LESSON 22 PRINCIPLES OF GENETICS PART 3",
      "Principal of Genetics (Heredity of Variations)",
      "Lesson 23 Molecular Inheritance and Gene Expression Part 1",
      "Lesson 23 Molecular Inheritance and Gene Expression Part 2",
      "Lesson 24 Genetics and Society Part 1",
      "Lesson 24 Genetics and Society Part 2",
      "Natural Resources Conservation",
      "Lesson 25 Principles of Ecology Part 1",
      "Lesson 25 Principles of Ecology Part 2",
      "Principales of inheritance and variation (Sr.Secondary)L-25",
      "1. L-26 (part1)",
      "2. L-26 (part2)",
      "Lesson 28 Nutrition and Health Part 2",
      "-",
      "1. L-29 (Part -1)",
      "2. L-29 (Part-2 )"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1﻿ Book-2﻿ Lab Manual",
            "पुस्तक -1﻿ पुस्तक -2﻿ लैब मैनुअल",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Curriculum (651 KB) First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 1",
            "पाठ्यक्रम 1 : विविधता तथा जीवन का विकास",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson : 1 Origin and Evolution of Life and Introduction to Classification (635 KB)",
            "पाठ 1. जीवन कि उत्पत्ति एवं विकास और वर्गिकरण से परिचय (1.00 MB)",
            "Origin and evolution of life lession 1",
            "L.1 (part1) L.1 (part2)",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "Lesson : 2 The Kingdom Monera, Protoctista and Fungi (634 KB)",
            "पाठ 2. जगत मोनेरा, व फंजाई (857 KB)",
            "Kingdom Monera,Protista & Fungi-II (Sr . Secondary) L-2 part 02 lession 02 part 01 lession 02",
            "L.2",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "Lesson : 3 Kingdom Plantae and Animalia (630 KB)",
            "पाठ 3. पादप जगत (प्लांटी) और प्राणी जगत (ऐनिमैली)(857 KB)",
            "Lesson 3 Kingdoms Animalia Lesson 3 Kingdoms Plantae",
            "L.3 (Part 1) L3 (Part 2 )",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "Lesson 4. Cell Structure and Function (630 KB)",
            "पाठ 4. कोशिका संरचना एवं कार्य(857 KB)",
            "Lesson 4 Cell and Cell Types",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "Lesson 5 : Tissues and other Level of Organization (630 KB)",
            "पाठ 5. ऊतक तथा संघटना के अन्य स्तर(857 KB)",
            "-",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "Module 2",
            "पाठ्यक्रम 2 : पादप तथा जीवो के प्रकार एवं प्रकार्य",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6. Root system (634 KB)",
            "पाठ 6. मूल तत्र (657 KB)",
            "Lesson 6 Root System",
            "L-6",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "Lesson 7. Shoot system (638 KB)",
            "पाठ 7. प्ररोह तत्र (657 KB)",
            "Lesson 7 Shoot System - II Lesson 7 Shoot System-I",
            "-",
            "-",
            "LG-7",
            "-",
            "WS 7",
            "WS-7"
          ],
          [
            "Lesson 8. Absorption, Transport and Water Loss in Plants (638 KB)",
            "पाठ 8. पोधों मै अवशोषण, परिवहन और जल क्षय (वाष्पोत्सर्जन) (657 KB)",
            "Lesson 8 Absorption , Transport and Water Loss in Plants Part 1 Lesson 8 - Absorption, Transport and Water Loss in Plants Part 2",
            "-",
            "-",
            "LG-8",
            "-",
            "WS 8",
            "WS-8"
          ],
          [
            "Lesson 9. Nutrition in plants - Mineral Nutrition (640 KB)",
            "पाठ 9. पादपों मै पोषण - खनिज पोषण (657 KB)",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS 9",
            "WS-9"
          ],
          [
            "Lesson 10. Nitrogen Metabolism (640 KB)",
            "पाठ 10. नाइट्रोजन उपापचय (657 KB)",
            "Lesson 10 Nitrogen Metabolism",
            "-",
            "-",
            "LG-10",
            "-",
            "WS 10",
            "WS-10"
          ],
          [
            "Lesson 11. Photosynthesis (640 KB)",
            "पाठ 11. प्रकाश संशलेषण (657 KB)",
            "-",
            "-",
            "-",
            "LG-11",
            "-",
            "-",
            "WS-11"
          ],
          [
            "Lesson 12. Respiration in Plants (648 KB)",
            "पाठ 12. पादपों मै श्वसन (657 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-12"
          ],
          [
            "Lesson 13. Nutrition and Digestion (648 KB)",
            "पाठ 13. पोषण और पाचन (657 KB)",
            "Lesson 13 Nutrition and Digestion Part 01 Lesson 13 Nutrition and Digestion Part 02 Respiration Part-II (Sr. Secondary)",
            "-",
            "-",
            "LG-13",
            "-",
            "-",
            "WS-13"
          ],
          [
            "Lesson 14. Respiration and Elimination of Nitrogenous Wastes (648 KB)",
            "पाठ 14. श्वसन और नाइट्रोजन अपशिष्ट पदार्थो का निष्कासन (657 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "Lesson 15. Circulation of Body Fluids (648 KB)",
            "पाठ 15. देह - तरल पदार्थो का परिसंचरण (657 KB)",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "-",
            "WS-15"
          ],
          [
            "Lesson 16. Locomotion and Movement (648 KB)",
            "पाठ 16. संचलन एवं गति (657 KB)",
            "Lesson 16 Locomotion and Movement",
            "-",
            "-",
            "LG-16",
            "-",
            "-",
            "WS-16"
          ],
          [
            "Lesson 17. Coordination and Control - The Nervous and Endocrine Systems (648 KB)",
            "पाठ 17. समन्वय और नियंत्रण : तंत्रिका-तंत्र और अंत:स्रावी तंत्र (657 KB)",
            "Lesson 17 Coordination Through Hormones - The Endocrine System Lesson 17 Nervous System",
            "-",
            "-",
            "LG-17",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18. Homeostasis: The Steady State (648 KB)",
            "पाठ 18. समस्थापन: स्थायी अवस्था (657 KB)",
            "-",
            "L-18",
            "-",
            "LG-18",
            "-",
            "-",
            "WS-18"
          ],
          [
            "Module 3",
            "पाठ्यक्रम 3 : जनन एवं आनुवंशिकी",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19. Reproduction in Plants (648 KB)",
            "पाठ 19. पादपो में जनन (657 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-19"
          ],
          [
            "Lesson 20 :Growth and Development in Plants (648 KB)",
            "पाठ 20. पोधे में वृद्धि और परिवर्धन(657 KB)",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "-",
            "WS-20"
          ],
          [
            "Lesson 21 Reproduction and Population Control (648 KB)",
            "पाठ 21. जनन व जनसंख्या नियंत्रण(657 KB)",
            "Lesson 21 Reproduction and Population Control Part 01 Lesson 21 Reproduction and Population Control Part 02",
            "-",
            "-",
            "LG-21",
            "-",
            "-",
            "WS-21"
          ],
          [
            "Lesson 22: Principles of Genetics (648 KB)",
            "पाठ 22. आनुवंशिकी के सिद्धांत(657 KB)",
            "LESSON 22 PRINCIPLES OF GENETICS PART 1 LESSON 22 PRINCIPLES OF GENETICS PART 2 LESSON 22 PRINCIPLES OF GENETICS PART 3 Principal of Genetics (Heredity of Variations)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-22"
          ],
          [
            "Lesson 23 : Molecular Inheritance and Gene Expression (648 KB)",
            "पाठ 23. वंशागति एवं जीन अभिव्यक्ति(657 KB)",
            "Lesson 23 Molecular Inheritance and Gene Expression Part 1 Lesson 23 Molecular Inheritance and Gene Expression Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-23"
          ],
          [
            "Lesson 24: Genetics and Society (648 KB)",
            "पाठ 24. आनुवंशिकी तथा समाज(657 KB)",
            "Lesson 24 Genetics and Society Part 1 Lesson 24 Genetics and Society Part 2",
            "-",
            "-",
            "LG-24",
            "-",
            "-",
            "WS-24"
          ],
          [
            "Module 4",
            "पाठ्यक्र्म 4 : पर्यावरण एवं स्वास्थ्य",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25: Principles of Ecology (648 KB)",
            "पाठ 25. पारिस्थितिकी के नियम(657 KB)",
            "Natural Resources Conservation Lesson 25 Principles of Ecology Part 1 Lesson 25 Principles of Ecology Part 2 Principales of inheritance and variation (Sr.Secondary)L-25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-25"
          ],
          [
            "Lesson 26: Conservation and Use of Natural Resources (648 KB)",
            "पाठ 26. प्राकर्तिक संसाधनो का प्रयोग एवं संरक्षण (657 KB)",
            "Lesson 26 Natural Resources Convention - II",
            "1. L-26 (part1) 2. L-26 (part2)",
            "-",
            "LG-26",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 27: Pollution (648 KB)",
            "पाठ 27. प्रदूषण(657 KB)",
            "Lesson 27 Pollution Part 1",
            "L-27",
            "-",
            "LG-27",
            "-",
            "-",
            "WS-27"
          ],
          [
            "Lesson 28: Nutrition and Health (648 KB)",
            "पाठ 28. पोषण और स्वास्थ्य(657 KB)",
            "Lesson 28 Nutrition and Health Part 1 Lesson 28 Nutrition and Health Part 2",
            "-",
            "-",
            "LG-28",
            "-",
            "-",
            "WS-28"
          ],
          [
            "Lesson 29: Some Common Human Diseases (648 KB)",
            "पाठ 29. कुछ सामान्य मानव रोग(657 KB)",
            "Lesson -29 : Some Common Diseases",
            "1. L-29 (Part -1) 2. L-29 (Part-2 )",
            "-",
            "LG-29",
            "-",
            "-",
            "WS-29"
          ],
          [
            "Module 5",
            "पाठ्यक्रम 5 जीव विज्ञान के उभरते क्षेत्र",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 30: Biotechnology (648 KB)",
            "पाठ 30. जैवप्रोद्योगिकी(657 KB)",
            "Lesson 30 BIOTECHNOLOGY",
            "-",
            "-",
            "LG-30",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 31: Immunobiology: An Introduction (648 KB)",
            "पाठ 31. प्रतिरक्षा जैविकी :एक परिचय(657 KB)",
            "-",
            "-",
            "-",
            "LG-31",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Manual (2412 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-chemistry-313",
    "title": "Chemistry (313)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Chemistry-(313).aspx",
    "paragraphs": [
      "Chemistry (313)",
      "L-1",
      "L-6(P-1)",
      "L-6(P-2)",
      "L-6(P-3)",
      "Part-1",
      "Part-2",
      "1. Determination of EMF of a Cell",
      "2. Determination of concentration of KMnO₄ solution",
      "1. Kinetics Study on the Reaction between Iodide Ions and Hydrogen Peroxide.",
      "2. Kinetics Study on the Reaction between Potassium iodate and Sodium Sulphite.",
      "3. Kinetics Study on the Reaction between Sodium Thiosulphate and Hydrochloric Acid",
      "L-19 (part1)",
      "L-23 (1)",
      "L-23 (2)",
      "L-23 (3)",
      "1. Qualitative Analysis of Oils and Fats",
      "2. Qualitative Analysis of Proteins",
      "3. Paper Chromatography",
      "4. Qualitative Analysis of Carbohydrates"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "Online",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "Practicals",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 (Eng. Medium) (5.05 MB)",
            "Book 1 (Hindi Medium) (15.98 MB)",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "-",
            "Book 2 (Hindi Medium) (6.54 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 2 (Eng. Medium) (5.69 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lab Manual (Eng. Medium) (2.69 MB)",
            "Lab Manual (Hindi Medium) (1.69 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Atoms, Molecules and Chemical Arithmetic",
            "1. परमाणु, अणु और रासायनिक अंकगणित",
            "-",
            "L-1",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS-1"
          ],
          [
            "2. Atomic Structure",
            "2. परमाण्विक संरचना",
            "Part-1 Part-2 Part-3",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS-2"
          ],
          [
            "3. Periodic Table and Periodicity in Properties",
            "3. आवर्त सारणी और परमाणु गुणधर्म",
            "Part-1 Part-2",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS-3"
          ],
          [
            "4. Chemical Bonding",
            "4. रासायनिक आबंधन",
            "Part-1 Part -2",
            "L-4",
            "-",
            "LG-4",
            "-",
            "WS-4",
            "WS-4"
          ],
          [
            "5. The Gaseous State and Liquid State",
            "5. गैसीय और द्रव्‍य की अवस्थाएँ",
            "Part - 1 Part - 2 Part - 3 Part -4 Part -5 Part-6",
            "-",
            "-",
            "LG-5",
            "-",
            "WS-5",
            "WS-5"
          ],
          [
            "6. The Solid State",
            "6. ठोस अवस्था",
            "L-6(P-1) L-6(P-2) L-6(P-3)",
            "-",
            "-",
            "LG-6",
            "-",
            "WS-6",
            "WS-6"
          ],
          [
            "7. Solutions",
            "7. विलयन",
            "-",
            "-",
            "-",
            "LG-7",
            "-",
            "WS 7",
            "WS-7"
          ],
          [
            "8. Colloids",
            "8. कोलॉइड",
            "-",
            "-",
            "-",
            "LG-8",
            "-",
            "WS 8",
            "WS-8"
          ],
          [
            "9. Chemical Thermodynamics",
            "9. रासायनिक ऊष्मागतिकी",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS 9",
            "WS-9"
          ],
          [
            "10. Spontaneity of Chemical Reactions",
            "10. रासायनिक अभिक्रियाओं की स्वतःप्रवृत्ति",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS 10",
            "WS-10"
          ],
          [
            "11. Chemical Equilibrium",
            "11. रासायनिक साम्‍य",
            "Part-1 Part-2",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "12. Ionic Equilibrium",
            "12.आयनिक साम्‍य",
            "-",
            "L-12",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "13. Electrochemistry",
            "13. विद्युत-रसायन",
            "-",
            "L-13",
            "1. Determination of EMF of a Cell 2. Determination of concentration of KMnO₄ solution",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "14. Chemical Kinetics",
            "14. रासायनिक बलगतिकी",
            "-",
            "-",
            "1. Kinetics Study on the Reaction between Iodide Ions and Hydrogen Peroxide. 2. Kinetics Study on the Reaction between Potassium iodate and Sodium Sulphite. 3. Kinetics Study on the Reaction between Sodium Thiosulphate and Hydrochloric Acid",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Adsorption and Catalysis",
            "15. अधिशोषण और उत्‍प्रेरण",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Occurrence and Extraction of Metals",
            "16. धातुओं की प्राप्ति और उनका निष्‍कर्षण",
            "-",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Hydrogen and s-Block Elements",
            "17. हाइड्रोजन और s-ब्‍लॉक के तत्‍व",
            "-",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. General Characteristics of the p-block Elements",
            "18. p-ब्‍लॉक के तत्‍वों के साधारण अभिलक्षण",
            "-",
            "L-18",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19. p-block Elements and their Compounds - I",
            "19. p-ब्‍लॉक के तत्‍व और उनके यौगिक-I",
            "-",
            "L-19 (part1)",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20. p-block Elements and their Compounds - II",
            "20. p-ब्‍लॉक के तत्‍व और उनके यौगिक-II",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21. d-Block and f-Block Elements",
            "21. d-ब्‍लॉक तथा f-ब्‍लॉक के तत्‍व",
            "-",
            "L-21",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Coordination Compounds",
            "22. उपसहसंयोजक यौगिक",
            "L-22",
            "-",
            "1. Preparation of Inorganic Compounds",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "23. Nomenclature and General Principles",
            "23. नामपद्धति और सामान्‍य सिद्धांत",
            "L-23 L-23 (1) L-23 (2) L-23 (3)",
            "L-23",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "24. Hydrocarbons",
            "24. हाइड्रोकार्बन",
            "-",
            "-",
            "1. Preparation of Organic Compounds",
            "LG-24",
            "-",
            "WS-24",
            "WS-24"
          ],
          [
            "25. Compounds of Carbon Containing Halogens (Haloalkanes and Haloarenes)",
            "25. हैलाजन युक्‍त कार्बन के यौगिक (हैलोऐल्‍केन एवं हैलोऐरीन)",
            "L-25",
            "L-25",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "26. Alcohols, Phenols and Ethers",
            "26. ऐल्‍कोहॉल, फीनॉल एवं ईथर",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "27. Aldehydes, Ketones and Carboxylic Acids",
            "27. ऐल्डिहाइड, कीटोन और कार्बोक्सिलिक अम्‍ल",
            "-",
            "-",
            "-",
            "LG-27",
            "-",
            "WS-27",
            "WS-27"
          ],
          [
            "28. Compounds of Carbon Containing Nitrogen",
            "28. कार्बन के नाइट्रोजन युक्‍त यौगिक",
            "-",
            "-",
            "-",
            "LG-28",
            "-",
            "WS-28",
            "WS-28"
          ],
          [
            "29. Biomolecules",
            "29. जैव अणु",
            "-",
            "-",
            "1. Qualitative Analysis of Oils and Fats 2. Qualitative Analysis of Proteins 3. Paper Chromatography 4. Qualitative Analysis of Carbohydrates",
            "LG-29",
            "-",
            "WS-29",
            "WS-29"
          ],
          [
            "30. Drugs and Medicines",
            "30. भेषज(ड्रग) और औषधि",
            "-",
            "-",
            "-",
            "LG-30",
            "-",
            "WS-30",
            "WS-30"
          ],
          [
            "31. Soaps, Detergents and Polymers",
            "31. साबुन, अपमार्जक और बहुलक",
            "-",
            "-",
            "-",
            "LG-31",
            "-",
            "WS-31",
            "WS-31"
          ],
          [
            "32. Environmental Chemistry",
            "32. पर्यावरण रसायन विज्ञान",
            "-",
            "-",
            "-",
            "LG-32",
            "-",
            "WS-32",
            "WS-32"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-computer-science-330",
    "title": "Computer Science (330)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Computer-Science-(330).aspx",
    "paragraphs": [
      "Computer Science (330) Book",
      "First Page",
      "L.1(part1)",
      "L.1(part2)"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "OVERVIEW OF LEARNING MATERIAL",
            "-",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Computer Science (330) Book First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1. Computer Fundamentals",
            "-",
            "- 1. Computer Fundamentals",
            "L.1(part1) L.1(part2)",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS-1"
          ],
          [
            "Lesson 1. Computer Fundamentals",
            "-",
            "- 1. Computer Fundamentals",
            "L.1",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2. Binary Logic",
            "-",
            "-",
            "L-2",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS-2"
          ],
          [
            "Lesson 3. Computer Software",
            "-",
            "- 3. Computer Software",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS-3"
          ],
          [
            "Lesson 4. Operating Systems",
            "-",
            "- 4. Operating Systems",
            "L-4",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "Lesson 5. Data Communication and Networking",
            "-",
            "- 5. Data Communication and Networking",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "Lesson 6. Communications on Internet",
            "-",
            "- 6. Communications on Internet",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "Lesson 7. Emailing",
            "-",
            "-",
            "-",
            "-",
            "LG-7",
            "-",
            "WS 7",
            "WS 7"
          ],
          [
            "Lesson 8. Digital Documentation",
            "-",
            "-",
            "-",
            "-",
            "LG-8",
            "-",
            "WS 8",
            "WS 8"
          ],
          [
            "Lesson 9. Spreadsheets",
            "-",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS 9",
            "WS 9"
          ],
          [
            "Lesson 10. Digital Presentation",
            "-",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS 10",
            "WS 10"
          ],
          [
            "Lesson 11. Open Source Resources",
            "-",
            "-",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "Lesson 12. Introduction to C++ in C++",
            "-",
            "- 12. Introduction to C++",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "Lesson 12. Introduction to C++ in C++",
            "-",
            "- 12. Introduction to C++",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13. Basic Concepts of OOP",
            "-",
            "- 13. Basic Concepts of OOP",
            "-",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "Lesson 14. Control Statements",
            "-",
            "- 14. Control Statements",
            "L-14",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "Lesson 15. Functions",
            "-",
            "- 15. Functions",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "Lesson 16. Array",
            "-",
            "- 16. Array",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "Lesson 17. Structure, Type def & Enumerated Data Type",
            "-",
            "- 17. Structure, Type def & Enumerated Data Type",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "Lesson 18. Classes and Objects with Constructors/ Destructors",
            "-",
            "- 18. Classes and Objects with Constructors / Destructors",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "Lesson 18. Classes and Objects with Constructors/ Destructors",
            "-",
            "- 18. Classes and Objects with Constructors / Destructors",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19. Inheritance Extending Classes",
            "-",
            "- 19. Inheritance Extending Classes",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS 19"
          ],
          [
            "Lesson 20. Pointer",
            "-",
            "- 20. Pointer",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS 20"
          ],
          [
            "Lesson 21. Files",
            "-",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "Ws-21",
            "WS 21"
          ],
          [
            "Lesson 22. Fundamentals of Data Structure Web designing",
            "-",
            "- Data Processing Concepts",
            "-",
            "-",
            "LG-22",
            "-",
            "Ws-22",
            "WS-22"
          ],
          [
            "Lesson 23. Database Management Systems",
            "-",
            "--",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS 23"
          ],
          [
            "Lesson 24. Web Designing using HTML",
            "-",
            "-",
            "L-24",
            "-",
            "LG-24",
            "-",
            "Ws-24",
            "WS 24"
          ],
          [
            "Lesson 25. Inserting Images and Lists in a Web Page",
            "-",
            "-",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "Lesson 26. New Trends in Computing",
            "-",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "Lesson 27. Project Management Skills",
            "-",
            "-",
            "-",
            "-",
            "LG-27",
            "-",
            "Ws-27",
            "WS 27"
          ],
          [
            "Lesson 28. Entrepreneurship Skills",
            "-",
            "-",
            "-",
            "-",
            "LG-28",
            "-",
            "WS-28",
            "WS 28"
          ],
          [
            "Lesson 29. Professional Communication Skills",
            "-",
            "-",
            "-",
            "-",
            "LG-29",
            "-",
            "WS-29",
            "WS-29"
          ],
          [
            "Practical Manual Computer Science",
            "-",
            "-- 21. Programming in C++",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-data-entry-operations-336",
    "title": "Data Entry Operations (336)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Data-Entry-Operations-(336).aspx",
    "paragraphs": [
      "Please, follow the links below for details (Kindly view the files in Internet Explorer):",
      "Syllabus"
    ],
    "lists": [
      [
        "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश",
        "बुक1 डाउनलोड करने के लिए क्लिक करें"
      ],
      [
        "Click to Download Book"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Hindi",
            "English"
          ],
          [
            "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश बुक1 डाउनलोड करने के लिए क्लिक करें",
            "Click to Download Book"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Data Entry Operations in English Medium (31 KB)",
            "डेटा एंट्री ऑपरेशन्स बुक Syllabus",
            "-",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Basics of Computer",
            "1. कम्प्यूटर के मूलभूत तथ्य",
            "-",
            "-",
            "-",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "2. Operating System",
            "2. ऑपरेटिंग सिस्टम",
            "-",
            "L-02(1 )",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "3. Basics of Word Processin g",
            "3. वर्ड प्रोसेसिंग के मूलभूत तथ्य",
            "-",
            "-",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "4. Formatting Documents",
            "4. दस्तावेजों की फॉर्मैटिंग करना",
            "-",
            "L-04(1)",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "5. Mail Merge",
            "5. मेल मर्ज",
            "-",
            "-",
            "L-5",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "6. Basics of Spreadsheet",
            "6. स्प्रेडशीट के मूलभूत तथ्य",
            "-",
            "-",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "7. Formatting Worksheets",
            "7. वर्कशीट की फॉर्मैटिंग",
            "-",
            "-",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "WS 7"
          ],
          [
            "8. Formulas, Functions and Charts",
            "8. फॉर्मूला, फंक्शन और चार्ट्स",
            "-",
            "-",
            "-",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "WS 8"
          ],
          [
            "9. Creating Presentation",
            "9. प्रेज़न्टेशन बनाना",
            "-",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "WS 9"
          ],
          [
            "10. Introduction to Internet",
            "10. इंटरनेट का परिचय",
            "-",
            "L-10(1) L-10(2)",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "WS 10"
          ],
          [
            "Practical Manual",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-economics-318",
    "title": "Economics (318)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Economics-(318).aspx",
    "paragraphs": [
      "Lesson 1",
      "1. L7 Part 1",
      "2. L-7(2)",
      "L.24(part1)",
      "L.24(part2)"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 (Eng. Medium) (1404 KB)",
            "Book 1 (Hindi Medium) (1785 KB)",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book 2 (Eng. Medium)(1780 KB)",
            "Book 2 (Hindi Medium)(1468 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Overview of Indian Economy",
            "Lesson 1",
            "1. Indian Economics (Sr. Sec) 2. Overview of Indian Economy (Sr. Sec) 3. Sr Sec Economics L1 Overview of Indian Economy",
            "L-1",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "2. Economic Planning in India",
            "Lesson 2",
            "1. Economic Planning in India (Sr. Sec) 2. Economic Planning in India (Sr. Sec) 3. Lesson-2 Economic Planing in India",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "W 2"
          ],
          [
            "3. Economic Growth and Economic Development",
            "Lesson 3",
            "L3 Economics Growth & Economics Development",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "4. The Problem of Unemployment, Poverty and Inequality",
            "Lesson 4",
            "1. Lesson 4 Part 1 2. Lesson 4 Part 2",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "5. Meaning, Scope and its Need in Economics",
            "Lesson 5",
            "-",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "6. Collection and Classification of Data",
            "Lesson 6",
            "1. L6 Part 01 2. L6 Part 2",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "7. Presentation of Data",
            "Lesson 7",
            "1. L7 Part 1 2. L-7(2)",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "-"
          ],
          [
            "8. Measures of Central Tendency",
            "Lesson 8",
            "1. Lesson 8 Part 1 2. Lesson 8 Part 2 3. Lesson 08 Part 3",
            "-",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "-"
          ],
          [
            "9. Measures of Dispersion",
            "Lesson 9",
            "Lesson 9 Measures of Dispersion Part 4",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "-"
          ],
          [
            "10. Correlation Analysis",
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "-"
          ],
          [
            "11. Index Numbers",
            "Lesson 11",
            "-",
            "-",
            "-",
            "LG-11",
            "-",
            "-",
            "-"
          ],
          [
            "12. Introduction to the study of Economics",
            "Lesson 12",
            "-",
            "L.12",
            "-",
            "LG-12",
            "-",
            "-",
            "-"
          ],
          [
            "13. Central Problems of an Economy",
            "Lesson 13",
            "-",
            "-",
            "-",
            "LG-13",
            "-",
            "-",
            "-"
          ],
          [
            "14. Consumer's Equilibrium",
            "Lesson 14",
            "-",
            "-",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Demand",
            "Lesson 15",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Price Elasticity of Demand",
            "Lesson 16",
            "L16 (1)",
            "L.16",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Production Function",
            "Lesson 17",
            "L-17(1)",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Cost of Production",
            "Lesson 18",
            "-",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19. Supply",
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20. Price Elasticity of Supply",
            "Lesson 20",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21. Forms of Market",
            "Lesson 21",
            "Marketing & Marketing Structures (CH_28)",
            "-",
            "-",
            "LG_21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Price Determination Under Perfect Competition",
            "Lesson 22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "23. Revenue and Profit Maximization of a Competitive Firm",
            "Lesson 23",
            "-",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "24. National Income and related Aggregates",
            "Lesson 24",
            "Methods of calculation of national income (CH_27)",
            "L.24(part1) L.24(part2)",
            "-",
            "LG-24",
            "-",
            "-",
            "WS-24"
          ],
          [
            "25. National Income and its Measurement",
            "Lesson 25",
            "-",
            "-",
            "-",
            "LG-25",
            "-",
            "-",
            "-"
          ],
          [
            "26. Consumption, Saving and Investment",
            "Lesson 26",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "-",
            "WS-26"
          ],
          [
            "27. Theory of Income Determination",
            "Lesson 27",
            "-",
            "-",
            "-",
            "LG-27",
            "-",
            "-",
            "WS-27"
          ],
          [
            "28. Money and Banking",
            "Lesson 28",
            "-",
            "-",
            "-",
            "LG-28",
            "-",
            "-",
            "WS-28"
          ],
          [
            "29. Government and the Budget",
            "Lesson 29",
            "-",
            "-",
            "-",
            "LG-29",
            "-",
            "-",
            "WS-29"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-english-302",
    "title": "English (302)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/English-(302).aspx",
    "paragraphs": [
      "L-11(1)",
      "L-11(2)",
      "WS-12"
    ],
    "lists": [
      [
        "Material in DAISY Format",
        "Click to Download Book"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format Click to Download Book"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "English",
            "Material in PDF -",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide English",
            "Worksheet English"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "1 - My First Steps",
            "",
            "-",
            "L-1",
            "-",
            "LG-1",
            "WS 1"
          ],
          [
            "2 - Leisure",
            "",
            "",
            "L-2",
            "-",
            "LG-2",
            "WS 2"
          ],
          [
            "3 - Reading With Understanding",
            "",
            "-",
            "L-3",
            "-",
            "LG-3",
            "WS 3"
          ],
          [
            "4 - Father, Dear Father",
            "",
            "-",
            "L-4",
            "-",
            "LG-4",
            "WS-4"
          ],
          [
            "5 - Fuel of the Future",
            "",
            "-",
            "L-5",
            "-",
            "LG-5",
            "WS-5"
          ],
          [
            "6 - My Grandmothers House",
            "",
            "-",
            "L-6",
            "-",
            "LG-6",
            "WS-6"
          ],
          [
            "7 - Reading With Understanding",
            "",
            "-",
            "L-7",
            "-",
            "LG-7",
            "WS-7"
          ],
          [
            "8 - A Case of Suspicion",
            "",
            "",
            "L-8",
            "-",
            "LG-8",
            "WS 8"
          ],
          [
            "9 - My Son will not a Beggar be",
            "",
            "",
            "L-9",
            "-",
            "LG-9",
            "WS 9"
          ],
          [
            "10 - Where the Mind is Without Fear",
            "",
            "-",
            "L-10",
            "-",
            "LG-10",
            "WS 10"
          ],
          [
            "11 - Reading With Understanding",
            "",
            "L-11(1) L-11(2)",
            "L-11",
            "-",
            "LG-11",
            "WS-11"
          ],
          [
            "12 - If I Were You",
            "",
            "-",
            "L-12",
            "-",
            "LG-12",
            "WS-12"
          ],
          [
            "13 - The Tiger in the Tunnel",
            "",
            "-",
            "L-13",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "14 - The Road not Taken",
            "",
            "-",
            "L-14",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "15 - Reading With Understanding",
            "",
            "-",
            "L-15",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "16 - I Must Know the Truth",
            "",
            "-",
            "L-16",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "17 - India-Her Past and Future",
            "",
            "-",
            "L-17",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "18 - Night of the Scorpion",
            "",
            "-",
            "L-18",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "19 - Reading With Understanding",
            "",
            "-",
            "L-19",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "20 - Reading With Understanding",
            "",
            "-",
            "L-20",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "21 - Reading With Understanding",
            "",
            "-",
            "L-21",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "22 - Reading With Understanding",
            "",
            "-",
            "L-22",
            "-",
            "LG-22",
            "WS-22"
          ],
          [
            "23 - Reading With Understanding",
            "",
            "-",
            "L-23",
            "-",
            "LG-23",
            "WS-23"
          ],
          [
            "24 - Reading With Understanding",
            "",
            "-",
            "L-24",
            "-",
            "LG-24",
            "WS-24"
          ],
          [
            "25 - Bholi",
            "",
            "-",
            "L-25",
            "-",
            "LG-25",
            "WS-25"
          ],
          [
            "26A - The Reception Desk and You",
            "",
            "-",
            "L-26A",
            "-",
            "LG-26A",
            "WS-26"
          ],
          [
            "27A - Managing The Telephone",
            "",
            "-",
            "L-27A",
            "-",
            "LG-27A",
            "WS-27"
          ],
          [
            "28A - Analysing Turns in Telephoning",
            "",
            "-",
            "L-28A",
            "-",
            "LG-28A",
            "WS-28"
          ],
          [
            "29A - Controlling Strategies and Out-Going Calls",
            "",
            "-",
            "L-29A",
            "-",
            "LG-29A",
            "WS-29"
          ],
          [
            "30A - Aids for a Receptionist",
            "",
            "-",
            "L-30A",
            "-",
            "LG-30A",
            "WS-30"
          ],
          [
            "26B - Face to face Communication in Business",
            "",
            "-",
            "L-26B",
            "-",
            "LG-26B",
            "WS-26B"
          ],
          [
            "27B - Writing Memos and Letters",
            "",
            "-",
            "L-27B",
            "-",
            "LG-27B",
            "WS-27B"
          ],
          [
            "28B - Writing e-mails",
            "",
            "-",
            "L-28B",
            "-",
            "LG-28B",
            "WS-28B"
          ],
          [
            "29B - Writing Reports",
            "",
            "-",
            "L-29B",
            "-",
            "LG-29B",
            "WS-29B"
          ],
          [
            "30B - Writing Job Applications",
            "",
            "-",
            "L-30B",
            "-",
            "LG-30B",
            "WS-30B"
          ],
          [
            "31B - Appearing for an Interview",
            "",
            "-",
            "L-31B",
            "-",
            "LG-31B",
            "WS-31B"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Question for practice (87 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-enviornmental-science-333-english-medium",
    "title": "English Medium",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Enviornmental-Science-(333)/english-medium.aspx",
    "paragraphs": [
      "Curriculum (59 KB)",
      "Question Paper for Practice (25 KB)",
      "Practical Manual (255 KB)"
    ],
    "lists": [
      [
        "Origin of Earth and Evolution of the Environment (227 KB)",
        "Environment and Human Society (371 KB)",
        "Degradation of Natural Environment (218 KB)"
      ],
      [
        "Principles of Ecology (792 KB)",
        "Ecosystem (379 KB)",
        "Natural Ecosystem (229 KB)",
        "Human Modified Ecosystems (161 KB)"
      ],
      [
        "Human societies (135 KB)",
        "Deforestation (290 KB)"
      ],
      [
        "Environmental Pollution (263 KB)",
        "Environment and Health (512 KB)",
        "Disasters and their Management (250 KB)",
        "National Environmental Issues (360 KB)",
        "Global Environmental Issues (312 KB)"
      ],
      [
        "Biodiversity Conversation (299 KB)",
        "Conservation of other Natural Resources (128 KB)",
        "Conservation of Soil and Land (827 KB)",
        "Water and Energy Conservation (232 KB)"
      ],
      [
        "Origin and concept of Sustainable Development (171 KB)",
        "Modern Agriculture (141 KB)",
        "Concept of Sustainable Agriculture (137 KB)",
        "Clearner Technology (144 KB)"
      ],
      [
        "Environmental Legislation (144 KB)",
        "Environmental Impact assesment (334 KB)",
        "Environmental Related Institutions and Organisations (207 KB)",
        "Environmental Ethics and Gandhian Approach (107 KB)"
      ],
      [
        "Global Circulation of Water (123 KB)",
        "Ground water Resources (205 KB)",
        "Fresh water Resources (544 KB)",
        "Methods of water Harvesting (163 KB)",
        "Water Conservation at Different Levels (422 KB)"
      ],
      [
        "Importance of Energy in society (197 KB)",
        "Non-Renewable Sources of energy ( KB)",
        "Renewable Sources of energy - I (422 KB)",
        "Renewable Sources of energy - II (307 KB)",
        "Energy Conservation (328 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-enviornmental-science-333-hindi-medium",
    "title": "Hindi Medium",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Enviornmental-Science-(333)/hindi-medium.aspx",
    "paragraphs": [
      "पाठ्यक्रम (59 KB)",
      "अभ्यास हेतु प्रश्न(25 KB)",
      "प्रायोगिक पुस्तिका (255 KB)"
    ],
    "lists": [
      [
        "पृथ्वी का उद् भव एवं पर्यावरण का विकास (272 KB)",
        "पर्यावरण एवं मानव समाज (371 KB)",
        "प्राकृतिक पर्यावरण का अवक्रमण (218 KB)"
      ],
      [
        "पारिस्थितिकी के सिद्धांत (792 KB)",
        "पारितंत्र (379 KB)",
        "प्राकृतिक पारितंत्र (229 KB)",
        "मानव रूपांतरित पारितंत्र (161 KB)"
      ],
      [
        "मानव समाज (135 KB)",
        "वनोन्मूलन (290 KB)"
      ],
      [
        "पर्यावरणीय प्रदूषण (263 KB)",
        "पर्यावरण और स्वास्थ्य (512 KB)",
        "आपदाएं और उनका प्रबंधन (250 KB)",
        "राष्ट्रीय पर्यावरणीय मुद्दे (360 KB)",
        "वैश्विक पर्यावरणीय मुद्दे (312 KB)"
      ],
      [
        "जैवविविधता संरक्षण (299 KB)",
        "प्राकृतिक संसाधनों का संरक्षण(128 KB)",
        "मृदा एवं भूमि का संरक्षण (827 KB)",
        "जल एवं ऊर्जा का संरक्षण(232 KB)"
      ],
      [
        "दीर्घोपयोगी विकास की संकल्पना(171 KB)",
        "आधुनिक कृषि (141 KB)",
        "दीर्घोपयोगी कृषि की संकल्पना (137 KB)",
        "क्लीनर(आधुनिक साफ) प्रोद्योगिकी(144 KB)"
      ],
      [
        "पर्यावरणीय विधान(कानून)(144 KB)",
        "पर्यावरणीय प्रभाव की समीक्षा(मूल्यांकन)(334 KB)",
        "पर्यावरणीय संबंधी संस्थाएं एवं संगठन(207 KB)",
        "पर्यावरणीय नैतिकता और गांधीवादी दृष्टिकोण(107 KB)"
      ],
      [
        "जल का भूमंडलीय वितरण(123 KB)",
        "भू-जल के स्रोत (205 KB)",
        "अलवण जल संसाधन (544 KB)",
        "जल संचयन(संग्रहण) के तरीके(163 KB)",
        "विभिन्न स्तरों पर जल संरक्षण(422 KB)"
      ],
      [
        "समाज में ऊर्जा का महत्व(197 KB)",
        "ऊर्जा के अनवीकरणीय स्रोत( KB)",
        "नवीकरणीय ऊर्जा के स्रोत-I (422 KB)",
        "नवीकरणीय ऊर्जा के स्रोत-II(307 KB)",
        "ऊर्जा संरक्षण(328 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-history-315",
    "title": "History (315)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/History-(315).aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "Hindi Medium"
    ],
    "lists": [
      [
        "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश",
        "बुक 1 डाउनलोड करने के लिए क्लिक करें"
      ],
      [
        "Click to Download Book"
      ],
      [
        "Module 1 - Ancient India (6569 KB)",
        "Module 2 - Medival India (7172 KB)",
        "Module 3 - Modern India (772 KB)",
        "Module 4 - Indian National Movement (1772 KB)",
        "Module 5 - 20th Century world (1672 KB)",
        "Module 6A - Evolution of State in India (1211 KB)",
        "Module 6B - Culture in India (611 KB)"
      ],
      [
        "पुस्तक 1 (37718 KB)",
        "पुस्तक 2 (140 MB)",
        "पुस्तक 3 (1706 KB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Hindi",
            "English"
          ],
          [
            "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश बुक 1 डाउनलोड करने के लिए क्लिक करें",
            "Click to Download Book"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Understanding Indian History",
            "1. पाठ 1",
            "Lesson 1 Understanding Indian History",
            "-",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "1. Understanding Indian History",
            "1. पाठ 1",
            "Understanding indian History (Sr. Sec)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "2. The Geographical Setting and pre-historic cultures of India",
            "2. पाठ 2",
            "Lesson 2 The Geographical Setting and Pre-Historic Cultures of India",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "3. The Harappan Civilization",
            "3. पाठ 3",
            "-",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "4. The Vedic Age (1500 BC-600BC)",
            "4. पाठ 4",
            "Lesson 4 The Vedic Age (1500BC-600BC)",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "4. The Vedic Age (1500 BC-600BC)",
            "4. पाठ 4",
            "Vadic age 1500-600BC (Sr. Sec)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "5. From Janapadas to Empire",
            "5. पाठ 5",
            "-",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "6. Post Mauryan Developments",
            "6. पाठ 6",
            "Lesson 6 Post Mauryan Developments",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "7. The Guptas And Their Successors (A.D.300-750)",
            "7. पाठ 7",
            "-",
            "-",
            "-",
            "LG-7",
            "-",
            "WS 7",
            "WS-7"
          ],
          [
            "8. India Between AD 750-1200",
            "8. पाठ 8",
            "-",
            "-",
            "-",
            "LG-8",
            "-",
            "WS 8",
            "WS-8"
          ],
          [
            "9. Establishment and Expansion of the Delhi Sultanate",
            "9. पाठ 9",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS 9",
            "WS-9"
          ],
          [
            "10. Establishment of the Mughal Rule",
            "10. पाठ 10",
            "Lesson 10 Establishment of The Mughal Rule",
            "-",
            "-",
            "LG-10",
            "-",
            "WS 10",
            "WS-10"
          ],
          [
            "11. EMERGENCE OF REGIONAL",
            "11. पाठ 11",
            "Lesson 11 Emergence of Regional States in India: Twelfth to Eighteenth Century",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS11"
          ],
          [
            "12. Administrative System and Institutions",
            "12. पाठ 12",
            "-",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "13. Economy",
            "13. पाठ 13",
            "-",
            "-",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "14. Cultural Developments in Medieval India",
            "14. पाठ 14",
            "-",
            "-",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Understanding Eighteenth Century India",
            "15. पाठ 15",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Establishment of British rule in India till 1857",
            "16. पाठ 16",
            "-",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Economic changes",
            "17. पाठ 17",
            "1. L-17 (P-1) 2. L-17 (P-2)",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Social changes",
            "18. पाठ 18",
            "-",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19. Popular resistance to company rule",
            "19. पाठ 19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20. Nationalism",
            "20. पाठ 20",
            "Nationalism (Sr. Sec)",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21. National Movement & Indian Democracy",
            "21. पाठ 21",
            "Lesson 21",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Legacy of 19th Century",
            "22. पाठ 22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "23. World War I and the Russian Revolution",
            "23. पाठ 23",
            "-",
            "-",
            "-",
            "LG-23-",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "24. The Inter War Period and the Second World War",
            "24. पाठ 24",
            "Lesson 24 The Inter-War Period and The Second World War",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS-24"
          ],
          [
            "25. Cold war and its effects",
            "25. पाठ 25",
            "Lesson 25 Cold War Part 2",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "26. National Liberation Movements",
            "26. पाठ 26",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "Ws-26"
          ],
          [
            "27. Social Transformation in the Twentieth Century",
            "27. पाठ 27",
            "-",
            "-",
            "-",
            "LG-27",
            "-",
            "WS-27",
            "WS-27"
          ],
          [
            "28. Changes in the Twentieth Century",
            "28. पाठ 28",
            "-",
            "-",
            "-",
            "LG-28",
            "-",
            "WS-28",
            "WS-28"
          ],
          [
            "29A. Towards Formation of State",
            "29A. पाठ 29A",
            "-",
            "-",
            "-",
            "LG-29A",
            "-",
            "WS-29A",
            "WS-29A"
          ],
          [
            "29B. Contemporary Cultural Situation",
            "29B. पाठ 29B",
            "-",
            "-",
            "-",
            "LG-29B",
            "-",
            "WS-29B",
            "WS-29B"
          ],
          [
            "30A. Early States",
            "30A. पाठ 30A",
            "-",
            "-",
            "-",
            "LG-30A",
            "-",
            "WS-30A",
            "WS-30A"
          ],
          [
            "30B. Cultural Production",
            "30B. पाठ 30B",
            "-",
            "-",
            "-",
            "LG-30B",
            "-",
            "Ws-30B",
            "WS-30B"
          ],
          [
            "31A. Medievel States",
            "31A. पाठ 31A",
            "-",
            "-",
            "-",
            "LG-31A",
            "-",
            "WS-31A",
            "WS-31A"
          ],
          [
            "31B. Cultural Communication",
            "31B. पाठ 31B",
            "-",
            "-",
            "-",
            "LG-31B",
            "-",
            "WS-31B",
            "WS-31B"
          ],
          [
            "32A . Colonial State",
            "32A . पाठ 32A",
            "-",
            "-",
            "-",
            "LG-32A",
            "-",
            "WS-32A",
            "WS-32A"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-home-science-321",
    "title": "Home Science (321)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/home-science-(321).aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "1. L.1 (part1) 2. L.1(part2)",
      "H.Sc. - Dietary Modification L-5 (321)",
      "H.Sc. - Therapeutic Diet L-5 (321)",
      "L-06(1)",
      "L-06(2)",
      "L.6 (part-1)",
      "L.6 (part-2)",
      "L-13 (part1)",
      "L-13 (Part2)",
      "Renewable and Non Renewable Energy in home L-14 (321) Part 1",
      "Renewable and nonrenewable Energy in home L-14 (321) Part-2",
      "1 L 17 1,Consumer Education",
      "2 L 17 2,Consumer Problems",
      "Growth and Development (0-5) (174 KB)",
      "Growth and development in young children L-18 (321)",
      "Mile Stone In Development L-18 (321)",
      "Secondary Home Science L 19 Elder",
      "H.Sc. - Growth and development in school age children L-19 (321)",
      "A. Housekeeping",
      "Introduction to Housekeeping (68 KB)",
      "Optional Module 1",
      "L-28A : Areas of Housekeeping",
      "L-28A : Grooming of Personnel Involved in Housekeeping",
      "Lesson-28A Introduction to Housekeeping",
      "Personnel Involved in Housekeeping",
      "1. L.28A (part1)",
      "2. L-28A (part2)",
      "Module 6A Lesson 29 Cleaning & Cleaning Materials",
      "1 Cleaning in Homes",
      "2 Cleaning Materials",
      "3 Cleaning Equipments",
      "Maintenance of premises L-30A (321)",
      "Maintenance of premises L-30A (321) Part-1",
      "1. L-30A (Part1)",
      "2. L-30A (part2)",
      "Creative Hand Embroidery (71 KB)",
      "1. L-31B (part1)",
      "2. L-31B(part2)"
    ],
    "lists": [
      [
        "English Medium",
        "Hindi Medium"
      ],
      [
        "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश",
        "बुक1 डाउनलोड करने के लिए क्लिक करें"
      ],
      [
        "Click to Download Book"
      ],
      [
        "H.Sc. - L-08 : EFFECT OF PROCESSING ON NUTRIENTS (Sr. Sec)",
        "H.Sc. - Cooking of food L-8 (321)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Hindi",
            "English"
          ],
          [
            "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश बुक1 डाउनलोड करने के लिए क्लिक करें",
            "Click to Download Book"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Sign Language Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module I: The Art And Science of Managing Home",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Home Family and Home Science (127 KB)",
            "L- 1",
            "-",
            "1. L-1(1) 2. L-1(2)",
            "1. L.1 (part1) 2. L.1(part2)",
            "-",
            "LG-1",
            "-",
            "WS- 1",
            "WS 1"
          ],
          [
            "Ethics In Daily Life (94 KB)",
            "L- 2",
            "Ethics in daily life L-2 (321)",
            "L-2(1)",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "Family Health and Security (192 KB)",
            "L- 3",
            "Family and Security L-3 (321)",
            "-",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "Module II: Food And Nutrition",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Food, Nutrition and Health (179 KB)",
            "Lesson 4 (607 KB)",
            "L 4 Loss of Nutrients H.Sc. - L 4 : Micronutrients Lesson 4 Nutritional Requirements of Indians H.Sc.- L- 4 : What is Food & Functions Of Food",
            "-",
            "L.4",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "Meal Planning (176 KB)",
            "Lesson 5 (257 KB)",
            "H.Sc. - Dietary Modification L-5 (321) H.Sc. - Therapeutic Diet L-5 (321)",
            "1. L-05(1) 2. L-05(2) 3. L-05(3)",
            "L.5",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "Nutritional Status (138 KB)",
            "Lesson 6 (180 KB)",
            "H.Sc. - Assessment of Nutritional Status L-6 (321)",
            "L-06(1) L-06(2)",
            "L.6 (part-1) L.6 (part-2)",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "Purchase and Storage of Food (140 KB)",
            "Lesson 7 (192 KB)",
            "H.Sc. - Purchase and storage of food L-7 (321)",
            "L-07(1)",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "WS-7"
          ],
          [
            "Preparation of Food (142 KB)",
            "Lesson 8 (253 KB)",
            "H.Sc. - L-08 : EFFECT OF PROCESSING ON NUTRIENTS (Sr. Sec) H.Sc. - Cooking of food L-8 (321)",
            "1. L-08(1) 2. L-08(2) 3. L-08(3)",
            "-",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "WS-8"
          ],
          [
            "Food Preservation (96 KB)",
            "Lesson 9 (129 KB)",
            "H.Sc. - Food preservation L-9 (321)",
            "1. L-09(1) 2. L-09(2)",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "WS-9"
          ],
          [
            "Module III: Resource Management",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Family Resources Management (166 KB)",
            "Lesson 10 (242 KB)",
            "H.Sc. - Management of Family Resources L-10 (321)",
            "1. L-10(1) 2. L-10(2) 3. L-10(3)",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "WS-10"
          ],
          [
            "Time and Energy Management (95 KB)",
            "Lesson 11 (194 KB)",
            "H.Sc.- L -11 : Time Management",
            "1. L-11(1) 2. L-11(2) 3. L-11(3)",
            "1. L-11",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "Space Management (220 KB)",
            "Lesson 12 (419 KB)",
            "H.Sc. - Management of Space L-12 (321)",
            "1. L-12(1) 2. L-12(2) 3. L-12(3)",
            "L.12",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "Income Management (201 KB)",
            "Lesson 13 (268 KB)",
            "Module 3 Lesson 13 Income Management (Sr. Sec)",
            "-",
            "L-13 (part1) L-13 (Part2)",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "Energy Conservation (189 KB)",
            "Lesson 14 (340 KB)",
            "Renewable and Non Renewable Energy in home L-14 (321) Part 1 Renewable and nonrenewable Energy in home L-14 (321) Part-2",
            "-",
            "-",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "Environment Management (162 KB)",
            "Lesson 15 - Book 2 (222 KB)",
            "2 Environment Degradation H.Sc. - Environment management L-15 (321) H.Sc. - Environment Conservation - L-15 (321)",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "Household Equipment (137 KB)",
            "Lesson 16 (222 KB)",
            "H.Sc. - Household equipment L-16 (321)",
            "-",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "Consumer Education (218 KB)",
            "Lesson 17 (412 KB)",
            "1 L 17 1,Consumer Education 2 L 17 2,Consumer Problems 3 L 17 3,Consumer Rights",
            "-",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "Module IV: Human Development",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Growth and Development (0-5) (174 KB)",
            "Lesson 18 (873 KB)",
            "Growth and development in young children L-18 (321) Mile Stone In Development L-18 (321)",
            "L-18(1)",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "Growth and Development (6-11) (191 KB)",
            "Lesson 19 (902 KB)",
            "Secondary Home Science L 19 Elder H.Sc. - Growth and development in school age children L-19 (321)",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "Adolescence (130 KB)",
            "Lesson 20 (150 KB)",
            "H.Sc. - Adolescence L-20 (321)",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "Concerns and Issues in Human Development (217 KB)",
            "Lesson 21 (386 KB)",
            "H.Sc. - Social issues in human development L-21 (321)",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "Module V: Textiles and Clothing",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Introduction to Fabric Sciences (126 KB)",
            "Lesson 22 (213 KB)",
            "H.Sc. - L-22 : Introduction to Fabric Science",
            "-",
            "L-22",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS- 22"
          ],
          [
            "Yarn and it's construction (113 KB)",
            "Lesson 23 (304 KB)",
            "H.Sc. - Yarn and its construction L-23 (321)",
            "-",
            "L.23",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS- 23"
          ],
          [
            "Fabric Construction (123 KB)",
            "Lesson 24 (239 KB)",
            "H.Sc. - L-24 : Fabric Construction",
            "-",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS- 24"
          ],
          [
            "Textile Finishes (156 KB)",
            "Lesson 25 (332 KB)",
            "H.Sc. - Textile finishes L-25 (321)",
            "-",
            "L.25",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS- 25"
          ],
          [
            "Selection of Textiles and Clothing (136 KB)",
            "Lesson 26 (263 KB)",
            "H.Sc. - Selection of textiles and clothing L-26 (321)",
            "-",
            "L.26",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "Care and Maintenance (211 KB)",
            "Lesson 27 (494 KB)",
            "-",
            "-",
            "L.27",
            "-",
            "LG-27",
            "-",
            "WS-27",
            "WS-27"
          ],
          [
            "Optional Module (Choose any one of the following two)"
          ],
          [
            "Module VI: Optional Module - I",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "A. Housekeeping Introduction to Housekeeping (68 KB)",
            "Optional Module 1 Lesson 28 (104 KB)",
            "L-28A : Areas of Housekeeping L-28A : Grooming of Personnel Involved in Housekeeping Lesson-28A Introduction to Housekeeping Personnel Involved in Housekeeping",
            "-",
            "1. L.28A (part1) 2. L-28A (part2)",
            "-",
            "LG-28A",
            "-",
            "WS-28A",
            "WS-28A"
          ],
          [
            "Cleaning and Cleaning Materials (175 KB)",
            "Lesson 29 (203 KB)",
            "Module 6A Lesson 29 Cleaning & Cleaning Materials 1 Cleaning in Homes 2 Cleaning Materials 3 Cleaning Equipments 4 Cleaning Schedules",
            "-",
            "L.29",
            "-",
            "LG-29A",
            "-",
            "WS-29A",
            "WS-29A"
          ],
          [
            "Maintenance of Premises (127 KB)",
            "Lesson 30 (153 KB)",
            "Maintenance of premises L-30A (321) Maintenance of premises L-30A (321) Part-1",
            "-",
            "1. L-30A (Part1) 2. L-30A (part2)",
            "-",
            "LG-30A",
            "-",
            "WS-30A",
            "WS-30A"
          ],
          [
            "Aesthetics at Home (150 KB)",
            "Lesson 31 (174 KB)",
            "Home Science Module 6A Lesson 31 Aesthetics At Home",
            "-",
            "-",
            "-",
            "LG-31A",
            "-",
            "WS-31A",
            "WS-31A"
          ],
          [
            "Module VII: B. Creative Hand Embroidery",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Creative Hand Embroidery (71 KB)",
            "Lesson 28 (92 KB)",
            "H.Sc. - Basics of Hand embroidery L-28B (321)",
            "-",
            "-",
            "-",
            "LG-28B",
            "-",
            "WS-28B",
            "WS-28B"
          ],
          [
            "The Design (283 KB)",
            "Lesson 29 (334 KB)",
            "-",
            "-",
            "-",
            "-",
            "LG-29B",
            "-",
            "WS-29B",
            "WS-29B"
          ],
          [
            "Colour (148 KB)",
            "Lesson 30",
            "Lesson 30 B Color HSC Sr Sec",
            "-",
            "-",
            "-",
            "LG-30B",
            "-",
            "WS-30B",
            "WS-30B"
          ],
          [
            "Embroidery Stitches (79 KB)",
            "Lesson 31",
            "H.Sc. - Basic Embroidery stitches L-31B (321)",
            "-",
            "1. L-31B (part1) 2. L-31B(part2)",
            "-",
            "LG-31B",
            "-",
            "WS-31B",
            "WS-31B"
          ],
          [
            "Practical Manual (127 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "Question paper Design (32 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum (127 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-home-science-321-english-medium",
    "title": "English Medium",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Home-Science-(321)/english-medium.aspx",
    "paragraphs": [
      "(Revised Course Material w.e.f. 2008-09)",
      "Practical Manual (127 KB)",
      "Question Paper Design and Sample Paper (127 KB)",
      "Curriculum (127 KB)"
    ],
    "lists": [
      [
        "Home Family and Home Science (127 KB)",
        "Ethics In Daily Life (94 KB)",
        "Family Health and Security (192 KB)"
      ],
      [
        "Food, Nutrition and Health (179 KB)",
        "Meal Planning (176 KB)",
        "Nutritional Status (138 KB)",
        "Purchase and Storage of Food (140 KB)",
        "Preparation of Food (142 KB)",
        "Food Preservation (96 KB)"
      ],
      [
        "Family Resources Management (166 KB)",
        "Time and Energy Management (95 KB)",
        "Space Management (220 KB)",
        "Income Management (201 KB)",
        "Energy Conservation (189 KB)",
        "Environment Management (162 KB)",
        "Household Equipment (137 KB)",
        "Consumer Education (218 KB)"
      ],
      [
        "Growth and Development (0-5) (174 KB)",
        "Growth and Development (6-11) (191 KB)",
        "Adolescence (130 KB)",
        "Concerns and Issues in Human Development (217 KB)"
      ],
      [
        "Introduction to Fabric Sciences (126 KB)",
        "Yarn and it's construction (113 KB)",
        "Fabric Construction (123 KB)",
        "Textile Finishes (156 KB)",
        "Selection of Textiles and Clothing (136 KB)",
        "Care and Maintenance (211 KB)"
      ],
      [
        "Introduction to Housekeeping (68 KB)",
        "Cleaning and Cleaning Materials (175 KB)",
        "Maintenance of Premises (127 KB)",
        "Aesthetics at Home (150 KB)"
      ],
      [
        "Creative Hand Embroidery (71 KB)",
        "The Design (283 KB)",
        "Colour (148 KB)",
        "Embroidery Stitches (79 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-home-science-321-hindi-medium",
    "title": "Hindi Medium",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Home-Science-(321)/hindi-medium.aspx",
    "paragraphs": [],
    "lists": [
      [
        "Lesson 1 (684 KB)",
        "Lesson 2 (161 KB)",
        "Lesson 3 (435 KB)",
        "Lesson 4 (607 KB)",
        "Lesson 5 (257 KB)",
        "Lesson 6 (180 KB)",
        "Lesson 7 (192 KB)",
        "Lesson 8 (253 KB)",
        "Lesson 9 (129 KB)",
        "Lesson 10 (242 KB)",
        "Lesson 11 (194 KB)",
        "Lesson 12 (419 KB)",
        "Lesson 13 (268 KB)",
        "Lesson 14 (340 KB)",
        "Lesson 15 - Book 2 (222 KB)",
        "Lesson 16 (222 KB)",
        "Lesson 17 (412 KB)",
        "Lesson 18 (873 KB)",
        "Lesson 19 (902 KB)",
        "Lesson 20 (150 KB)",
        "Lesson 21 (386 KB)",
        "Lesson 22 (213 KB)",
        "Lesson 23 (304 KB)",
        "Lesson 24 (239 KB)",
        "Lesson 25 (332 KB)",
        "Lesson 26 (263 KB)",
        "Lesson 27 (494 KB)"
      ],
      [
        "Lesson 28 (104 KB)",
        "Lesson 29 (203 KB)",
        "Lesson 30 (153 KB)",
        "Lesson 31 (174 KB)"
      ],
      [
        "Lesson 28 (92 KB)",
        "Lesson 29 (334 KB)",
        "Lesson 30",
        "Lesson 31",
        "Question paper Design (32 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-mass-communications-335",
    "title": "Mass Communications (335)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Mass-Communications-(335).aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "L-19-1",
      "L-19-2",
      "L-27B1",
      "L-27B2"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "Hindi",
            "English",
            "Hindi",
            "English"
          ],
          [
            "MASS COMMUNICATION CURRICULUM",
            "पाठ्य समर्गी - विहगन दृष्टि मे",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Mass Communication in English Medium (56 KB)",
            "जनसंचार",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Paper in English (26.8 KB)",
            "Sample Paper in Hindi (83.6 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- 1. Introduction to Communication",
            "- 1. संचार-परिचय",
            "Lesson 1",
            "L-1",
            "-",
            "-",
            "LG-1",
            "कार्यपत्रक 1",
            "WS 1"
          ],
          [
            "- 2. Mass Communication",
            "- 2. जनसंचार",
            "-",
            "L-2",
            "-",
            "-",
            "LG-2",
            "कार्यपत्रक 2",
            "WS 2"
          ],
          [
            "- 3. Role and Impact of Mass Media",
            "- 3",
            "-",
            "L-3",
            "-",
            "-",
            "LG-3",
            "कार्यपत्रक 3",
            "WS 3"
          ],
          [
            "- 4. Development Communication",
            "- 4. विकास संचार",
            "-",
            "L-4",
            "-",
            "-",
            "LG-4",
            "कार्यपत्रक 4",
            "WS-4"
          ],
          [
            "- 5. Introduction to Print Media",
            "- 5",
            "-",
            "L-5",
            "-",
            "-",
            "LG-5",
            "कार्यपत्रक 5",
            "WS-5"
          ],
          [
            "- 6. What is News?",
            "- 6. समाचार",
            "-",
            "L-6",
            "-",
            "-",
            "LG-6",
            "कार्यपत्रक 6",
            "WS-6"
          ],
          [
            "- 7. Reporting and Editing",
            "- 7. समाचार संकलन और सम्पादन",
            "-",
            "L-7",
            "-",
            "-",
            "LG-7",
            "कार्यपत्रक 7",
            "WS-7"
          ],
          [
            "- 8. Language Press in India",
            "- 8. भारत में भाषाई प्रेस",
            "-",
            "L-8",
            "-",
            "-",
            "LG-8",
            "कार्यपत्रक 8",
            "WS-8"
          ],
          [
            "- 9. Characteristics of Radio",
            "- 9. रेडियो की विशेषताएँ",
            "-",
            "L-9",
            "-",
            "-",
            "LG-9",
            "कार्यपत्रक 9",
            "WS-9"
          ],
          [
            "- 10. The Radio Station",
            "- 10. रेडियो स्टेशन",
            "-",
            "L-10",
            "-",
            "-",
            "LG-10",
            "कार्यपत्रक 10",
            "WS-10"
          ],
          [
            "- 11. Formats of Radio Programmes",
            "- 11. रेडियो कार्यक्रमों के फॉर्मेट",
            "-",
            "-",
            "-",
            "-",
            "LG-11",
            "कार्यपत्रक 11",
            "WS-11"
          ],
          [
            "- 12. Radio Programme Production",
            "- 12. रेडियो कार्यक्रम निर्माण",
            "-",
            "-",
            "-",
            "-",
            "LG-12",
            "कार्यपत्रक 12",
            "WS-12"
          ],
          [
            "- 13. Television in India",
            "- 13. भारत में टेलीविज़न",
            "-",
            "-",
            "-",
            "-",
            "LG-13",
            "कार्यपत्रक 13",
            "WS-13"
          ],
          [
            "- 14. Role of Television as a Mass Medium",
            "- 14. एक जन माध्यम के रुप में टेलीविज़न की भूमिका",
            "-",
            "L-14",
            "-",
            "-",
            "LG-14",
            "कार्यपत्रक 14",
            "WS-14"
          ],
          [
            "- 15. Television Channels",
            "- 15. टेलीविज़न चैनल",
            "-",
            "-",
            "-",
            "-",
            "LG-15",
            "कार्यपत्रक 15",
            "WS-15"
          ],
          [
            "- 16. Television Program Production",
            "- 16. टेलीविज़न कार्यक्रम निर्माण",
            "-",
            "L-16",
            "-",
            "-",
            "LG-16",
            "कार्यपत्रक 16",
            "WS-16"
          ],
          [
            "- 17. Advertising - An Introduction",
            "- 17. विज्ञापन : एक परिचय",
            "-",
            "L-17",
            "-",
            "-",
            "LG-17",
            "कार्यपत्रक 17",
            "WS-17"
          ],
          [
            "- 18. Advertising - An Industry",
            "- 18. विज्ञापन उद्योग",
            "-",
            "-",
            "-",
            "-",
            "LG-18",
            "कार्यपत्रक 18",
            "WS-18"
          ],
          [
            "- 19. Public Relations - An Introduction",
            "- 19. जनसंपर्क : एक परिचय",
            "-",
            "L-19-1 L-19-2",
            "-",
            "-",
            "LG-19",
            "कार्यपत्रक 19",
            "WS-19"
          ],
          [
            "- 20. Public Relations - Tools",
            "- 20. जनसंपर्क : उपकरण",
            "-",
            "L-20",
            "-",
            "-",
            "LG-20",
            "कार्यपत्रक 20",
            "WS-20"
          ],
          [
            "- 21. Characteristics of New Media",
            "- 21. न्यू मीडिया की विशिष्टता",
            "-",
            "-",
            "-",
            "-",
            "LG-21",
            "कार्यपत्रक 21",
            "WS-21"
          ],
          [
            "- 22. New Media: The Industry",
            "- 22. न्यू मीडिया : एक उद्योग",
            "-",
            "-",
            "-",
            "-",
            "LG-22",
            "कार्यपत्रक 22",
            "WS-22"
          ],
          [
            "- 23. New Media: Target Audience",
            "- 23. न्यू मीडिया का लक्षित वर्ग समूह",
            "-",
            "-",
            "-",
            "-",
            "LG-23",
            "कार्यपत्रक 23",
            "ws-23"
          ],
          [
            "- 24. New Media: Employment Opportunities",
            "- 24. न्यू मीडिया : रोजगार की संभावनाएं",
            "-",
            "-",
            "-",
            "-",
            "LG-24",
            "कार्यपत्रक 24",
            "WS-24"
          ],
          [
            "- 25A. Introduction to Traditional Media",
            "- 25A. परम्परागत माध्यम : एक परिचय",
            "-",
            "-",
            "-",
            "-",
            "LG-25A",
            "- कार्यपत्रक 25 A",
            "WS-25A"
          ],
          [
            "- 25B. Introduction to Photography",
            "- 25B. फोटोग्राफी : एक परिचय",
            "-",
            "L-25B",
            "-",
            "-",
            "LG-25B",
            "कार्यपत्रक 25 B",
            "WS-25B"
          ],
          [
            "- 26A. Types of Traditional Media",
            "- 26A. परम्परागत माध्यमों के प्रकार",
            "-",
            "-",
            "-",
            "-",
            "LG_26A",
            "कार्यपत्रक 26 A",
            "WS-26A"
          ],
          [
            "- 26B. The Camera",
            "- 26B. कैमरा",
            "-",
            "-",
            "-",
            "-",
            "LG-26B",
            "कार्यपत्रक 26 B",
            "WS-26B"
          ],
          [
            "- 27A. Comparison of Traditional Media with Electronic Media",
            "- 27A. परम्परागत माध्यम तथा इलेक्ट्रॉनिक माध्यम : तुलनात्मक अध्ययन",
            "-",
            "-",
            "-",
            "-",
            "LG-27A",
            "कार्यपत्रक 27 A",
            "WS-27A"
          ],
          [
            "- 27B. Photojournalism",
            "- 27B. फोटो पत्रकारिता",
            "-",
            "L-27B1 L-27B2",
            "-",
            "-",
            "LG-27B",
            "कार्यपत्रक 27 B",
            "WS-27B"
          ],
          [
            "- 28A. Communication through Traditional Media",
            "- 28A. परम्परागत माध्यमों द्वारा संप्रेषण",
            "-",
            "-",
            "-",
            "-",
            "LG-28A",
            "कार्यपत्रक 28 A",
            "WS-28A"
          ],
          [
            "- 28B. Role of a Photojournalist",
            "- 28B. फोटो पत्रकार की भूमिका",
            "-",
            "-",
            "-",
            "-",
            "LG-28B",
            "कार्यपत्रक 28 B",
            "WS-28B"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-mathematics-311",
    "title": "Mathematics (311)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Mathematics-(311).aspx",
    "paragraphs": [
      "1. Book 1 (Eng. Medium) (6569 KB)",
      "2. Book 2 (Eng. Medium) (7906 KB)",
      "1. Book 1 (Hindi Medium) (8171 KB)",
      "2. Book 2 (Hindi Medium) (7904 KB)",
      "L-1(1)",
      "L-1(2)",
      "L-1(3)",
      "L.1 (1)",
      "L.1 (2)",
      "L.1 (3)",
      "WS 1",
      "WS 1.1",
      "W S 1",
      "1. L-2",
      "WS 2",
      "WS 2.1",
      "L-6 (1)",
      "L-6(2)",
      "L-8 (1)",
      "L-8(2)",
      "L-9 (1)",
      "L-9(2)",
      "L-11(1)",
      "L-11(2)",
      "L-12 (1)",
      "L-12 (2)",
      "L-20(1)",
      "L-20(2)",
      "L-20(3)",
      "1. L-20 (Part1)",
      "2. L-20 (part2)",
      "L-25(0)",
      "L-25(1)",
      "L-25(2)",
      "L-25(3)",
      "L-26(1)",
      "L-26(2)",
      "L-27 (1)",
      "L-27(2)",
      "L-28(1)",
      "L-28(2)",
      "L-29(1)",
      "L-29(2)",
      "1. L-34(part1)",
      "2. L-34(Part2 )"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "1. Book 1 (Eng. Medium) (6569 KB) 2. Book 2 (Eng. Medium) (7906 KB)",
            "1. Book 1 (Hindi Medium) (8171 KB) 2. Book 2 (Hindi Medium) (7904 KB)",
            "Khan Academy Video Tutorials in Hindi Vesrion",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1 - Sets",
            "Lesson 1",
            "L-1(1) L-1(2) L-1(3)",
            "L.1 (1) L.1 (2) L.1 (3)",
            "-",
            "LG-1",
            "-",
            "WS 1 WS 1.1",
            "W S 1"
          ],
          [
            "2 - Relations and Functions-I",
            "Lesson 2",
            "L-2(1)",
            "1. L-2",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2 WS 2.1"
          ],
          [
            "3 - Trigonometric Functions-I",
            "Lesson 3",
            "L-3 (1)",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "4 - Trigonometric Functions-II",
            "Lesson 4",
            "L-4(1)",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "5 - Relation between Sides and Angles of a Triangle",
            "Lesson 5",
            "-",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "6 - Sequences and Series",
            "Lesson 6",
            "L-6 (1) L-6(2)",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "7 - Some Special Sequences",
            "Lesson 7",
            "-",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "WS 7"
          ],
          [
            "8 - Complex Numbers",
            "Lesson 8",
            "L-8 (1) L-8(2)",
            "L-8",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "WS 8"
          ],
          [
            "9 - Quadratic Equations and Linear Inequalities",
            "Lesson 9",
            "L-9 (1) L-9(2)",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "WS 9"
          ],
          [
            "10 - Principle of Mathematical Induction",
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "WS 10"
          ],
          [
            "11 - Permutations and Combinations",
            "Lesson 11",
            "L-11(1) L-11(2)",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "12 - Binomial Theorem",
            "Lesson 12",
            "L-12 (1) L-12 (2)",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "13 - Cartesian System of Rectangular Co-ordinates",
            "Lesson 13",
            "-",
            "L-13",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "14 - Straight Lines",
            "Lesson 14",
            "-",
            "-",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "15 - Circles",
            "Lesson 15",
            "-",
            "L-15",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16 - Conic Sections",
            "Lesson 16",
            "L-17(1)",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17 - Measures of Dispersion",
            "Lesson 17",
            "L-17 (1)",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18 - Random Experiments and Events",
            "Lesson 18",
            "-",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19 - Probability",
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20 - Matrices",
            "Lesson 20",
            "L-20(1) L-20(2) L-20(3)",
            "1. L-20 (Part1) 2. L-20 (part2)",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21 - Determinants",
            "Lesson 21",
            "L-21 (1)",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22 - Inverse of a Matrix and its Applications",
            "Lesson 22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "23 - Relation and Functions-II",
            "Lesson 23",
            "-",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "24 - Inverse Trigonometric Functions",
            "Lesson 24",
            "-",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS-24"
          ],
          [
            "25 - Limits and Continuity",
            "Lesson 25",
            "L-25(0) L-25(1) L-25(2) L-25(3)",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "26 - Differentiation",
            "Lesson 26",
            "L-26(1) L-26(2)",
            "-",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "27 - Differentiation of Trigonometric functions",
            "Lesson 27",
            "L-27 (1) L-27(2)",
            "-",
            "-",
            "LG-27",
            "-",
            "WS-27",
            "WS-27"
          ],
          [
            "28 - Differentiation of Exponential and Logarithmic Functions",
            "Lesson 28",
            "L-28(1) L-28(2)",
            "-",
            "-",
            "LG-28",
            "-",
            "WS-28",
            "WS-28"
          ],
          [
            "29 - Application of Derivatives",
            "Lesson 29",
            "L-29(1) L-29(2)",
            "-",
            "-",
            "LG-29",
            "-",
            "WS-29",
            "WS-29"
          ],
          [
            "30 - Integration",
            "Lesson 30",
            "-",
            "-",
            "-",
            "LG-30",
            "-",
            "WS-30",
            "WS-30"
          ],
          [
            "31 - Definite Integrals",
            "Lesson 31",
            "-",
            "-",
            "-",
            "LG-31",
            "-",
            "WS-31",
            "WS-31"
          ],
          [
            "32 - Differential Equations",
            "Lesson 32",
            "-",
            "-",
            "-",
            "LG-32",
            "-",
            "WS-32",
            "WS-32"
          ],
          [
            "33 - Introduction to 3-D",
            "Lesson 33",
            "-",
            "-",
            "-",
            "LG-33",
            "-",
            "WS-33",
            "WS-33"
          ],
          [
            "34 - Vectors",
            "Lesson 34",
            "1. L-34(part1) 2. L-34(Part2 )",
            "-",
            "-",
            "LG-34",
            "-",
            "WS-34",
            "WS-34"
          ],
          [
            "35 - Plane",
            "Lesson 35",
            "-",
            "-",
            "-",
            "LG-35",
            "-",
            "WS-35",
            "WS-35"
          ],
          [
            "36 - Straight Line",
            "Lesson 36",
            "-",
            "-",
            "-",
            "LG-36",
            "-",
            "WS-36",
            "WS-36"
          ],
          [
            "Lesson-37-Linear Programming",
            "Lesson 37",
            "-",
            "-",
            "-",
            "LG-37",
            "-",
            "WS-37",
            "WS-37"
          ],
          [
            "3Lesson-38-Mathematical Reasoning",
            "Lesson 38",
            "Sample Question Paper & Marking Scheme",
            "-",
            "-",
            "LG-38",
            "-",
            "WS-38",
            "WS-38"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-physics-312",
    "title": "Physics (312)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Physics-(312).aspx",
    "paragraphs": [
      "Lesson 3",
      "1. Part 01 Electric Current",
      "2. Part 2 Ohm's law",
      "3. Part 03 Resistance and Resistivity",
      "4. Part 04 Grouping of Resistors",
      "5. Part 5 Color Coding of Resistances",
      "6. Part 6 Electromotive Force",
      "7. Part 07 Kirchhoff's Rule",
      "8. Part 08 Wheatstone Bridge",
      "1. L-24(Part-1)",
      "2. Rutherford's Scattering Experiment Part 01",
      "3. Bohr's Model of Atom Part 02",
      "4. Energy of an Electron in an Atom Part - 03",
      "1. L-28",
      "2. Conductors, Insulators and Semiconductors, Part 01",
      "3. Types of Semiconductors Part 02",
      "4. Types of Diode, Part - 05",
      "5. Transistor Part - 06",
      "6. Part VII Transistor Configuration",
      "1. Part 01 Rectifier",
      "2. Part 02 Zener Diode",
      "3. Part 03 Amplifier",
      "4. Part 04 Switch",
      "5. Part 5 Oscillator"
    ],
    "lists": [
      [
        "Book 1 (3.87 MB)",
        "Book 2 (4.4 MB)",
        "Book 3 (2.29 MB)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 (Eng. Medium) (3.22 MB)",
            "Book 1 (Hindi Medium) (6.98 MB)",
            "-",
            "--",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book 2 (Eng. Medium) (5.69 MB)",
            "Book 2 (Hindi Medium) (6.54 MB)",
            "-",
            "--",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lab Manual (Eng. Medium) (2.69 MB)",
            "Lab Manual (Hindi Medium) (1.69 MB)",
            "-",
            "--",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1 - Units, Dimensions and Vectors",
            "Lesson 1",
            "1. L-1(part-1) 2. L-2(part-2) 3. L-3(part-3) 4. L-4(part-4)",
            "1. L.1 2. L.1 (part2)",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "2 - Motion in a Straight Line",
            "Lesson 2",
            "1. L-2 (part-1) 2. L-2(part-2) 3. L-2(part-3)",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "3 - Laws of Motion",
            "Lesson 3",
            "1. L-3(Part-1)",
            "L.3",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "4 - Motion in a Plane",
            "Lesson 4",
            "1. L-4(Part-1)",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS 4"
          ],
          [
            "5 - Gravitation",
            "Lesson 5",
            "1. L-5 (part -1)",
            "1. L-5(part1) 2. L-5(part2) 3 .L-5(part3)",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS 5"
          ],
          [
            "6 - Work, Energy and Power",
            "Lesson 6",
            "1. L-6 (part-1) 2. L-6 (Part-2)",
            "L-6 (part1) L-6 (Part2)",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS 6"
          ],
          [
            "7 - Motion of a Rigid Body",
            "Lesson 7",
            "1. L-7 (part-1) 2. L-7 (part-2)",
            "L-7",
            "-",
            "LG-7",
            "-",
            "WS 7",
            "WS 7"
          ],
          [
            "8 - Elastic Properties of Solids",
            "Lesson 8",
            "1. L-8 (Part-1) 2. L-8 (Part-2) 3. L-8 (Part-3) 4. States Of matter 5. Hooke's Law",
            "Aud-8",
            "-",
            "LG-8",
            "-",
            "WS 8",
            "WS 8"
          ],
          [
            "9 - Properties of Fluids",
            "Lesson 9",
            "1 .Hydrostatic Pressure Part - 01 2. Pascal's Law Part 04",
            "-",
            "-",
            "LG-9",
            "-",
            "WS 9",
            "WS 9"
          ],
          [
            "10 - Kinetic Theory of Gases",
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS 10",
            "WS 10"
          ],
          [
            "11 - Thermodynamics",
            "Lesson 11",
            "-",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS 11"
          ],
          [
            "12 - Heat Transfer and Solar Energy",
            "Lesson 12",
            "-",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS 12"
          ],
          [
            "13 - Simple Harmonic Motion",
            "Lesson 13",
            "-",
            "-",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS 13"
          ],
          [
            "14 - Wave Phenomena",
            "Lesson 14",
            "1. L-14 (part1)",
            "L.14 (part1) L.14 (part2)",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS 14"
          ],
          [
            "15 - Electric Charge and Electric Field",
            "Lesson 15",
            "1. L-15 2. L-15 (Part-1) 3. Part 2 COULOMB'S LAW 4. Part 3 Electric Field Lines 5. Part 4 Electric Fields Due to a Dipole",
            "1. L.15 2. L.15 (part1) 3. L-15 (part 2)",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS 15"
          ],
          [
            "16 - Electric Potential and Capacitors",
            "Lesson 16",
            "-",
            "L.16",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS 16"
          ],
          [
            "17 - Electric Current",
            "Lesson 17",
            "1. Part 01 Electric Current 2. Part 2 Ohm's law 3. Part 03 Resistance and Resistivity 4. Part 04 Grouping of Resistors 5. Part 5 Color Coding of Resistances 6. Part 6 Electromotive Force 7. Part 07 Kirchhoff's Rule 8. Part 08 Wheatstone Bridge",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS 17"
          ],
          [
            "18 - Magnetism and Magnetic Effect of Electric Current",
            "Lesson 18",
            "1. L-18 (Part -1) 2. L-18 (part -2)",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS 18"
          ],
          [
            "19 - Electromagnetic Induction and Alternating Current",
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS 19"
          ],
          [
            "20 - Reflection and Refraction of Light",
            "Lesson 20",
            "L-20(Part-1)",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS 20"
          ],
          [
            "21 - Dispersion and Scattering of light",
            "Lesson 21",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS 21"
          ],
          [
            "22 - Wave Phenomena and Light",
            "Lesson 22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS 22"
          ],
          [
            "23 - Optical Instruments",
            "Lesson 23",
            "-",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS 23"
          ],
          [
            "24 - Structure of Atom",
            "Lesson 24",
            "1. L-24(Part-1) 2. Rutherford's Scattering Experiment Part 01 3. Bohr's Model of Atom Part 02 4. Energy of an Electron in an Atom Part - 03",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS 24"
          ],
          [
            "25 - Dual Nature of Radiation and Matter",
            "Lesson 25",
            "-",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS 25"
          ],
          [
            "26 - Nuclei and Radioactivity",
            "Lesson 26",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS 26"
          ],
          [
            "27 - Nuclear Fission and Fusion",
            "Lesson 27",
            "-",
            "-",
            "-",
            "LG-27",
            "-",
            "WS-27",
            "WS 27"
          ],
          [
            "28 - Semiconductors and Semiconducting Devices",
            "Lesson 28",
            "1. L-28 2. Conductors, Insulators and Semiconductors, Part 01 3. Types of Semiconductors Part 02 4. Types of Diode, Part - 05 5. Transistor Part - 06 6. Part VII Transistor Configuration",
            "-",
            "-",
            "L G-28",
            "-",
            "WS-28",
            "WS 28"
          ],
          [
            "29 - Applications of Semiconductor Devices",
            "Lesson 29",
            "1. Part 01 Rectifier 2. Part 02 Zener Diode 3. Part 03 Amplifier 4. Part 04 Switch 5. Part 5 Oscillator",
            "-",
            "-",
            "LG-29",
            "-",
            "WS-29",
            "WS 29"
          ],
          [
            "30 - Communication Systems",
            "Lesson 30",
            "-",
            "-",
            "-",
            "LG-30",
            "-",
            "WS-30",
            "WS 30"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-sanskrit-309",
    "title": "Sanskrit (309)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Sanskrit-(309).aspx",
    "paragraphs": [
      "Please, follow the links below for details:"
    ],
    "lists": [
      [
        "Book 1",
        "Book 2",
        "Module 1",
        "Module 2"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Topic",
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit Contents (38 KB)",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1 - जीवन संदेशः",
            "",
            "",
            "-",
            "-",
            "LG-1",
            "WS 1"
          ],
          [
            "2 - यदि जानासि तद् वद",
            "",
            "-",
            "L-2",
            "-",
            "LG-2",
            "WS 2"
          ],
          [
            "3 - आरोग्यं परमं सुखम्",
            "",
            "-",
            "L-3",
            "-",
            "LG-3",
            "WS 3"
          ],
          [
            "4 - वाचां मण्डनं सत्यम्",
            "",
            "",
            "-",
            "-",
            "LG-4",
            "WS 4"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "5 - अतिलोभः न कर्त्तव्यः",
            "",
            "-",
            "-",
            "-",
            "LG-5",
            "WS 5"
          ],
          [
            "6 - राजते खलु कन्याकुमारी",
            "",
            "",
            "-",
            "-",
            "LG-6",
            "WS 6"
          ],
          [
            "7 - एतद् उपास्यम्",
            "",
            "-",
            "-",
            "-",
            "LG-7",
            "WS-7"
          ],
          [
            "8 - परार्थे आत्मोत्सर्गः",
            "",
            "",
            "-",
            "-",
            "LG-8",
            "WS-8"
          ],
          [
            "9 - काले फलति सौभाग्यम्",
            "",
            "-",
            "-",
            "-",
            "LG-9",
            "WS-9"
          ],
          [
            "10 - पतन्ति परपीडकाः",
            "",
            "-",
            "-",
            "-",
            "LG-10",
            "WS-10"
          ],
          [
            "11 - अनुच्छेदलेखनम्",
            "",
            "-",
            "-",
            "-",
            "LG-11",
            "WS-11"
          ],
          [
            "12 - संवादलेखनम्",
            "",
            "-",
            "-",
            "-",
            "LG-12",
            "WS-12"
          ],
          [
            "13 - वर्षर्तुवर्णनम्",
            "",
            "-",
            "-",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "14 - अमृतस्य पन्थाः",
            "",
            "-",
            "-",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "15 - हिमालयो नाम नगाधिराजः",
            "",
            "-",
            "-",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "16 - मानो हि महतां धनम्",
            "",
            "-",
            "-",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "17 - कल्पनाकीर्तिः विजयते",
            "",
            "-",
            "-",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "18 - पर्यावरणस्य संरक्षणम्",
            "",
            "-",
            "-",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "19 - क्रोधोऽनर्थकारकः",
            "",
            "-",
            "-",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "20 - अनन्तःज्ञानसागरः",
            "",
            "-",
            "-",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "21 - शल्यचिकित्साजनकः सुश्रुतः",
            "",
            "-",
            "-",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "22 - कष्टं न्यासस्य रक्षणम्",
            "",
            "-",
            "-",
            "-",
            "LG-22",
            "WS-22"
          ],
          [
            "23 - हृदय परिवर्तनम्",
            "",
            "-",
            "-",
            "-",
            "LG-23",
            "WS-23"
          ],
          [
            "24 - पत्रं लिखामः",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-24"
          ],
          [
            "25 - परियोजना-निर्माणम्",
            "",
            "-",
            "-",
            "-",
            "-",
            "WS-25"
          ],
          [
            "26A - समसामयिकं संस्कृतसाहित्यम्",
            "",
            "-",
            "-",
            "-",
            "LG-26A",
            "WS-26A"
          ],
          [
            "27A - भारतीयज्ञानविज्ञानपरम्परा",
            "",
            "-",
            "-",
            "-",
            "LG-27A",
            "WS-27A"
          ],
          [
            "28A - संस्कृतम् अन्याः भारतीयाः भाषाः च",
            "",
            "-",
            "-",
            "-",
            "LG-28A",
            "WS-28A"
          ],
          [
            "29A - भारतीयसंस्कृतौ संस्काराः",
            "",
            "-",
            "-",
            "-",
            "LG-29A",
            "WS-29A"
          ],
          [
            "26B - संस्कृतस्य प्रयोजनमूलकता",
            "",
            "-",
            "-",
            "-",
            "LG-26B",
            "WS-26B"
          ],
          [
            "27B - जनसचारमाध्यमः",
            "",
            "-",
            "-",
            "-",
            "LG-27B",
            "WS-27B"
          ],
          [
            "28B - संस्कृतपत्रकारिता",
            "",
            "-",
            "-",
            "-",
            "LG-28B",
            "WS-28B"
          ],
          [
            "29B - पत्रिकाप्रारूपम्",
            "",
            "-",
            "-",
            "-",
            "LG-29B",
            "WS-29B"
          ],
          [
            "30 - मुद्रणत्रुटिशोधनम्",
            "",
            "-",
            "-",
            "LG-30",
            "WS-30"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-urdu-306",
    "title": "Urdu (306)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/Urdu-(306).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Book 1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "LG-1",
            "WS 1"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "LG-2",
            "WS 2"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "LG-3",
            "WS 3"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "LG-4",
            "WS 4"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "LG-5",
            "WS 5"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "LG-6",
            "WS 6"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "LG-7",
            "WS-7"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "LG-8",
            "WS-8"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "LG-9",
            "WS-9"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "LG-11",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "LG-12",
            "WS-12"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "Book 2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "Lesson 21",
            "-",
            "-",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "Lesson 22",
            "-",
            "-",
            "-",
            "LG-22",
            "WS-22"
          ],
          [
            "Lesson 23",
            "-",
            "-",
            "-",
            "LG-23",
            "WS-23"
          ],
          [
            "Lesson 24",
            "-",
            "-",
            "-",
            "LG-24",
            "WS-24"
          ],
          [
            "Lesson 25",
            "-",
            "-",
            "-",
            "LG-25",
            "WS-25"
          ],
          [
            "Lesson 26",
            "-",
            "-",
            "-",
            "LG-26",
            "WS-26"
          ],
          [
            "Lesson 27",
            "-",
            "-",
            "-",
            "LG-27",
            "Ws-27"
          ],
          [
            "Lesson 28",
            "-",
            "-",
            "-",
            "LG-28",
            "WS-28"
          ],
          [
            "Book 3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 29 A",
            "-",
            "-",
            "-",
            "LG-29A",
            "WS-29A"
          ],
          [
            "Lesson 29 B",
            "-",
            "-",
            "-",
            "LG-29B",
            "WS-29B"
          ],
          [
            "Lesson 30 A",
            "-",
            "-",
            "-",
            "LG-30A",
            "WS-30 A"
          ],
          [
            "Lesson 30 B",
            "-",
            "-",
            "-",
            "LG-30B",
            "WS-30 B"
          ],
          [
            "Lesson 31 A",
            "-",
            "-",
            "-",
            "LG-31A",
            "WS-31 A"
          ],
          [
            "Lesson 31 B",
            "-",
            "-",
            "-",
            "LG-31B",
            "WS-31 B"
          ],
          [
            "Lesson 32 A",
            "-",
            "-",
            "-",
            "LG-32A",
            "WS-32 A"
          ],
          [
            "Lesson 32 B",
            "-",
            "-",
            "-",
            "LG-32B",
            "WS-32 B"
          ],
          [
            "Lesson 33 A",
            "-",
            "-",
            "-",
            "LG-33A",
            "WS-33 A"
          ],
          [
            "Lesson 33 B",
            "-",
            "-",
            "-",
            "LG-33B",
            "WS-33 B"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-arabic-341",
    "title": "Arabic_341",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/arabic_341.aspx",
    "paragraphs": [
      "Please, follow the links below for details:"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Arabic Book (4.8 MB)",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-"
          ],
          [
            "- Lesson 1.",
            "-",
            "-",
            "-",
            "-",
            "WS 1"
          ],
          [
            "- Lesson 2.",
            "-",
            "-",
            "-",
            "-",
            "WS 2"
          ],
          [
            "- Lesson 3.",
            "-",
            "-",
            "-",
            "-",
            "WS 3"
          ],
          [
            "- Lesson 4.",
            "-",
            "-",
            "-",
            "-",
            "WS 4"
          ],
          [
            "- Lesson 5.",
            "-",
            "-",
            "-",
            "-",
            "WS 5"
          ],
          [
            "- Lesson 6.",
            "-",
            "-",
            "-",
            "-",
            "WS 6"
          ],
          [
            "- Lesson 7.",
            "-",
            "-",
            "-",
            "-",
            "WS 7"
          ],
          [
            "- Lesson 8.",
            "-",
            "-",
            "-",
            "-",
            "WS 8"
          ],
          [
            "- Lesson 9.",
            "-",
            "-",
            "-",
            "-",
            "WS 9"
          ],
          [
            "- Lesson 10.",
            "-",
            "-",
            "-",
            "-",
            "WS 10"
          ],
          [
            "- Lesson 11.",
            "-",
            "-",
            "-",
            "-",
            "WS 11"
          ],
          [
            "- Lesson 12.",
            "-",
            "-",
            "-",
            "-",
            "WS-12"
          ],
          [
            "- Lesson 13.",
            "-",
            "-",
            "-",
            "-",
            "WS-13"
          ],
          [
            "- Lesson 14.",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "- Lesson 15.",
            "-",
            "-",
            "-",
            "-",
            "WS-15"
          ],
          [
            "- Lesson 16.",
            "-",
            "-",
            "-",
            "-",
            "WS-16"
          ],
          [
            "- Lesson 17.",
            "-",
            "-",
            "-",
            "-",
            "WS-17"
          ],
          [
            "- Lesson 18.",
            "-",
            "-",
            "-",
            "-",
            "WS-18"
          ],
          [
            "- Lesson 19.",
            "-",
            "-",
            "-",
            "-",
            "WS-19"
          ],
          [
            "- Lesson 20.",
            "-",
            "-",
            "-",
            "-",
            "WS-20"
          ],
          [
            "- Lesson 21.",
            "-",
            "-",
            "-",
            "-",
            "WS-21"
          ],
          [
            "- Lesson 22.",
            "-",
            "-",
            "-",
            "-",
            "WS-22"
          ],
          [
            "- Lesson 23.",
            "-",
            "-",
            "-",
            "-",
            "WS-23"
          ],
          [
            "- Lesson 24.",
            "-",
            "-",
            "-",
            "-",
            "WS-24"
          ],
          [
            "- Lesson 25.",
            "-",
            "-",
            "-",
            "-",
            "WS-25"
          ],
          [
            "- Glossary",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-basics-of-transportation-379",
    "title": "Basics of Transportation (379)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/basics-of-transportation-(379).aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Curriculum",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Book-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Pre-Pages-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1 (Transportation & Mobility)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2 (Types of Transport Modes)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3 (Essentials of Transport)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4 (Concept of Multi Modal Transport)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5 (Freight Forwarder & MMLP)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6 (Introduction to Consolidation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-7 (Consolidation: Importance & Limitations)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-8 (Shipper's and Buyer's Consolidation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-9 (Modes of Transportation for Consolidation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10 (Air Consolidation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-11 (Ocean Consolidation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-12 (Road Consolidation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13 (Inbound and Outbound Documentation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-14 (Quality Check and Inventory Documentation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-15 (Transport Coordination)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-16 (Transportation Requirements)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-17 (Route Optimization)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-18 (Transport Policies in India)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-19 (Cargo Arrangement and Consolidation Charge)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-20 (Goods and Services Tax)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-21 (Documentation for GST Application)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-22 (GST and Modes of Transportation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-23 (Filing an E-way Bill)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-24 (Bill of Lading and Bill of Entry)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper & Marking Scheme",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-bengali-medium-srsecondary",
    "title": "Bengali_medium_srsecondary",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/bengali_medium_srsecondary.aspx",
    "paragraphs": [
      "Geography 316",
      "Biology 314",
      "Chemistry 313",
      "History 315",
      "Mathematics 311",
      "Physics 312",
      "Political Science 317",
      "Sociology 331"
    ],
    "lists": [],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-bgp",
    "title": "bgp",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/bgp.aspx",
    "paragraphs": [],
    "lists": [
      [
        "Veda Adhyayan Book 1 (4774 KB)",
        "Veda Adhyayan Book 2 (4774 KB)"
      ],
      [
        "Sanskrit Vyakarana Book 1 (5133 KB)",
        "Sanskrit Vyakarana Book 2 (3774 KB)",
        "Sanskrit Vyakarana Book 3 (3774 KB)"
      ],
      [
        "Bharatiya Darshan Book 1 (3133 KB)",
        "Bharatiya Darshan Book 2 (3774 KB)"
      ],
      [
        "Sanskrit Sahitya Book 1 (3133 KB)",
        "Sanskrit Sahitya Book 2 (3774 KB)",
        "Sanskrit Sahitya Book 3 (3774 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-bharatiya-darshan-347",
    "title": "Bharatiya Darshan (347)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/bharatiya-darshan-(347).aspx",
    "paragraphs": [
      "Please, follow the links below for details:"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Bharatiya Darshan Book 1 (3133 KB)",
            "Book1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Bharatiya Darshan Book 2 (3774 KB)",
            "Book2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "पाठ-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "पाठ-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "पाठ-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "पाठ-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "पाठ-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "पाठ-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "पाठ-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "पाठ-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "पाठ-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "पाठ-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "पाठ-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "पाठ-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "पाठ-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "पाठ-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "पाठ-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "पाठ-25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26",
            "पाठ-26",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 27",
            "पाठ-27",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-bhoti-language-380",
    "title": "Bhoti Language (380)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/bhoti-language-(380).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "CURRICULUM",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learing Outcome",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-bodh-darshan-381",
    "title": "Bodh Darshan (381)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/bodh-darshan-(381).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "CURRICULUM",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Gramodyog Rojgar Yojana",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learing Outcome",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-business-studies-319-new",
    "title": "Business Studies (319)-New",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/business-studies-(319)-new.aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Lesson-1 (NATURE AND SCOPE OF BUSINESS)",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-2 (BUSINESS SUPPORT SERVICES)",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-3 (BUSINESS ENVIRONMENT)",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-4 (FORMS OF BUSINESS ORGANISATIONS)",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-5 (COMPANY FORM OF BUSINESS ORGANISATION)",
            "पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-6 (FUNDAMENTALS OF MANAGEMENT)",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-7 (PLANNING AND ORGANISING)",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-8 (STAFFING AND DIRECTING)",
            "पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-9 (CO-ORDINATION AND CONTROLLING)",
            "पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-10 (FINANCIAL PLANNING AND MANAGEMENT)",
            "पाठ-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-11 (SHORT TERM SOURCES OF FINANCE)",
            "पाठ-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-12 (LONG-TERM SOURCES OF BUSINESS FINANCE)",
            "पाठ-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-13 (THE FINANCIAL MARKET)",
            "पाठ-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-14 (INTRODUCTION TO MARKETING)",
            "पाठ-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-15 (THE MARKETING MIX)",
            "पाठ-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-16 (ADVERTISING AND SALESMANSHIP)",
            "पाठ-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-17 (CONSUMER PROTECTION)",
            "पाठ-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-18 (INTERNAL TRADE)",
            "पाठ-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-19 (EXTERNAL TRADE)",
            "पाठ-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-20 (SELF-EMPLOYMENT)",
            "पाठ-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-21 (JOB EMPLOYMENT)",
            "पाठ-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-22 (SKILL DEVELOPMENT)",
            "पाठ-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-23 (MODERN MODES OF BUSINESS)",
            "पाठ-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-early-childhood-care-and-education-376",
    "title": "Early Childhood Care and Education 376",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/early-childhood-care-and-education-376.aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "Pre- Page",
      "Book-1",
      "1. Childhood in India : Basic Concept",
      "2. Profile of Early Childhood)",
      "3. Social Contexts and How Children Grow",
      "Pre-Page Book2",
      "Book-2",
      "1. Early Teaching and Learning- Lesson 13",
      "2. Language Development through Creative Methods Part-1- Lesson 13",
      "3. Language Development through Creative Methods Part-2- Lesson 13"
    ],
    "lists": [
      [
        "Pre- Page Book1"
      ],
      [
        "Curriculum"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "हिंदी",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Pre- Page Book1",
            "Pre- Page Book-1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum",
            "Curriculum",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Early Childhood Care and Education: Meaning and Significance",
            "अध्याय-1",
            "L - 1, Part - 03",
            "-",
            "-",
            "LG-1",
            "-",
            "-",
            "WS-1"
          ],
          [
            "Early Childhood in India",
            "अध्याय-2",
            "1. Childhood in India : Basic Concept 2. Profile of Early Childhood) 3. Social Contexts and How Children Grow",
            "-",
            "-",
            "LG-2",
            "-",
            "-",
            "-"
          ],
          [
            "Needs and Rights of Children",
            "अध्याय-3",
            "-",
            "Aud-3",
            "-",
            "LG-3",
            "-",
            "-",
            "WS-3"
          ],
          [
            "ECCE Policies, Schemes and Programmes in India",
            "अध्याय-4",
            "-",
            "-",
            "-",
            "LG-4",
            "-",
            "-",
            "WS-4"
          ],
          [
            "Issues and Directions in ECCE",
            "अध्याय-5",
            "-",
            "-",
            "-",
            "LG-5",
            "-",
            "-",
            "WS-5"
          ],
          [
            "Growth and development",
            "अध्याय-6",
            "1. L - 6,Part - 01) 2. L - 6,Part - 02 3. L - 6, Part - 03)",
            "-",
            "-",
            "LG-6",
            "-",
            "-",
            "WS-6"
          ],
          [
            "Domains of Development",
            "अध्याय-7",
            "1. L-7 Part 1 2. L-7 Part 2 3. L-7 Part 3",
            "-",
            "-",
            "LG-7",
            "-",
            "-",
            "WS-7"
          ],
          [
            "Stages of Child Development: Prenatal and Birth to Three Years",
            "अध्याय-8",
            "-",
            "-",
            "-",
            "LG-8",
            "-",
            "-",
            "WS-8"
          ],
          [
            "Stages of Child Development: Three to Six Years and Six to Eight Years",
            "अध्याय-9",
            "1. L- 9,Part-01 2. L- 9,Part-02 3. L- 9,Part-04",
            "-",
            "-",
            "LG-9",
            "-",
            "-",
            "WS-9"
          ],
          [
            "Pre-Page Book2",
            "Pre-Page Book2 Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Care of Children in Early Years",
            "अध्याय-10",
            "1. L-10 (P-1) 2. L-10 (P-2)",
            "-",
            "-",
            "LG-10",
            "-",
            "-",
            "WS-10"
          ],
          [
            "Play and Early Learning",
            "अध्याय-11",
            "Lesson-11,Part-04 (Creating Appropriate Environments)",
            "-",
            "-",
            "LG-11",
            "-",
            "-",
            "WS-11"
          ],
          [
            "Planning Developmentally Appropriate ECCE Curriculum",
            "अध्याय-12",
            "1. L--12- Part-01 2. (L- 12,Part 1) 3. L-12 Part 03 4. L- 12,Part 4)",
            "-",
            "-",
            "LG-12",
            "-",
            "-",
            "WS-12"
          ],
          [
            "How Children Learn",
            "अध्याय-13",
            "1. Early Teaching and Learning- Lesson 13 2. Language Development through Creative Methods Part-1- Lesson 13 3. Language Development through Creative Methods Part-2- Lesson 13",
            "-",
            "-",
            "LG-13",
            "-",
            "-",
            "WS-13"
          ],
          [
            "Methods of Child Study",
            "अध्याय-14",
            "-",
            "-",
            "-",
            "LG-14",
            "-",
            "-",
            "WS-14"
          ],
          [
            "Profile of an ECCE Centre",
            "अध्याय-15",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "-",
            "WS-15"
          ],
          [
            "Administration and Managementof ECCE Centre",
            "अध्याय-16",
            "-",
            "-",
            "-",
            "LG-16",
            "-",
            "-",
            "WS-16"
          ],
          [
            "Qualities and Role of an ECCE Teacher",
            "अध्याय-17",
            "-",
            "-",
            "-",
            "LG-17",
            "-",
            "-",
            "WS-17"
          ],
          [
            "Involvement of Parents and Community",
            "अध्याय-18",
            "-",
            "-",
            "-",
            "LG-18",
            "-",
            "-",
            "WS-18"
          ],
          [
            "Smooth Transitions",
            "अध्याय-19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "-",
            "WS-19"
          ],
          [
            "Understanding Diversity",
            "अध्याय-20",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "-",
            "WS-20"
          ],
          [
            "Inclusion: Concept and Practices",
            "अध्याय-21",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "-",
            "WS-21"
          ],
          [
            "Early Identification and Intervention",
            "अध्याय-22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "-",
            "WS-22"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Manual",
            "Prcatical Manual",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-employability-skills-350",
    "title": "Employability Skills (350",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/employability-skills-(350.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "हिंदी",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1",
            "-",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-english-302-new",
    "title": "English (302)-New",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/english-(302)-new.aspx",
    "paragraphs": [
      "Curriculum",
      "Book-1 Content-1",
      "Book-2 Content-2",
      "L-11",
      "WS-12",
      "16 -Reading with Understanding (Stress before Examination)",
      "19 -Reading with Understanding (International Fight Against Drug Abuse and Illicit Trafficking)",
      "20 -Reading with Understanding (Losar and Bihu)"
    ],
    "lists": [
      [
        "Material in DAISY Format",
        "Click to Download Book"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in DAISY Format Click to Download Book"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "English",
            "Material in PDF -",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide English",
            "Worksheet English"
          ],
          [
            "Curriculum",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book-1 Content-1 Book-2 Content-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1 -The Crow and the Deer",
            "",
            "-",
            "L-1",
            "-",
            "LG-1",
            "WS 1"
          ],
          [
            "2 - Mary Kom's Interview",
            "",
            "-",
            "L-2",
            "-",
            "LG-2",
            "WS 2"
          ],
          [
            "3 - An Astrologer's Day",
            "",
            "-",
            "L-3",
            "-",
            "LG-3",
            "WS 3"
          ],
          [
            "4 - Bholi",
            "",
            "-",
            "L-4",
            "-",
            "LG-4",
            "WS-4"
          ],
          [
            "5 - Ecology and Environment",
            "",
            "-",
            "L-5",
            "-",
            "LG-5",
            "WS-5"
          ],
          [
            "6 - Andha Yug",
            "",
            "-",
            "L-6",
            "-",
            "LG-6",
            "WS-6"
          ],
          [
            "7 - After Twenty Years",
            "",
            "-",
            "L-7",
            "-",
            "LG-7",
            "WS-7"
          ],
          [
            "8 -The Necklace",
            "",
            "",
            "L-8",
            "-",
            "LG-8",
            "WS 8"
          ],
          [
            "9 -Three questions",
            "",
            "",
            "L-9",
            "-",
            "LG-9",
            "WS 9"
          ],
          [
            "10 - Of Studies",
            "",
            "-",
            "L-10",
            "-",
            "LG-10",
            "WS 10"
          ],
          [
            "11 - Night of the Scorpion",
            "",
            "L-11",
            "L-11",
            "-",
            "LG-11",
            "WS-11"
          ],
          [
            "12 - Where the Mind is without Fear",
            "",
            "-",
            "L-12",
            "-",
            "LG-12",
            "WS-12"
          ],
          [
            "13 - If",
            "",
            "-",
            "L-13",
            "-",
            "LG-13",
            "WS-13"
          ],
          [
            "14 - The Bazaars of Hyderabad",
            "",
            "-",
            "L-14",
            "-",
            "LG-14",
            "WS-14"
          ],
          [
            "15 - Reading with Understanding (Thimakka & Biomedical Waste Management)",
            "",
            "-",
            "L-15",
            "-",
            "LG-15",
            "WS-15"
          ],
          [
            "16 -Reading with Understanding (Stress before Examination)",
            "",
            "-",
            "L-16",
            "-",
            "LG-16",
            "WS-16"
          ],
          [
            "17 - Kabir and Thirvalluvar",
            "",
            "-",
            "L-17",
            "-",
            "LG-17",
            "WS-17"
          ],
          [
            "18 -Reading with Understanding (Nation Builders of India)",
            "",
            "-",
            "L-18",
            "-",
            "LG-18",
            "WS-18"
          ],
          [
            "19 -Reading with Understanding (International Fight Against Drug Abuse and Illicit Trafficking)",
            "",
            "-",
            "L-19",
            "-",
            "LG-19",
            "WS-19"
          ],
          [
            "20 -Reading with Understanding (Losar and Bihu)",
            "",
            "-",
            "L-20",
            "-",
            "LG-20",
            "WS-20"
          ],
          [
            "21 - Kalidas",
            "",
            "-",
            "L-21",
            "-",
            "LG-21",
            "WS-21"
          ],
          [
            "22 - Face-to-Face Communication",
            "",
            "-",
            "L-22",
            "-",
            "LG-22",
            "WS-22"
          ],
          [
            "23 - Writing Letters",
            "",
            "-",
            "L-23",
            "-",
            "LG-23",
            "WS-23"
          ],
          [
            "24 - Writing Emails",
            "",
            "-",
            "L-24",
            "-",
            "LG-24",
            "WS-24"
          ],
          [
            "25 - Writing Reports",
            "",
            "-",
            "L-25",
            "-",
            "LG-25",
            "WS-25"
          ],
          [
            "26 - Writing Job Applications",
            "",
            "-",
            "L-26A",
            "-",
            "LG-26A",
            "WS-26"
          ],
          [
            "27 - Appearing for an Interview",
            "",
            "-",
            "L-27A",
            "-",
            "LG-27A",
            "WS-27"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "L-22",
            "-",
            "LG-22",
            "WS-22"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-entrepreneurship-349",
    "title": "Entrepreneurship (349)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/entrepreneurship-(349).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "हिंदी",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Manual",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-enviornmental-science-333",
    "title": "Enviornmental Science (333)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/enviornmental-science-(333).aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "1. Origin of Earth and Evolution of the Environment (227 KB)",
      "1. पृथ्वी का उद् भव एवं पर्यावरण का विकास (272 KB)",
      "WS 1",
      "WS 1",
      "L- 2 Part 01",
      "L-02 Part 02",
      "Lesson 3 Part 1",
      "Lesson 4 Part 1",
      "Lesson 4 Part 2",
      "Lesson 6 Part 01",
      "Lesson 6 Part 02",
      "7. Human Modified Ecosystems (161 KB)",
      "7. मानव रूपांतरित पारितंत्र (161 KB)",
      "WS 7",
      "WS 7",
      "9. Deforestation (290 KB)",
      "9. वनोन्मूलन (290 KB)",
      "Lesson 10 (Part 1)",
      "Lesson 10 (Part 2)",
      "Lesson 11 Environment and Health Part II",
      "Lesson 11 Environment and Health Part II",
      "1. L-11(part1)",
      "2. L-11(part2)",
      "Lesson 12 Disaster and Their Management Part II",
      "Lesson 12 Disaster and Their Management Part II",
      "1. L-12 (Part1)",
      "2. L-12 (Part2)",
      "14. Global Environmental Issues (312 KB)",
      "14. वैश्विक पर्यावरणीय मुद्दे (312 KB)",
      "18. Water and Energy Conservation (232 KB)",
      "18. जल एवं ऊर्जा का संरक्षण(232 KB)",
      "Lesson 18 Water and Energy Conservation Part 01",
      "Lesson 18 Water and Energy Conservation Part 02",
      "22. Clearner Technology (144 KB)",
      "22. क्लीनर(आधुनिक साफ) प्रोद्योगिकी(144 KB)",
      "26. Environmental Ethics and Gandhian Approach (107 KB)",
      "26. पर्यावरणीय नैतिकता और गांधीवादी दृष्टिकोण(107 KB)",
      "31. Water Conservation at Different Levels (422 KB)",
      "31. विभिन्न स्तरों पर जल संरक्षण(422 KB)",
      "Module 8A:Water Resource Management - Lesson 31 -Part 1",
      "Module 8A:Water Resource Management - Lesson 31 - Part 2",
      "31. Energy Conservation (328 KB)",
      "31. ऊर्जा संरक्षण(328 KB)",
      "Module 8B : Energy and Environment - Lesson 31 Part 1",
      "Module 8B : Energy and Environment - Lesson 31 Part 2"
    ],
    "lists": [
      [
        "English Medium",
        "Hindi Medium"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 1: Environment through Ages",
            "मॉड्यूल-1: पर्यावरण युगों तक",
            "-",
            "---",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "1. Origin of Earth and Evolution of the Environment (227 KB)",
            "1. पृथ्वी का उद् भव एवं पर्यावरण का विकास (272 KB)",
            "Lesson 01",
            "-",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "2. Environment and Human Society (371 KB)",
            "2. पर्यावरण एवं मानव समाज (371 KB)",
            "L- 2 Part 01 L-02 Part 02",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "3. Degradation of Natural Environment (218 KB)",
            "3. प्राकृतिक पर्यावरण का अवक्रमण (218 KB)",
            "Lesson 3 Part 1 Lesson 03 Part 02",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "Module 2: Ecological Concepts and Issues",
            "मॉड्यूल-2: पारिस्थितिकी संकल्पना के मुद्दे",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "4. Principles of Ecology (792 KB)",
            "4. पारिस्थितिकी के सिद्धांत (792 KB)",
            "Lesson 4 Part 1 Lesson 4 Part 2",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "5. Ecosystem (379 KB)",
            "5. पारितंत्र (379 KB)",
            "Lesson 5 Ecosystem",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS-5"
          ],
          [
            "6. Natural Ecosystem (229 KB)",
            "6. प्राकृतिक पारितंत्र (229 KB)",
            "Lesson 6 Part 01 Lesson 6 Part 02",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "7. Human Modified Ecosystems (161 KB)",
            "7. मानव रूपांतरित पारितंत्र (161 KB)",
            "Lesson 7",
            "-",
            "-",
            "LG-7",
            "-",
            "WS 7",
            "WS 7"
          ],
          [
            "Module 3: Human Impact on Environment",
            "मॉड्यूल-3: पर्यावरण पर पड़ता मानव का प्रभाव",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "8. Human societies (135 KB)",
            "8. मानव समाज (135 KB)",
            "Lesson -8",
            "-",
            "-",
            "LG-8",
            "-",
            "WS 8",
            "WS 8"
          ],
          [
            "9. Deforestation (290 KB)",
            "9. वनोन्मूलन (290 KB)",
            "Lesson 9",
            "-",
            "-",
            "LG-9",
            "-",
            "WS 9",
            "WS 9"
          ],
          [
            "Module 4: Contemporary Environment Issues",
            "मॉड्यूल-4: सामाजिक पर्यावरणीय मुद्दे",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "10. Environmental Pollution (263 KB)",
            "10. पर्यावरणीय प्रदूषण (263 KB)",
            "Lesson 10 (Part 1) Lesson 10 (Part 2)",
            "-",
            "-",
            "LG-10",
            "-",
            "WS 10",
            "WS 10"
          ],
          [
            "11. Environment and Health (512 KB)",
            "11. पर्यावरण और स्वास्थ्य (512 KB)",
            "Lesson 11 Environment and Health Part II Lesson 11 Environment and Health Part II",
            "1. L-11(part1) 2. L-11(part2)",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS 11"
          ],
          [
            "12. Disasters and their Management (250 KB)",
            "12. आपदाएं और उनका प्रबंधन (250 KB)",
            "Lesson 12 Disaster and Their Management Part II Lesson 12 Disaster and Their Management Part II",
            "1. L-12 (Part1) 2. L-12 (Part2)",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS 12"
          ],
          [
            "13. National Environmental Issues (360 KB)",
            "13. राष्ट्रीय पर्यावरणीय मुद्दे (360 KB)",
            "Lesson 13 National Environmental Issues",
            "L-13",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS 13"
          ],
          [
            "14. Global Environmental Issues (312 KB)",
            "14. वैश्विक पर्यावरणीय मुद्दे (312 KB)",
            "Lesson 14 Global Environmental Issues",
            "L-14 (part2)",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS 14"
          ],
          [
            "Module 5 - Environmental Conversation",
            "मॉड्यूल-5: पर्यावरणीय संरक्षण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "15. Biodiversity Conversation (299 KB)",
            "15. जैवविविधता संरक्षण (299 KB)",
            "Lesson 15 Biodiversity Conservation",
            "L-15",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS 15"
          ],
          [
            "16. Conservation of other Natural Resources (128 KB)",
            "16. प्राकृतिक संसाधनों का संरक्षण(128 KB)",
            "Lesson 16 Conservation of Other Natural Resources",
            "L-16",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Conservation of Soil and Land (827 KB)",
            "17.. मृदा एवं भूमि का संरक्षण (827 KB)",
            "Lesson 17 Conservation of Soil and Land - I",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Water and Energy Conservation (232 KB)",
            "18. जल एवं ऊर्जा का संरक्षण(232 KB)",
            "Lesson 18 Water and Energy Conservation Part 01 Lesson 18 Water and Energy Conservation Part 02",
            "L-18",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "Module 6: Sustainable Development",
            "मॉड्यूल-6: दीर्घोपयोगी(सततीय) विकास",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "19. Origin and concept of Sustainable Development (171 KB)",
            "19. दीर्घोपयोगी विकास की संकल्पना(171 KB)",
            "Lesson 19 Origin and Concept of Sustainable Development",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20. Modern Agriculture (141 KB)",
            "20. आधुनिक कृषि (141 KB)",
            "Lesson 20 Modern Agriculture",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "21. Concept of Sustainable Agriculture (137 KB)",
            "21. दीर्घोपयोगी कृषि की संकल्पना (137 KB)",
            "Lesson 21 Concept of Sustainable Agriculture",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "22. Clearner Technology (144 KB)",
            "22. क्लीनर(आधुनिक साफ) प्रोद्योगिकी(144 KB)",
            "Lesson 22 Cleaner Technology",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "Module 7 - Environmental Management",
            "मॉड्यूल-7: पर्यावरणीय प्रबंधन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "23. Environmental Legislation (144 KB)",
            "23. पर्यावरणीय विधान(कानून)(144 KB)",
            "Lesson 23 Environmental Legislation",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "24. Environmental Impact assesment (334 KB)",
            "24. पर्यावरणीय प्रभाव की समीक्षा(मूल्यांकन)(334 KB)",
            "Lesson 24 Environmental Impact Assessment",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS-24"
          ],
          [
            "25. Environmental Related Institutions and Organisations (207 KB)",
            "25. पर्यावरणीय संबंधी संस्थाएं एवं संगठन(207 KB)",
            "Lesson 25 Environment Related Institutions And Organisations",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "26. Environmental Ethics and Gandhian Approach (107 KB)",
            "26. पर्यावरणीय नैतिकता और गांधीवादी दृष्टिकोण(107 KB)",
            "Lesson 26 Environment Ethics and Gandhiyan Approach",
            "Aud-26",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "Module 8A - Water Resource Management",
            "मॉड्यूल-8A: जल संसाधन प्रबंधन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "27. Global Circulation of Water (123 KB)",
            "27. जल का भूमंडलीय वितरण(123 KB)",
            "Module 8A :Water Resource Management - Lesson 27 Global Circulation of Water",
            "-",
            "-",
            "LG-27A",
            "-",
            "WS-27A",
            "WS-27A"
          ],
          [
            "28. Ground water Resources (205 KB)",
            "28. भू-जल के स्रोत (205 KB)",
            "Module 8A :Water Resource Management - Lesson 28 Ground Water Resources",
            "-",
            "-",
            "LG-28A",
            "-",
            "WS-28A",
            "WS-28A"
          ],
          [
            "29. Fresh water Resources (544 KB)",
            "29. अलवण जल संसाधन (544 KB)",
            "Module 8A :Water Resorurce Management - Lesson 29 Fresh Water Resources",
            "-",
            "-",
            "LG-29A",
            "-",
            "WS-29A",
            "WS-29A"
          ],
          [
            "30. Methods of water Harvesting (163 KB)",
            "30. जल संचयन(संग्रहण) के तरीके(163 KB)",
            "Module 8A :Water Resource Management - Lesson 30 Methods of Water Harvesting",
            "-",
            "-",
            "LG-30A",
            "-",
            "WS-30A",
            "WS-30A"
          ],
          [
            "31. Water Conservation at Different Levels (422 KB)",
            "31. विभिन्न स्तरों पर जल संरक्षण(422 KB)",
            "Module 8A:Water Resource Management - Lesson 31 -Part 1 Module 8A:Water Resource Management - Lesson 31 - Part 2",
            "-",
            "-",
            "LG-31A",
            "-",
            "WS-31A",
            "WS-31A"
          ],
          [
            "Module 8B - Energy and Environment",
            "मॉड्यूल-8B: ऊर्जा एवं पर्यावरण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "27. Importance of Energy in society (197 KB)",
            "27. समाज में ऊर्जा का महत्व(197 KB)",
            "Module 8B : Lesson 27 Importance of Energy of Society",
            "-",
            "-",
            "LG-27B",
            "-",
            "WS-27B",
            "WS-27B"
          ],
          [
            "28. Non-Renewable Sources of energy ( KB)",
            "28. ऊर्जा के अनवीकरणीय स्रोत( KB)",
            "Module 8B : Lesson 28 Non-Renewable Sources of Energy",
            "-",
            "-",
            "LG-28B",
            "-",
            "WS-28B",
            "WS-28B"
          ],
          [
            "29. Renewable Sources of energy - I (422 KB)",
            "29. नवीकरणीय ऊर्जा के स्रोत-I (422 KB)",
            "Module 8B : Lesson 29 Renewable Sources of Energy-I",
            "-",
            "-",
            "LG-29B",
            "-",
            "WS-29B",
            "WS-29B"
          ],
          [
            "30. Renewable Sources of energy - II (307 KB)",
            "30. नवीकरणीय ऊर्जा के स्रोत-II(307 KB)",
            "Module 8B : Lesson 30 Renewable Sources of Energy-II",
            "-",
            "-",
            "LG-30B",
            "-",
            "WS-30B",
            "WS-30B"
          ],
          [
            "31. Energy Conservation (328 KB)",
            "31. ऊर्जा संरक्षण(328 KB)",
            "Module 8B : Energy and Environment - Lesson 31 Part 1 Module 8B : Energy and Environment - Lesson 31 Part 2",
            "-",
            "-",
            "LG-31B",
            "-",
            "WS-31B",
            "WS-31B"
          ],
          [
            "Curriculum (59 KB)",
            "पाठ्यक्रम (59 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Manual (255 KB)",
            "- प्रायोगिक पुस्तिका",
            "--",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-geography-316-new",
    "title": "Geography (316)-New",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/geography-(316)-new.aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages",
            "Pre-pages",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Curriculum",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-1 (Nature and subject matter of Geography)",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-2 (Endogenic Forces)",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-3 (Exogenic Forces and their Resultant Landforms)",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-4 (Running Water, Moving Ice, Wind and Sea Waves )",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-5 (Hydrological Cycle and Ocean)",
            "पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-6 (Structure and Composition; Insolation)",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-7 (Atmospheric Pressure and Winds)",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-8 (Humidity and Precipitation)",
            "पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-9 (Climate and Climate Change)",
            "पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-10 (Biosphere, Biomes and Biodiversity)",
            "पाठ-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-11 (Physical Settings)",
            "पाठ-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-12 (Climate)",
            "पाठ-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-13 (Natural Hazards and Disasters)",
            "पाठ-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-14 (Land and Soil Resources )",
            "पाठ-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-15 (Forests and Biodiversity)",
            "पाठ-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-16 (Water Resources)",
            "पाठ-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-17 (Agriculture and Food Security)",
            "पाठ-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-18 (Mineral and Energy Resources)",
            "पाठ-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-19 (Major Industries and Industrial Complexes)",
            "पाठ-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-20 (Foreign Direct Investment (FDI), Transport, Communication and Trade)",
            "पाठ-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-21 (Population Growth and Distribution)",
            "पाठ-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-22 (Population Composition )",
            "पाठ-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-23 (Human Development )",
            "पाठ-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-24 (Sustainable Development Goals (SDGs))",
            "पाठ-24",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-25 (Environment, Health and Sanitation)",
            "पाठ-25",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-1 (Maps: Types and Elements; Toposheets)",
            "प्रायोगिक-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-2 (Geospatial Technologies )",
            "प्रायोगिक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-3 (Data and Statistical Diagrams)",
            "प्रायोगिक-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-gujarati-medium-srsecondary",
    "title": "Gujarati_medium_srsecondary",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/gujarati_medium_srsecondary.aspx",
    "paragraphs": [
      "Accountancy 320",
      "Biology 314",
      "Commerce / Business Studies 319",
      "Chemistry 313",
      "Computer Science 330",
      "Data Entry operations 336",
      "Economics 318",
      "Enviornmental Science 333",
      "Geography 316",
      "Gujarati 307",
      "Home Science 321",
      "History 315",
      "Mass Communication 335",
      "Painting 332",
      "Physics 312",
      "Psychology 328",
      "Political Science 317",
      "Sociology 331"
    ],
    "lists": [],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-hindi-301-new",
    "title": "Hindi (301)-New",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/hindi-(301)-new.aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "V2-1",
      "V2-2",
      "V2-3",
      "V3-1",
      "V3-2",
      "V5-1",
      "V5-2",
      "V5-3",
      "V5-4",
      "V11-1",
      "V11-2"
    ],
    "lists": [
      [
        "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश",
        "बुक 1 डाउनलोड करने के लिए क्लिक करें",
        "बुक 2 डाउनलोड करने के लिए क्लिक करें"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश बुक 1 डाउनलोड करने के लिए क्लिक करें बुक 2 डाउनलोड करने के लिए क्लिक करें"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "PDF -Hindi",
            "Video",
            "Sign Language Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide Hindi",
            "Worksheet Hindi"
          ],
          [
            "पुस्तक-1",
            "-",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "प्रथम पृष्ठ- पुस्तक-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. निर्गुण भक्तिकाव्य : कबीर और जायसी",
            "",
            "V1",
            "-",
            "-",
            "-",
            "LG-1",
            "कार्यपत्रक-1"
          ],
          [
            "2.सगुण भक्तिकाव्य : तुलसीदास, सूरदास और मीराँबाई",
            "",
            "V2-1 V2-2 V2-3",
            "-",
            "-",
            "-",
            "LG-2",
            "कार्यपत्रक-2"
          ],
          [
            "3. रीतिकाव्य : बिहारी और पद्माकर",
            "",
            "V3-1 V3-2",
            "-",
            "-",
            "-",
            "LG-3",
            "कार्यपत्रक-3"
          ],
          [
            "4. छायावादी काव्य : सूर्यकांत त्रिपाठी 'निराला' और जयशंकर प्रसाद",
            "",
            "V4",
            "-",
            "-",
            "-",
            "LG-4",
            "-"
          ],
          [
            "5. उत्तर छायावादी कविता : दिनकर और बच्चन",
            "",
            "V5-1 V5-2 V5-3 V5-4",
            "-",
            "-",
            "-",
            "LG-5",
            "कार्यपत्रक-5"
          ],
          [
            "6. नयी कविता : अज्ञेय और भवानीप्रसाद मिश्र",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-6",
            "कार्यपत्रक-6"
          ],
          [
            "7. साठोत्तरी कविता : सर्वेश्वरदयाल सक्सेना और दुष्यंत कुमार",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-7",
            "कार्यपत्रक-7"
          ],
          [
            "8. समकालीन कविता (आज की कविता): राजेश जोशी तथा नरेश सक्सेना",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-8",
            "कार्यपत्रक-8"
          ],
          [
            "9. चीफ़ की दावत : भीष्म साहनी",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-9",
            "कार्यपत्रक-9"
          ],
          [
            "10. पीढ़ियाँ और गिट्टियाँ : हरिशंकर परसाई",
            "",
            "V10",
            "-",
            "-",
            "-",
            "LG-10",
            "कार्यपत्रक-10"
          ],
          [
            "11. दो कलाकार : मन्नू भंडारी",
            "",
            "V11-1 V11-2",
            "-",
            "-",
            "-",
            "कार्यपत्रक-11"
          ],
          [
            "12. जिजीविषा की विजय : कैलाश चंद्र भाटिया",
            "",
            "V12",
            "-",
            "-",
            "-",
            "LG-12",
            "कार्यपत्रक-12"
          ],
          [
            "13. सुभद्रा कुमारी चौहान : महादेवी वर्मा",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-13",
            "कार्यपत्रक-13"
          ],
          [
            "14. कुटज : आचार्य हजारीप्रसाद द्विवेदी",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-14",
            "कार्यपत्रक-14"
          ],
          [
            "15.ठेस : फणीश्वरनाथ 'रेणु'",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-15",
            "कार्यपत्रक-15"
          ],
          [
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ- पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "16. रीढ़ की हड्डी : जगदीशचन्द्र माथुर",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-16",
            "कार्यपत्रक-16"
          ],
          [
            "17. अंडमान डायरी : श्रीकांत वर्मा",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-17",
            "कार्यपत्रक-17"
          ],
          [
            "18. यक्ष-प्रश्न : चक्रवर्ती राजगोपालाचारी",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-18",
            "कार्यपत्रक-18"
          ],
          [
            "19. लेखन-कौशल : अनुच्छेद लेखन, फीचर तथा रिपोर्टिंग",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-19",
            "कार्यपत्रक-19"
          ],
          [
            "20. कार्यालयी पत्राचार",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-20",
            "कार्यपत्रक-20"
          ],
          [
            "21. टिप्पणी और प्रारूपण",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-21",
            "कार्यपत्रक-21"
          ],
          [
            "22. सभा एवं मंच संचालन और उद्घोषणा",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-22",
            "कार्यपत्रक-22"
          ],
          [
            "23.हिंदी के विविध प्रयुक्ति-क्षेत्र",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-23",
            "कार्यपत्रक-23"
          ],
          [
            "24. हिंदी और जनसंचार-माध्यम",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-24",
            "कार्यपत्रक-24"
          ],
          [
            "25. हिंदी और प्रौद्योगिकी",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-25",
            "कार्यपत्रक-25"
          ],
          [
            "अंक विभाजन",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-hindi-301",
    "title": "Hindi (301)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/hindi-(301).aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "कार्यपत्रक-34B"
    ],
    "lists": [
      [
        "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश",
        "बुक 1 डाउनलोड करने के लिए क्लिक करें",
        "बुक 2 डाउनलोड करने के लिए क्लिक करें",
        "बुक 3 डाउनलोड करने के लिए क्लिक करें"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश बुक 1 डाउनलोड करने के लिए क्लिक करें बुक 2 डाउनलोड करने के लिए क्लिक करें बुक 3 डाउनलोड करने के लिए क्लिक करें"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "PDF -Hindi",
            "Video",
            "Sign Language Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide Hindi",
            "Worksheet Hindi"
          ],
          [
            "कविता का पठन",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. कविता कैसे पढ़ें",
            "",
            "",
            "L-01(1) L-01(2) L-01(3)",
            "L-1",
            "-",
            "LG-1",
            "कार्यपत्रक-1"
          ],
          [
            "2. रैदास",
            "",
            "",
            "L-02(1) L-02(2) L-02(3) L-02(4) L-02(5)",
            "L-2",
            "-",
            "LG-2",
            "कार्यपत्रक-2"
          ],
          [
            "3. तुलसीदास",
            "",
            "",
            "L-03(1) L-03(2) L-03(3)",
            "L-3 (Part1) L-3 (Part2) L-3 (part-3)",
            "-",
            "LG-3",
            "कार्यपत्रक-3"
          ],
          [
            "4. मीरांबाई",
            "",
            "",
            "L-04(1) L-04(2) L-04(3) L-04(4)",
            "L-4",
            "-",
            "LG-4",
            "-"
          ],
          [
            "5. रहीम",
            "",
            "",
            "-",
            "L-5",
            "-",
            "LG-5",
            "कार्यपत्रक-5"
          ],
          [
            "गद्य का पठन",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "6. गद्य कैसे पढ़ें",
            "",
            "",
            "-",
            "L-6",
            "-",
            "LG-6",
            "कार्यपत्रक-6"
          ],
          [
            "7. एक था पेड़ और एक था ठूँठ!",
            "",
            "",
            "-",
            "L-7",
            "-",
            "LG-7",
            "कार्यपत्रक-7"
          ],
          [
            "8. दो कलाकार",
            "",
            "",
            "-",
            "L-8",
            "-",
            "LG-8",
            "कार्यपत्रक-8"
          ],
          [
            "लेखन कौशल",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "9. अच्छा कैसे लिखें",
            "",
            "",
            "-",
            "L-9",
            "-",
            "LG-9",
            "कार्यपत्रक-9"
          ],
          [
            "10. सार कैसे करें",
            "",
            "",
            "-",
            "L-10",
            "-",
            "LG-10",
            "कार्यपत्रक-10"
          ],
          [
            "11. बिहारी",
            "",
            "",
            "L-11(1) L-11(2) L-11(3) L-11(4)",
            "L-11",
            "-",
            "LG-11",
            "कार्यपत्रक-11"
          ],
          [
            "12. पद्माकर",
            "",
            "",
            "-",
            "L-12",
            "-",
            "LG-12",
            "कार्यपत्रक-12"
          ],
          [
            "13. सूर्यकांत त्रिपाठी 'निराला'",
            "",
            "",
            "-",
            "L-13",
            "-",
            "LG-13",
            "कार्यपत्रक-13"
          ],
          [
            "14. महादेवी वर्मा",
            "",
            "",
            "-",
            "L-14",
            "-",
            "LG-14",
            "कार्यपत्रक-14"
          ],
          [
            "गद्य का पठन",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "15. अनुराधा",
            "",
            "",
            "-",
            "1. L-15(part1) 2. L-15(Prt2 )",
            "-",
            "LG-15",
            "कार्यपत्रक-15"
          ],
          [
            "16. अनपढ़ बनाए रखने की साजिश",
            "",
            "",
            "-",
            "L-16",
            "-",
            "LG-16",
            "कार्यपत्रक-16"
          ],
          [
            "17. पीढ़ियाँ और गिट्टियाँ",
            "",
            "",
            "-",
            "L-17",
            "-",
            "LG-17",
            "कार्यपत्रक-17"
          ],
          [
            "18. कुटज",
            "",
            "-",
            "-",
            "L-18",
            "-",
            "LG-18",
            "कार्यपत्रक-18"
          ],
          [
            "लेखन कौशल",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "19. पत्र कैसे लिखें",
            "",
            "-",
            "-",
            "L-19",
            "-",
            "LG-19",
            "कार्यपत्रक-19"
          ],
          [
            "20. भाव पल्लवन कैसे करें",
            "",
            "-",
            "-",
            "L-20",
            "-",
            "LG-20",
            "कार्यपत्रक-20"
          ],
          [
            "21. प्रतिवेदन, टिप्पण और प्रारूपण",
            "",
            "-",
            "-",
            "L-21",
            "-",
            "LG-21",
            "कार्यपत्रक-21"
          ],
          [
            "22. रामधारी सिंह 'दिनकर'",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-22",
            "कार्यपत्रक-22"
          ],
          [
            "23. गजानन माधव मुक्तिबोध",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-23",
            "कार्यपत्रक-23"
          ],
          [
            "24. राजेंद्र उपाध्याय",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-24",
            "कार्यपत्रक-24"
          ],
          [
            "25. हिंदी कविता की विकास यात्रा",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-25",
            "कार्यपत्रक-25"
          ],
          [
            "26. क्रोध",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-26",
            "- कार्यपत्रक-26"
          ],
          [
            "27. आखिरी चट्टान",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-27",
            "-कार्यपत्रक-27"
          ],
          [
            "28. जिजीविषा की विजय",
            "",
            "-",
            "-",
            "L-28",
            "-",
            "LG-28",
            "-कार्यपत्रक-28"
          ],
          [
            "29. निबंध कैसे लिखें",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-29",
            "कार्यपत्रक-29"
          ],
          [
            "30. तालिका, आरेख निर्माण...आदि",
            "",
            "-",
            "-",
            "L-30",
            "-",
            "LG-30",
            "कार्यपत्रक-30"
          ],
          [
            "31. परियोजना लेखन",
            "",
            "",
            "-",
            "L-31",
            "-",
            "LG-31",
            "कार्यपत्रक-31"
          ],
          [
            "32. विराटा की पद्मिनी",
            "",
            "",
            "-",
            "-",
            "-",
            "LG-32",
            "कार्यपत्रक-32"
          ],
          [
            "33. तीन लघुकथाएं",
            "",
            "-",
            "-",
            "L-33",
            "-",
            "LG-33",
            "कार्यपत्रक-33"
          ],
          [
            "34A. सूचना प्रौद्योगिकी : स्वरूप और महत्त्व",
            "",
            "",
            "-",
            "L.34a",
            "-",
            "LG-34A",
            "कार्यपत्रक-34A"
          ],
          [
            "34B. वैज्ञानिक दृष्टि और वैज्ञानिक विकास",
            "",
            "-",
            "-",
            "L-34B",
            "-",
            "LG-34 B",
            "कार्यपत्रक-34B"
          ],
          [
            "35A. संचार माध्यम और उनके प्रकार",
            "",
            "",
            "-",
            "L-35A",
            "-",
            "LG-35A",
            "कार्यपत्रक-35A"
          ],
          [
            "35B. भारतीय विज्ञान",
            "",
            "",
            "-",
            "L-35B",
            "-",
            "LG-35B",
            "कार्यपत्रक-35B"
          ],
          [
            "36A. संचार की प्रक्रिया",
            "",
            "-",
            "-",
            "L-36A",
            "-",
            "LG-36A",
            "कार्यपत्रक-36A"
          ],
          [
            "36B. जनसंख्या वृद्धि और विज्ञान",
            "",
            "-",
            "-",
            "L-36B",
            "-",
            "-",
            "कार्यपत्रक-36B"
          ],
          [
            "37A. संचार माध्यम के प्रमुख अवयव",
            "",
            "-",
            "-",
            "-",
            "-",
            "LG-37A",
            "कार्यपत्रक-37A"
          ],
          [
            "37B. कंप्यूटर और हिंदी",
            "",
            "-",
            "-",
            "L-37B",
            "-",
            "-",
            "कार्यपत्रक-37B"
          ],
          [
            "38A. संचार माध्यम की भाषा",
            "",
            "",
            "-",
            "L-38A",
            "-",
            "LG-38A",
            "कार्यपत्रक-38A"
          ],
          [
            "38B. विज्ञान की भाषा",
            "",
            "",
            "-",
            "L-38B",
            "-",
            "-",
            "कार्यपत्रक-38B"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-introduction-to-law",
    "title": "Introduction to Law",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/introduction-to-law.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 (8.46 MB)",
            "Book 1 (10.56 MB)",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book 2 (4.58 MB)",
            "Book 2 (6.21 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. MEANING OF LAW",
            "1. कानून की अवधारणा",
            "Lesson 1 Meaning of Law",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 1",
            "WS- 1"
          ],
          [
            "2. CLASSIFICATION OF LEGAL SYSTEM",
            "2. कानूनी प्रणाली का वर्गीकरण",
            "Lesson 2 Classification of Legal System",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 2",
            "WS 2"
          ],
          [
            "3. PERSONAL LAW - I : HINDU & MUSLIM LAW",
            "3. व्यक्तिगत या पर्सनल विधि : हिन्दू और मुस्लिम कानून",
            "Lesson 3 Personal Laws - I (Hindu Law And Muslim Law)",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 3",
            "WS 3"
          ],
          [
            "4. PERSONAL LAW II CHRISTIAN, PARSI & JEWISH LAW",
            "4. निजी या वैयक्तिक कानून - ईसाई, पारसी तथा यहूदी कानून",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 4",
            "WS-4"
          ],
          [
            "5. NORMATIVE FUNCTIONS OF LAW & SOCIAL CONTROL",
            "5. कानून और सामाजिक नियंत्रण के नियामक कार्य",
            "Lesson 5 Normative Functions of Law & Social Control",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 5",
            "WS-5"
          ],
          [
            "6. PRINCIPLES OF NATURAL JUSTICE",
            "6. प्राकृतिक न्याय के सिद्धांत",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 6",
            "WS-6"
          ],
          [
            "7. TECHNIQUES OF LAW AND REMEDIES I",
            "7. कानून (विधि) की प्रविधियां (तकनीक) एवं निवारण (प्रतिकार) - I",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "8. TECHNIQUES OF LAW AND REMEDIES II",
            "8. कानून (विधि) की प्रविधियां (तकनीक) एवं निवारण (प्रतिकार) - II",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "9. TERRITORIAL LAW",
            "9. प्रादेशिक कानून",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-9"
          ],
          [
            "10. CIVIL AND CRIMINAL LAW",
            "10. आपराधिक और सिविल कानून",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-10"
          ],
          [
            "11. SUBSTANTIVE LAW AND PROCEDURAL OR ADJECTIVE LAW",
            "11. अधिष्ठायी कानून और प्रक्रियात्मक या अवलम्बित कानून",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-11"
          ],
          [
            "12. PUBLIC LAW AND PRIVATE LAW",
            "12. सार्वजनिक कानून या जन-कानून और निजी कानून",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-12"
          ],
          [
            "13. INDIAN JUDICIAL SYSTEM",
            "13. भारतीय न्यायिक व्यवस्था",
            "Lesson 13 Indian Judicial System",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "14. JUSTICE DELIVERY SYSTEM",
            "14. न्याय वितरण प्रणाली",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "15. ALTERNATE DISPUTE RESOLUTION MECHANISM",
            "15. वैकल्पिक विवाद समाधान पद्धति",
            "Lesson -15 : Alternate Dispute Resolution Machanism Part -1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "15. ALTERNATE DISPUTE RESOLUTION MECHANISM",
            "15. वैकल्पिक विवाद समाधान पद्धति",
            "Lesson -15 : Alternate Dispute Resolution Machanism Part -2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "16. LEGAL SERVICES AND LOK ADALAT",
            "16. विधिक सेवाएं और लोक अदालत",
            "Lesson - 16 legal services and lok adalat",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-16"
          ],
          [
            "17. THE CONSTITUTION OF INDIA - ITS NATURE",
            "17. भारतीय संविधान का स्वरुप",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-17"
          ],
          [
            "18. CONSTITUTIONALISM AND PREAMBLE",
            "18. संविधानवाद एवं प्रस्तावना",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-18"
          ],
          [
            "19. FUNDAMENTAL RIGHTS AND DUTIES",
            "19. मौलिक अधिकार और कर्त्तव्य",
            "L 19 :fundamental rights and duties",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-19"
          ],
          [
            "20. DIRECTIVE PRINCIPLES OF STATE POLICY",
            "20. राज्य के नीति निदेशक सिद्धान्त",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-20"
          ],
          [
            "21. THE EXECUTIVE",
            "21. कार्यपालिका",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-21"
          ],
          [
            "22. THE LEGISLATURE",
            "22. विधायिका",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-22"
          ],
          [
            "23. THE JUDICIARY",
            "23. न्यायपालिका",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-23"
          ],
          [
            "24. ENVIRONMENTAL LAW",
            "24. पर्यावरणिक कानून",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-24"
          ],
          [
            "25. SUSTAINABLE DEVELOPMENT",
            "25. चिर-स्थायी या धारणीय विकास",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-25"
          ],
          [
            "26. GENERAL PRINCIPLES OF ENVIRONMENTAL LAW",
            "26. पर्यावरणीय कानून के सामान्य सिद्धांत",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-26"
          ],
          [
            "27. CONTEMPORARY DEVELOPMENTS",
            "27. समसामयिक गतिविधियाँ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-27"
          ],
          [
            "28. CONSUMER PROTECTION",
            "28. उपभोक्ता सरंक्षण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-28"
          ],
          [
            "29. UNFAIR TRADE PRACTICES",
            "29. अनुचित कारोबारी व्यवहार",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-29"
          ],
          [
            "30. CONSUMER DISPUTES REDRESSAL AGENCIES",
            "30. उपभोक्ता विवाद निवारण एजेंसियां",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-30"
          ],
          [
            "31. CONSUMER ACTIVISM",
            "31. उपभोक्ता सक्रियता",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-31"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-inventory-management-378",
    "title": "Inventory Management (378)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/inventory-management-(378).aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1 (Inventory - An Introduction)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Chapter-2 (Inventory and it's Types)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3 (Inventory and its Usage)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4 (Sorting Inventory and Zone Allocation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5 (Supply, Demand and Operation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6 (Inventory Logistics)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-7 (Inventory Management Techniques)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-8 (Forecasting and Demand Planning)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-9 (Quality Check at Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10 (Inventory Check and Documentation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-11 (Product Labels and Tags)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-12 (Technology in Inventory Picking)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13 ( Coding in an FMCG Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-14 (Documentation for FMCG Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-15 (Sorting of Goods)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-16 (Packaging and Labeling)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-17 (Loading and Unloading Goods)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-18 ( Material Storage)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-19 (MHE - An Introduction)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-20 (Types of MHE)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-21 (PPE - An Introduction)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-22 (Health and Safety)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-23 ( Safety Lifting Techniques)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-krishi-383",
    "title": "Krishi (383)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/krishi-(383).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "CURRICULUM",
            "Book",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-3 (Lab Manual)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-library-and-information-science",
    "title": "Library and Information Science",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/library-and-information-science.aspx",
    "paragraphs": [
      "Tutor Marks Assignment",
      "Pre-Page Book1",
      "Pre-Page Book2",
      "-",
      "L-01(E)",
      "L1.1(H)",
      "L1.2(H)",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "L-02(E)",
      "L2.1(H)",
      "L2.2(H)",
      "Aud_L-2",
      "Aud_L-2.2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "Part-9",
      "Part-10",
      "L-3 (E)",
      "L3.2(H)",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "Part-9",
      "Part-10",
      "Aud_L-4.1",
      "Aud_L-4.2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "Part-9",
      "Part-10",
      "Aud L5-1",
      "Aud L5-2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "कार्यपत्रक 5",
      "L-6(E)",
      "L6.1(H)",
      "L6.2(H)",
      "L6.3(H)",
      "Aud L6-1",
      "Aud L6-2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "Part-9",
      "L- 7(E)",
      "L7.1(H)",
      "L7.2(H)",
      "L7.3(H)",
      "Aud L7-1",
      "Aud L7-2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "Part-9",
      "L-8(E)",
      "L8.1(H)",
      "L8.2(H)",
      "L8.3(H)",
      "Aud L8-1",
      "Aud L8-2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Aud L-10.1",
      "Aud L-10.2",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "Part-5",
      "Part-6",
      "Part-7",
      "Part-8",
      "L-11 (1)",
      "L-11(2)",
      "Aud-12(p-1)",
      "Aud-12 (part2)",
      "Part-1",
      "Part-2",
      "Part-3",
      "Part-4",
      "L-16A (Part 2)",
      "L- 16A :(Part 1)",
      "L- 15B - Part 1",
      "L- 15B - Part 2"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Urdu",
            "Video",
            "Audio",
            "ISL-Video",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Curriculum (651 KB)",
            "विषयवस्तु (61 KB)",
            "Curriculum",
            "-",
            "Bifurcation",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Module 1",
            "पाठ्यक्रम 1 : ग्रंथालय सूचना और समाज",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Page",
            "Pre-Page Book1 Pre-Page Book2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1. Library and Information Centres: Concept and Role in Society (1968 KB)",
            "पाठ 1 ग्रंथालय एवं सूचना केन्द्र : अवधारणा और समाज में भूमिका",
            "Lesson-1",
            "L-01(E) L1.1(H) L1.2(H)",
            "L- 01",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8",
            "LG-1",
            "-",
            "कार्यपत्रक 1",
            "WS 1"
          ],
          [
            "Lesson 2. Types of Libraries and information Centres: Public, Academic, Special and National(3063 KB)",
            "पाठ 2 ग्रंथालय और सूचना केन्द्रों के प्रकार (111 KB)",
            "Lesson-2",
            "L-02(E) L2.1(H) L2.2(H)",
            "Aud_L-2 Aud_L-2.2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8 Part-9 Part-10",
            "LG-2",
            "-",
            "कार्यपत्रक 2",
            "WS 2"
          ],
          [
            "Lesson 3. Modern Library: Automated, Digital, and Virtual(3099 KB)",
            "पाठ 3 आधुनिक ग्रंथालय: स्वेचालित, डिजिटल और वर्चुअल(192 KB)",
            "Lesson-3",
            "L-3 (E) L3.2(H)",
            "Aud_L-3.2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8 Part-9 Part-10",
            "LG-3",
            "-",
            "कार्यपत्रक 3",
            "WS 3"
          ],
          [
            "Lesson 4. Five Laws of Library Science (2442 KB)",
            "पाठ 4 ग्रंथालय विज्ञान के पांच सूत्र (134 KB)",
            "Lesson-4",
            "L- 04",
            "Aud_L-4.1 Aud_L-4.2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8 Part-9 Part-10",
            "LG-4",
            "-",
            "कार्यपत्रक 4",
            "Worksheet-4"
          ],
          [
            "Module 2",
            "पाठ्यक्रम 2 : सूचना स्रोत",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5. Overview of Information Sources (3780 KB)",
            "पाठ 5 सूचना स्रोत को विहंगावलोकन(188 KB)",
            "Lesson-5",
            "L-5",
            "Aud L5-1 Aud L5-2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7",
            "LG-5",
            "-",
            "कार्यपत्रक 5",
            "WS-5"
          ],
          [
            "Lesson 6. Types of Information Sources(6356 KB)",
            "पाठ 6 सूचना स्रोतों के प्रकार(191 KB)",
            "Lesson-6",
            "L-6(E) L6.1(H) L6.2(H) L6.3(H)",
            "Aud L6-1 Aud L6-2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8 Part-9",
            "LG-6",
            "-",
            "कार्यपत्रक 6",
            "WS-6"
          ],
          [
            "Lesson 7. Reference Sources (5232 KB)",
            "पाठ 7 संदर्भ स्रोत (836 KB)",
            "Lesson-7",
            "L- 7(E) L7.1(H) L7.2(H) L7.3(H)",
            "Aud L7-1 Aud L7-2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8 Part-9",
            "LG-7",
            "-",
            "कार्यपत्रक 7",
            "WS 7"
          ],
          [
            "Lesson 8. E-Resources (8288 KB)",
            "पाठ 8 इलेक्ट्रोंनिक संसाधान (551 KB)",
            "Lesson-8",
            "L-8(E) L8.1(H) L8.2(H) L8.3(H)",
            "Aud L8-1 Aud L8-2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6",
            "LG-8",
            "-",
            "कार्यपत्रक 8",
            "WS 8"
          ],
          [
            "Module 3",
            "पाठ्यक्रम 3 : सूचना स्रोतों की व्य वस्थान",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9. Organization of Library Material: Concept, Need and Purpose (2256 KB)",
            "पाठ 9 ग्रंथालय सामग्री का व्यवस्थापन: अवधारणा, आवश्य कता तथा उददेश्य (112 KB)",
            "Lesson-9",
            "L-9",
            "l-9",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7",
            "LG-9",
            "-",
            "कार्यपत्रक 9",
            "WS 9"
          ],
          [
            "Lesson 10. Processing of Library Material: Classification and Cataloguing (2665 KB)",
            "पाठ 10 ग्रंथालय सामग्री का प्रक्रियाकरण: वर्गीकरण एवं प्रसूचीकरण (137 KB)",
            "Lesson-10",
            "L-10",
            "Aud L-10.1 Aud L-10.2",
            "Part-1 Part-2 Part-3 Part-4 Part-5 Part-6 Part-7 Part-8",
            "LG-10",
            "-",
            "कार्यपत्रक 10",
            "WS 10"
          ],
          [
            "Lesson 11. Arrangement and Maintenance of Library Material (2676 KB)",
            "पाठ 11 ग्रंथालय सामग्री का व्यवस्थापन और रखरखाव (200 KB)",
            "Lesson-11",
            "L-11",
            "L-11 (1) L-11(2)",
            "-",
            "LG-11",
            "-",
            "कार्यपत्रक 11",
            "WS-11"
          ],
          [
            "Module 4",
            "पाठ्यक्र्म 4 : ग्रन्थाालय और सूचना सेवाएं",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12. Library and Information Services for the Users (2465 KB)",
            "पाठ 12 पाठकों के लिए ग्रंथालय एवं सूचना सेवाएं (121 KB)",
            "Lesson-12",
            "L-12",
            "Aud-12(p-1) Aud-12 (part2)",
            "-",
            "LG-12",
            "-",
            "कार्यपत्रक 12",
            "WS-12"
          ],
          [
            "Lesson 13. Traditional Library Services: Responsive and Anticipatory (2513 KB)",
            "पाठ 13 पारंपरिक ग्रंथालय सेवाएं: प्रत्युंत्त्रात्मंक और पूर्वानुमानित (112 KB)",
            "Lesson-13",
            "L- 13",
            "Aud-13",
            "Part-1 Part-2 Part-3 Part-4",
            "LG-13",
            "-",
            "कार्यपत्रक 13",
            "WS-13"
          ],
          [
            "Lesson 14. Modern Library Services (4149 KB)",
            "पाठ 14 आधुनिक ग्रंथालय सेवाएं(112 KB)",
            "Lesson-14",
            "L-14",
            "Aud_L-14",
            "-",
            "LG-14",
            "-",
            "कार्यपत्रक 14",
            "WS-14"
          ],
          [
            "Module 5 (A)",
            "पाठ्यक्रम 5 (क) : ग्रंथालय का प्रबंधन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15. Library System and Management (3474 KB)",
            "पाठ 15 ग्रंथालय प्रणाली तथा प्रबन्ध न (181 KB)",
            "Lesson-15",
            "L-15A",
            "-",
            "-",
            "LG-15A",
            "-",
            "कार्यपत्रक 15A",
            "WS-15A"
          ],
          [
            "Lesson 16. Library Staff (2296 KB)",
            "पाठ 16 ग्रंथालय कर्मी (102 KB)",
            "Lesson-16",
            "L-16A (Part 2) L- 16A :(Part 1)",
            "Aud-16A",
            "-",
            "LG-16A",
            "-",
            "कार्यपत्रक 16A",
            "WS-16A"
          ],
          [
            "Lesson 17. Library Users (2001 KB)",
            "पाठ 17 ग्रंथालय उपयोक्ता (124 KB)",
            "Lesson-17",
            "L 17A",
            "Aud-17A",
            "-",
            "LG-17A",
            "-",
            "कार्यपत्रक 17A",
            "WS-17A"
          ],
          [
            "Lesson 18. Librarianship as a Career (3429 KB)",
            "पाठ 18 ग्रंथालय एक व्यवसाय के रूप में (132 KB)",
            "Lesson-18",
            "L-18",
            "-",
            "-",
            "LG-18A",
            "-",
            "कार्यपत्रक 18A",
            "WS-18A"
          ],
          [
            "Module 5 (B)",
            "पाठ्यक्रम 5 (ख). सूचना पून: प्राप्ति प्रणाली",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15. Information Retrieval Concept of Scope (2546 KB)",
            "पाठ 15 सूचना पुन: प्राप्ति प्रणाली अवधारणा एवं क्षेत्र (106 KB)",
            "Lesson-15",
            "L- 15B - Part 1 L- 15B - Part 2",
            "-",
            "-",
            "LG-15B",
            "-",
            "कार्यपत्रक 15B",
            "WS-15B"
          ],
          [
            "Lesson 16. Information Retrieval Tools: Catalogue, Index, Subject Heading Lists (10421 KB)",
            "पाठ 16 सूचना पुन: प्राप्ति साधान: प्रसूचियॉ, अनुक्रमणियां, विषय शीर्षक सूचियॉ (108 KB)",
            "Lesson-16",
            "L-16B",
            "-",
            "-",
            "LG-16B",
            "-",
            "कार्यपत्रक 16B",
            "WS-16B"
          ],
          [
            "Lesson 17. Search Techniques: Basic and Advanced (1978 KB)",
            "पाठ 17 खोज की तकनीकिया: मूल और उन्नत (112 KB)",
            "Lesson-17",
            "L-17B",
            "-",
            "-",
            "LG-17B",
            "-",
            "कार्यपत्रक 17B",
            "WS-17B"
          ],
          [
            "Lesson 18. Web Based Search (18529 KB)",
            "पाठ 18 सूचना तकनीक: वेब आधारित खोज (118 KB)",
            "Lesson-18",
            "L-18B",
            "-",
            "-",
            "LG-18B",
            "-",
            "कार्यपत्रक 18B",
            "WS-18B"
          ],
          [
            "Practical Manual (101 KB)",
            "प्रैक्टिकल मैनुअल(58 KB)",
            "Practical Manual",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-malayalam-343",
    "title": "Malayalam (343)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/malayalam-(343).aspx",
    "paragraphs": [
      "Sample Question Paper, Marking Scheme & Question Paper Design"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF -",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide English",
            "Worksheet English"
          ],
          [
            "Malayalam (343)",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-military-history-375",
    "title": "Military History (375)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/military-history-(375).aspx",
    "paragraphs": [
      "Please, follow the links below for details:",
      "Book 1"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Intial Page Book 1",
            "प्रथम पृष्ठ- पुस्तक-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1. WARRIOR SYSTEM IN ANCIENT INDIA",
            "अध्याय-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-1"
          ],
          [
            "Chapter-2. ARMIES IN ANCIENT AGE",
            "अध्याय-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-2"
          ],
          [
            "Chapter-3. MILITARY ETHOS",
            "अध्याय-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-3"
          ],
          [
            "Chapter-4. MAURYA AND GUPTA ARMIES",
            "अध्याय-4",
            "Lesson - 4 :",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-4"
          ],
          [
            "Chapter-5. ESTABLISHMENT OF THE DELHI SULTANATE",
            "अध्याय-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-5"
          ],
          [
            "Chapter-6. MILITARY SYSTEM OF THE MUGHALS",
            "अध्याय-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-6"
          ],
          [
            "Chapter-7. BATTLES OF MUGHAL ARMY",
            "अध्याय-7",
            "-",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "WS-7"
          ],
          [
            "Chapter-8. RISE AND FALL OF THE MUGHAL EMPIRE",
            "अध्याय-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-8"
          ],
          [
            "Chapter-9. COLONIAL ERA AND THE INDIAN SEPOY",
            "अध्याय-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-9"
          ],
          [
            "Chapter-10. BATTLES FOUGHT IN THE COLONIAL ERA",
            "अध्याय-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-10"
          ],
          [
            "Chapter-11. REVOLT OF 1857 AND REFORMS IN THE INDIAN ARMY",
            "अध्याय-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-11"
          ],
          [
            "Chapter-12. INDIAN ARMY IN WORLD WAR I AND II",
            "अध्याय-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-12"
          ],
          [
            "Book 2",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Intial Page Book 2",
            "प्रथम पृष्ठ- पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13. INDIAN ARMY",
            "अध्याय-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-13"
          ],
          [
            "Chapter-14. INDIAN NAVY",
            "अध्याय-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "Chapter-15. THE INDIAN AIR FORCE",
            "अध्याय-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-15"
          ],
          [
            "Chapter-16. INDO-PAKISTAN WAR (1947-1948)",
            "अध्याय-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-17. SINO-INDIAN WAR - 1962",
            "अध्याय-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-18. INDIA-PAKISTAN WAR-1965",
            "अध्याय-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-19. INDIA-PAKISTAN WAR - 1971",
            "अध्याय-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-20. KARGIL CONFLICT-1999",
            "अध्याय-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-21. INSURGENCY",
            "अध्याय-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-22. TERRORISM",
            "अध्याय-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum",
            "पाठ्यक्रम",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learning Outcomes",
            "लर्निंग आउटकम",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-military-studies-374",
    "title": "Military Studies (374)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/military-studies-(374).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "हिंदी",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Intial Page Book 1",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1. IMPORTANCE OF MILITARY STUDIES",
            "पाठ 1",
            "- Lesson - 1: Importance of Military Studies",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-1"
          ],
          [
            "Chapter-2. CONCEPT AND EVOLUTION OF MILITARY STUDIES",
            "पाठ 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-2"
          ],
          [
            "Chapter-3. NEED OF MILITARY STUDIES TODAY",
            "पाठ 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-3"
          ],
          [
            "Chapter-4. ARMED FORCES",
            "पाठ 4",
            "Lesson - 4: Indian Armed Forces",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-4"
          ],
          [
            "Chapter-5. SPECIAL FORCES",
            "पाठ 5",
            "Lesson - 5: Special Forces",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-5"
          ],
          [
            "Chapter-6. PARA MILITARY FORCES",
            "पाठ 6",
            "Lesson - 6: Para Military Force",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-6"
          ],
          [
            "Chapter-7. GEO-STRATEGY",
            "पाठ 7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-7"
          ],
          [
            "Chapter-8. GEO-POLITICS",
            "पाठ 8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-8"
          ],
          [
            "Chapter-9. MARITIME SECURITY",
            "पाठ 9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-9"
          ],
          [
            "Intial Page Book 2",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10. ROLE AND EQUIPMENT USED BY THE ARMED FORCES",
            "पाठ 10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-10"
          ],
          [
            "Chapter-11.MODERNISATION OF THE INDIAN ARMED FORCES",
            "पाठ 11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-11"
          ],
          [
            "Chapter-12. NUCLEAR WARFARE",
            "पाठ 12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-12"
          ],
          [
            "Chapter-13. BIOLOGICAL WARFARE",
            "पाठ 13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-13"
          ],
          [
            "Chapter-14. CHEMICAL WARFARE",
            "पाठ 14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "Chapter-15. CYBER WARFARE",
            "पाठ 15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-15"
          ],
          [
            "Chapter-16. ARMED FORCES IN PEACE KEEPING",
            "पाठ 16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-16"
          ],
          [
            "Chapter-17. ARMED FORCES IN DISASTER MANAGEMENT",
            "पाठ 17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-17"
          ],
          [
            "Chapter-18. ARMED FORCES IN INTERNAL SECURITY",
            "पाठ 18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-18"
          ],
          [
            "Curriculum",
            "Curriculum",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Learning Outcomes",
            "Learning Outcomes",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-natyakala-385",
    "title": "Natyakala (385)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/natyakala-(385).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Sanskrit",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "English",
            "Hindi",
            "English",
            "Hindi"
          ],
          [
            "Book-1 (Theory)",
            "पुस्तक-1 (सिद्धान्त)",
            "पुस्तक-१ (सिद्धान्त)",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum",
            "पाठ्यक्रम",
            "पाठ्यक्रमः",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Initial Pages",
            "आरंभिक पेज",
            "प्रारम्भिक पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1",
            "अध्याय-1",
            "अध्यायः-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2",
            "अध्याय-2",
            "अध्यायः-2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3",
            "अध्याय-3",
            "अध्यायः-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4",
            "अध्याय-4",
            "अध्यायः-4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5",
            "अध्याय-5",
            "अध्यायः-5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6",
            "अध्याय-6",
            "अध्यायः-6",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-7",
            "अध्याय-7",
            "अध्यायः-7",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-8",
            "अध्याय-8",
            "अध्यायः-8",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-9",
            "अध्याय-9",
            "अध्यायः-9",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10",
            "अध्याय-10",
            "अध्यायः-10",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-11",
            "अध्याय-11",
            "अध्यायः-11",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-12",
            "अध्याय-12",
            "अध्यायः-12",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13",
            "अध्याय-13",
            "अध्यायः-13",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-14",
            "अध्याय-14",
            "अध्यायः-14",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-15",
            "अध्याय-15",
            "अध्यायः-15",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-16",
            "अध्याय-16",
            "अध्यायः-16",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-17",
            "अध्याय-17",
            "अध्यायः-17",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-18",
            "अध्याय-18",
            "अध्यायः-18",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-19",
            "अध्याय-19",
            "अध्यायः-19",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2 (Practical)",
            "पुस्तक-2 (प्रैक्टिकल)",
            "पुस्तक-२ (व्यावहारिक)",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Initial Pages",
            "आरंभिक पेज",
            "प्रारम्भिक पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1",
            "अध्याय-1",
            "अध्यायः-1",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2",
            "अध्याय-2",
            "अध्यायः-2",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3",
            "अध्याय-3",
            "अध्यायः-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4",
            "अध्याय-4",
            "अध्यायः-4",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5",
            "अध्याय-5",
            "अध्यायः-5",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6",
            "अध्याय-6",
            "अध्यायः-6",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-odia-305",
    "title": "ODIA (305)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/odia-(305).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF -",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Book 1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-"
          ],
          [
            "Content",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 1",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Chapter # 2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Chapter # 4",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 5",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 6",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 7",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 8",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 9",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 10",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Book 2",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 11",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 12",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Chapter # 13",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Chapter # 14",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 15",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 16",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 17",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 18",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 19",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 20",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 21",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "- Chapter # 22",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-Chapter # 23",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-painting-332-new",
    "title": "Painting (332)-New",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/painting-(332)-new.aspx",
    "paragraphs": [
      "Lesson-2 (Painting of Indus Valley Civilization)",
      "-",
      "Lesson-3 (Ajanta and Post Ajanta Painting)",
      "Lesson-4 (Sculpture of Indus Valley Civilization)",
      "Lesson-5 (Mauryan and Post Mauryan Art)",
      "Lesson-6 (Medieval Period Painting)",
      "Lesson-7 (Mughal Painting)",
      "Lesson-8 (Pahari Painting)",
      "Lesson-9 (South Indian Painting)",
      "Lesson-10 (Company School of Painting)",
      "Lesson-11 (Contemporary Art and Artist)",
      "Lesson-12 (Fresco and Tempera in Indian Art)",
      "Lesson-13 (Drawing and Painting with Dry Medium)",
      "Lesson-14 (Mural and Printing)",
      "Lesson-15 (Folk and Tribal Art)",
      "-",
      "-",
      "Lesson -1 (Nature Study with Pencil and Colour)",
      "Lesson -2 (Still Life with Shading)",
      "Lesson-3 (Portraiture)",
      "Lesson-4 (Creative Forms of Composition)",
      "Lesson-5 (Poster Making)",
      "Lesson-6 (Creating Texture and Printing)",
      "Lesson-7 (Collage Making)",
      "Lesson-8 (Graphic Design Manual and Digital)",
      "Lesson-9 (Creative Design with Reference to Tribal and Folk Art)"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1 (Theory)",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Curriculum",
            "Curriculum",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-1 (Prehistoric Painting of India)",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-2 (Painting of Indus Valley Civilization)",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-3 (Ajanta and Post Ajanta Painting)",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-4 (Sculpture of Indus Valley Civilization)",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-5 (Mauryan and Post Mauryan Art)",
            "पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-6 (Medieval Period Painting)",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-7 (Mughal Painting)",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-8 (Pahari Painting)",
            "पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-9 (South Indian Painting)",
            "पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-10 (Company School of Painting)",
            "पाठ-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-11 (Contemporary Art and Artist)",
            "पाठ-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-12 (Fresco and Tempera in Indian Art)",
            "पाठ-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-13 (Drawing and Painting with Dry Medium)",
            "पाठ-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-14 (Mural and Printing)",
            "पाठ-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-15 (Folk and Tribal Art)",
            "पाठ-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2 (Practical)",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-1 (Nature Study with Pencil and Colour)",
            "प्रायोगिक-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-2 (Still Life with Shading)",
            "प्रायोगिक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-3 (Portraiture)",
            "प्रायोगिक-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-4 (Creating Forms of Composition)",
            "प्रायोगिक-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-5 (Poster Making)",
            "प्रायोगिक-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-6 (Creating Texture and Printing)",
            "प्रायोगिक-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-7 (Collage Making)",
            "प्रायोगिक-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-8 (Applied Art Graphic Design)",
            "प्रायोगिक-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-9 (Creative Design with Reference to Tribal and Folk Art)",
            "प्रायोगिक-9",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-3 (Guide Book)",
            "पुस्तक-3",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson -1 (Nature Study with Pencil and Colour)",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson -2 (Still Life with Shading)",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-3 (Portraiture)",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-4 (Creative Forms of Composition)",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-5 (Poster Making)",
            "पाठ-5",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-6 (Creating Texture and Printing)",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-7 (Collage Making)",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-8 (Graphic Design Manual and Digital)",
            "पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-9 (Creative Design with Reference to Tribal and Folk Art)",
            "पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Feedback Form",
            "Feedback Form",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-persian-342",
    "title": "persian (342)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/persian-(342).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "First Page-1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book-1",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 1"
          ],
          [
            "First Page-2",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 2"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 3"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 4"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 5"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 6"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 7"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "Worksheet 8"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 9"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 10"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 11"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 12"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 13"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 14"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 15"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 16"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 17"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 18"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 19"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 20"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 21"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 22"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 23"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 24"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 25"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 26"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 27"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 28"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS 29"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "WS 30"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-physical-education-373",
    "title": "Physical Education (373)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/physical-education-(373).aspx",
    "paragraphs": [
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 3",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2",
      "Part 1",
      "Part 2"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "हिंदी",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 & 2 Combined)",
            "पुस्तक 1​​ और 2 (संयुक्त)",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 1 (3133 KB)",
            "पुस्तक-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum",
            "पाठ्यक्रम",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Leasson 1INTRODUCTION AND HISTORICAL DEVELOPMENT",
            "अध्याय-1",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-1"
          ],
          [
            "Lesson2. ETHICS AND VALUES",
            "अध्याय-2",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-2"
          ],
          [
            "Lesson 3. PHYSICAL FITNESS AND WELLNESS",
            "अध्याय-3",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-3"
          ],
          [
            "Lesson 4. CAREER ASPECTS OF PHYSICAL EDUCATION",
            "अध्याय-4",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-4"
          ],
          [
            "Lesson 5. PHYSICAL AND PHYSIOLOGICAL ASPECTS OF PHYSICAL EDUCATION",
            "अध्याय-5",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-5"
          ],
          [
            "Lesson 6. PSYCHOLOGICAL ASPECTS",
            "अध्याय-6",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-6"
          ],
          [
            "Lesson 7. SOCIAL ASPECTS",
            "अध्याय-7",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-7"
          ],
          [
            "Lesson 8. SPIRITUAL ASPECTS",
            "अध्याय-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-8"
          ],
          [
            "Lesson 9. INTRODUCTION TO HEALTH",
            "अध्याय-9",
            "Part 1 Part 2 Part 3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-9"
          ],
          [
            "Lesson 10 DIET AND NUTRITION",
            "अध्याय-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-10"
          ],
          [
            "Lesson 11. AWARENESS OF LIFESTYLE DISORDERS",
            "अध्याय-11",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-11"
          ],
          [
            "Lesson 12. SCHOOL HEALTH PROGRAMME",
            "अध्याय-12",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-12"
          ],
          [
            "Book 2 (3774 KB)",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13. PHYSICAL EDUCATION FOR VARIOUS POPULATIONS",
            "अध्याय-13",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-13"
          ],
          [
            "Lesson 14. SPORTS TRAINING",
            "अध्याय-14",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-14"
          ],
          [
            "Lesson 15. TESTS AND MEASUREMENTS",
            "अध्याय-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-15"
          ],
          [
            "Lesson 16.ORGANIZATION OF TOURNAMENT",
            "अध्याय-16",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-16"
          ],
          [
            "Lesson 17. ATHLETIC INJURIES, FIRST AID AND SAFETY",
            "अध्याय-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-17"
          ],
          [
            "Lesson 18. HATHA YOG",
            "अध्याय-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-18"
          ],
          [
            "Lesson 19. SHATKARMA",
            "अध्याय-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-19"
          ],
          [
            "Lesson 20. ASANA",
            "अध्याय-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-20"
          ],
          [
            "Lesson 21. PRANAYAM",
            "अध्याय-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-21"
          ],
          [
            "Lesson 22. MUDRA AND BANDHA",
            "अध्याय-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical-Manual",
            "प्रैक्टिकल मैन्यूअल",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 1",
            "प्रैक्टिकल-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 2",
            "प्रैक्टिकल-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 3",
            "प्रैक्टिकल-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 4",
            "प्रैक्टिकल-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 5",
            "प्रैक्टिकल-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 6",
            "प्रैक्टिकल-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 7",
            "प्रैक्टिकल-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 8",
            "प्रैक्टिकल-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 9",
            "प्रैक्टिकल-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 10",
            "प्रैक्टिकल-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 11",
            "प्रैक्टिकल-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 12",
            "प्रैक्टिकल-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 13",
            "प्रैक्टिकल-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 14",
            "प्रैक्टिकल-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 15",
            "प्रैक्टिकल-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 16",
            "प्रैक्टिकल-16",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 17",
            "प्रैक्टिकल-17",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 18",
            "प्रैक्टिकल-18",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 19",
            "प्रैक्टिकल-19",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 20",
            "प्रैक्टिकल-20",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 21",
            "प्रैक्टिकल-21",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 22",
            "प्रैक्टिकल-22",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 23",
            "प्रैक्टिकल-23",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 24",
            "प्रैक्टिकल-24",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 25",
            "प्रैक्टिकल-25",
            "Part 1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 26",
            "प्रैक्टिकल-26",
            "Part 1 Part 2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 27",
            "प्रैक्टिकल-27",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 28",
            "प्रैक्टिकल-28",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 29",
            "प्रैक्टिकल-29",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 30",
            "प्रैक्टिकल-30",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 31",
            "प्रैक्टिकल-31",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 32",
            "प्रैक्टिकल-32",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 33",
            "प्रैक्टिकल-33",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-political-science-317",
    "title": "Political Science (317)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/political-science-(317).aspx",
    "paragraphs": [
      "First Page",
      "-",
      "-",
      "MODULE 1 : Individual and The State",
      "-",
      "-",
      "MODULE 4 : Democracy at Work",
      "-",
      "-",
      "Lesson 17 - Universal Adult Franchise and The Methods of Representation (188 KB)",
      "Lesson 18 - Electoral System in India (211 KB)",
      "Lesson 33 - Public service Commission (73 KB)",
      "Lesson 34 - Administrative Machinery at The Centre, States and District Levels (130 KB)",
      "Lesson 35 - Political Executive and Bureaucracy (84 KB)",
      "Lesson 36 - Public Grievances and Redressal Machinery (89 KB)"
    ],
    "lists": [
      [
        "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश",
        "बुक 1 डाउनलोड करने के लिए क्लिक करें"
      ],
      [
        "Click to Download Book"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Hindi",
            "English"
          ],
          [
            "डेज़ी प्रारूप में सामग्री डेज़ी प्रारूप में किताबें पढ़ने के लिए निर्देश बुक 1 डाउनलोड करने के लिए क्लिक करें",
            "Click to Download Book"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "First Page",
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "MODULE 1 : Individual and The State",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1 - Meaning and Scope of Political Science (105 KB)",
            "Lesson 1",
            "-",
            "-",
            "-",
            "LG-1",
            "-",
            "WS 1",
            "WS 1"
          ],
          [
            "Lesson 2 - Nation and State (87 KB)",
            "Lesson 2",
            "-",
            "-",
            "-",
            "LG-2",
            "-",
            "WS 2",
            "WS 2"
          ],
          [
            "Lesson 3 - Distinction between Society, Nation, State and Government (81 KB)",
            "Lesson 3",
            "-",
            "-",
            "-",
            "LG-3",
            "-",
            "WS 3",
            "WS 3"
          ],
          [
            "Lesson 4 - Major Political Theories (106 KB)",
            "Lesson 4",
            "-",
            "-",
            "-",
            "LG-4",
            "-",
            "WS 4",
            "WS-4"
          ],
          [
            "MODULE 2 : Aspects of the Constitution of India",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5 - Preamble and the Salient Features of the Constitution of India (147 KB)",
            "Lesson 5",
            "-",
            "-",
            "-",
            "LG-5",
            "-",
            "WS 5",
            "WS5"
          ],
          [
            "Lesson 6 - Fundamental Rights (93 KB)",
            "Lesson 6",
            "-",
            "-",
            "-",
            "LG-6",
            "-",
            "WS 6",
            "WS-6"
          ],
          [
            "Lesson 7 - Directive Principles of State Policy and Fundamental Duties (97 KB)",
            "Lesson 7",
            "-",
            "-",
            "-",
            "LG-7",
            "-",
            "WS-7",
            "WS-7"
          ],
          [
            "Lesson 8 - Indian Federal System (78 KB)",
            "Lesson 8",
            "-",
            "-",
            "-",
            "LG-8",
            "-",
            "WS-8",
            "WS-8"
          ],
          [
            "Lesson 9 - Emergency Provisions (76 KB)",
            "Lesson 9",
            "-",
            "-",
            "-",
            "LG-9",
            "-",
            "WS-9",
            "WS-9"
          ],
          [
            "MODULE 3 : Structure of Government",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10 - Union Executive (116 KB)",
            "Lesson 10",
            "-",
            "-",
            "-",
            "LG-10",
            "-",
            "WS-10",
            "WS-10"
          ],
          [
            "Lesson 11 - Parliament of India (114 KB)",
            "Lesson 11",
            "-",
            "-",
            "-",
            "LG-11",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "Lesson 12 - Supreme Court of India (181 KB)",
            "Lesson 12",
            "-",
            "-",
            "-",
            "LG-12",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "Lesson 13 - Executive in the States (108 KB)",
            "Lesson 13",
            "-",
            "-",
            "-",
            "LG-13",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "Lesson 14 - State Legislature (82 KB)",
            "Lesson 14",
            "-",
            "-",
            "-",
            "LG-14",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "Lesson 15 - High Courts and Subordinate Courts (71 KB)",
            "Lesson 15",
            "-",
            "-",
            "-",
            "LG-15",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "Lesson 16 - Local Government:Urban and Rural (141 KB)",
            "Lesson 16",
            "-",
            "-",
            "-",
            "LG-16",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "MODULE 4 : Democracy at Work",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17 - Universal Adult Franchise and The Methods of Representation (188 KB)",
            "Lesson 17",
            "-",
            "-",
            "-",
            "LG-17",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "Lesson 18 - Electoral System in India (211 KB)",
            "Lesson 18",
            "-",
            "-",
            "-",
            "LG-18",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "Lesson 19 - National Political Parties (167 KB)",
            "Lesson 19",
            "-",
            "-",
            "-",
            "LG-19",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "Lesson 20 - Regionalism and Regional Parties (61 KB)",
            "Lesson 20",
            "-",
            "-",
            "-",
            "LG-20",
            "-",
            "WS-20",
            "WS-20"
          ],
          [
            "Lesson 21 - Public Opinion and Pressure Groups (277 KB)",
            "Lesson 21",
            "-",
            "-",
            "-",
            "LG-21",
            "-",
            "WS-21",
            "WS-21"
          ],
          [
            "MODULE 5 : Major Contemporary Issues",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22 - Communalism, Caste and Reservations (81 KB)",
            "Lesson 22",
            "-",
            "-",
            "-",
            "LG-22",
            "-",
            "WS-22",
            "WS-22"
          ],
          [
            "Lesson 23 - Environmental Awareness (168 KB)",
            "Lesson 23",
            "-",
            "-",
            "-",
            "LG-23",
            "-",
            "WS-23",
            "WS-23"
          ],
          [
            "Lesson 24 - Good Governance (178 KB)",
            "Lesson 24",
            "-",
            "-",
            "-",
            "LG-24",
            "-",
            "WS-24",
            "WS-24"
          ],
          [
            "Lesson 25 - Human Rights (186 KB)",
            "Lesson 25",
            "-",
            "-",
            "-",
            "LG-25",
            "-",
            "WS-25",
            "WS-25"
          ],
          [
            "MODULE 6 : India and the World",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26 - India's Foreign Policy (88 KB)",
            "Lesson 26",
            "-",
            "-",
            "-",
            "LG-26",
            "-",
            "WS-26",
            "WS-26"
          ],
          [
            "Lesson 27 - India's Relations with USA and Russia (87 KB)",
            "Lesson 27",
            "-",
            "-",
            "-",
            "LG-27",
            "-",
            "WS-27",
            "WS-27"
          ],
          [
            "Lesson 28 - India and its Neighbours : China, Pakistan and Sri Lanka (181 KB)",
            "Lesson 28",
            "-",
            "-",
            "-",
            "LG-28",
            "-",
            "WS-28",
            "WS-28"
          ],
          [
            "Optional Module (Choose any one of the following two)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Optional MODULE 1 : World Order and the United Nations",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 29 - Contemporary World Order (96 KB)",
            "Lesson 29",
            "-",
            "-",
            "-",
            "LG-29",
            "-",
            "WS-29",
            "WS-29"
          ],
          [
            "Lesson 30 - The United Nations (101 KB)",
            "Lesson 30",
            "-",
            "-",
            "-",
            "LG-30",
            "-",
            "WS-30",
            "WS-30"
          ],
          [
            "Lesson 31 - United Nations Peace Activities (76 KB)",
            "Lesson 31",
            "-",
            "-",
            "-",
            "LG-31",
            "-",
            "WS-31",
            "WS-31"
          ],
          [
            "Lesson 32 - United Nations and Economic and Social Development (75 KB)",
            "Lesson 32",
            "-",
            "-",
            "-",
            "LG-32",
            "-",
            "WS-32",
            "WS-32"
          ],
          [
            "Optional MODULE 2 : Administrative System in India",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 33 - Public service Commission (73 KB)",
            "Lesson 33",
            "-",
            "-",
            "-",
            "LG-33",
            "-",
            "WS-33",
            "WS-33"
          ],
          [
            "Lesson 34 - Administrative Machinery at The Centre, States and District Levels (130 KB)",
            "Lesson 34",
            "-",
            "-",
            "-",
            "LG-34",
            "-",
            "WS-34",
            "WS-34"
          ],
          [
            "Lesson 35 - Political Executive and Bureaucracy (84 KB)",
            "Lesson 35",
            "-",
            "-",
            "-",
            "LG-35",
            "-",
            "WS-35",
            "WS-35"
          ],
          [
            "Lesson 36 - Public Grievances and Redressal Machinery (89 KB)",
            "Lesson 36",
            "-",
            "-",
            "-",
            "LG-36",
            "-",
            "WS-36",
            "WS-36"
          ],
          [
            "Question Paper Design (31 KB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-psychology-328-new",
    "title": "Psychology (328)- New",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/psychology-(328)-new.aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book-1",
            "पुस्तक-1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Curriculum",
            "पाठ्यक्रम",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Pre-Pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-1",
            "पाठ-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-2",
            "पाठ-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-3",
            "पाठ-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-4",
            "पाठ-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-5",
            "पाठ-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-6",
            "पाठ-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-7",
            "पाठ-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-8",
            "पाठ-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-9",
            "पाठ-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-10",
            "पाठ-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-11",
            "पाठ-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-12",
            "पाठ-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-13",
            "पाठ-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-14",
            "पाठ-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-15",
            "पाठ-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "पुस्तक-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages",
            "पूर्व पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-16",
            "पाठ-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-17",
            "पाठ-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-18",
            "पाठ-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-19",
            "पाठ-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-20",
            "पाठ-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-21",
            "पाठ-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-22",
            "पाठ-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-23",
            "पाठ-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-24",
            "पाठ-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-punjabi-310",
    "title": "Punjabi (310)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/punjabi-(310).aspx",
    "paragraphs": [
      "Sample Question Paper, Marking Scheme & Question Paper Design"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF -",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide English",
            "Worksheet English"
          ],
          [
            "Punjabi 310",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-sanskrit-sahitya-348",
    "title": "Sanskrit Sahitya (348)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/sanskrit-sahitya-(348).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "English",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Sanskrit Sahitya Book 1 (3133 KB)",
            "Book-1",
            "Book-1",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sanskrit Sahitya Book 2 (3774 KB)",
            "Book-2",
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sanskrit Sahitya Book 3 (3774 KB)",
            "Book-3",
            "Book-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "Prepages",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "L-1",
            "L-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "L-2",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "L-3",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "L-4",
            "L-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "L-5",
            "L-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "L-6",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "L-7",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "L-8",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "L-9",
            "L-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "L-10",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "L-11",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "L-12",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "L-13",
            "L-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "L-14",
            "L-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "L-15",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "L-16",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "L-17",
            "L-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "L-18",
            "L-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "L-19",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "L-20",
            "L-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "L-21",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "L-22",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "L-23",
            "L-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "L-24",
            "L-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "L-25",
            "L-25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26",
            "L-26",
            "L-26",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 27",
            "L-27",
            "L-27",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-sanskrit-vyakarana-346",
    "title": "Sanskrit Vyakarana (346)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/sanskrit-vyakarana-(346).aspx",
    "paragraphs": [
      "Please, follow the links below for details:"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Sanskrit Vyakarana Book 1 (5133 KB)",
            "Book1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sanskrit Vyakarana Book 2 (3774 KB)",
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sanskrit Vyakarana Book 3 (3774 KB)",
            "Book-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "L-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "L-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "L-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "L-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "B ook2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "L-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "L-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "L-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "L-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "L-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "L-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "L-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "L-25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26",
            "L-26",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 27",
            "L-27",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 28",
            "L-28",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 29",
            "L-29",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 30",
            "L-30",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 31",
            "L-31",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-sindhi-344",
    "title": "Sindhi (344)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/sindhi-(344).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Book 1",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Front Page",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-sr-secondary-regional-language-course-material",
    "title": "Sr_Secondary_regional_language_course_material",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/sr_secondary_regional_language_course_material.aspx",
    "paragraphs": [],
    "lists": [
      [
        "Bengali 303",
        "Tamil 304",
        "Odia 305",
        "Urdu 306",
        "Gujrati 307",
        "Punjabi 310",
        "Arabic 341"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-tamil-304",
    "title": "Tamil (304)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/tamil-(304).aspx",
    "paragraphs": [
      "Sample Question Paper, Marking Scheme & Question Paper Design"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF -",
            "Video",
            "Audio",
            "TMA",
            "Learner's Guide English",
            "Worksheet English"
          ],
          [
            "Tamil 304",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-tourism-337",
    "title": "Tourism 337",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/tourism-337.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Book 1 (8.46 MB)",
            "Book 1 (8.46 MB)",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Book 2 (4.58 MB)",
            "Book 2 (4.58 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 3 (2 MB)",
            "Book 3 (2 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book 4 (1.6 MB)",
            "Book 4 (1.6 MB)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "First Page",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "1. Evolution of Tourism",
            "1. पर्यटन का विकास",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 1",
            "WS 1"
          ],
          [
            "2. Tourism Industry and its Organization",
            "2. पर्यटन उद्योग एवं इसका गठन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 2",
            "WS 2"
          ],
          [
            "3. Impact of Tourism",
            "3. पर्यटन का प्रभाव",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 3",
            "WS 3"
          ],
          [
            "4. Fundamentals of Travel and Tourism Geography",
            "4. यात्रा और पर्यटन : भूगोल के मौलिक तत्व",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 4",
            "WS-4"
          ],
          [
            "5. Transport for Tourism",
            "5. पर्यटन के लिए परिवहन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 5",
            "WS-5"
          ],
          [
            "6. Understanding Indian Culture and Heritage",
            "6. भारतीय संस्कृति और धरोहर की समझ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 6",
            "WS-6"
          ],
          [
            "7. Performing Art Heritage in India",
            "7. भारत की मंचीय कला की विरासत",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 7",
            "WS-7"
          ],
          [
            "8. Indian Architecture as Tourist Attractions",
            "8. पर्यटकों को लुभाती भारतीय वास्तुकला",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 8",
            "WS-8"
          ],
          [
            "9. Culture and Heritages in India-I: Hinduism, Jainism and Buddhism",
            "9. भारत में संस्कृति और धरोहर - I : हिन्दू धर्म, जैन धर्म और बौद्ध धर्म",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 9",
            "WS-9"
          ],
          [
            "10. Culture and Heritages in India-II: Sikhism, Islam and Christianity",
            "10. भारत में संस्कृति और धरोहर - II : सिख, इस्लाम और ईसाई धर्म",
            "-",
            "-",
            "-",
            "-",
            "-",
            "कार्यपत्रक 10",
            "WS-10"
          ],
          [
            "11. Cultural Attractions of India",
            "11. भारत के सांस्कृतिक आकर्षण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-11",
            "WS-11"
          ],
          [
            "12. Natural Tourist Attractions in India",
            "12. भारत में पर्यटन के प्राकृतिक आकर्षण",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-12",
            "WS-12"
          ],
          [
            "13. Growth and Patterns of Tourism in India",
            "13. भारत में पर्यटन की प्रगति और प्रतिरुप",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-13",
            "WS-13"
          ],
          [
            "14. Growth and Patterns of Tourism in World",
            "14. विश्व में पर्यटन का विकास और स्वरुप",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-14",
            "WS-14"
          ],
          [
            "15. Tourism Management",
            "15. पर्यटन प्रबन्धन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-15",
            "WS-15"
          ],
          [
            "16. Human Resource Management-I",
            "16. मानव संसाधन प्रबन्धन - I",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-16",
            "WS-16"
          ],
          [
            "17. Human Resource Management-II",
            "17. मानव संसाधन प्रबन्धन - II",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-17",
            "WS-17"
          ],
          [
            "18. Communication and Personality Development",
            "18. संप्रेषण तथा व्यक्तित्व-विकास",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-18",
            "WS-18"
          ],
          [
            "19. Tourism Marketing",
            "19. पर्यटन-विपणन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-19",
            "WS-19"
          ],
          [
            "20A. Fundamentals of Travels Agency and Tour Operation Business",
            "20A. यात्रा एजेंसियो के कार्य एवं पर्यटन-संचालन व्यापार",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-20A",
            "WS-20A"
          ],
          [
            "20B. Hospitality and Catering Industry",
            "20B. आतिथि-सत्कार एवं खान-पान उद्योग",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-20B",
            "WS-20B"
          ],
          [
            "21A. Functions of Travel Agencies and Tour Operations",
            "21A. यात्रा एजेंसियो के कार्य एवं पर्यटन-संचालन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-21A",
            "WS-21A"
          ],
          [
            "21B. Front Office Operations",
            "21B. मुख्य कार्यालय का परिचालन",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-21B",
            "WS-21B"
          ],
          [
            "22A. Itinerary Planning and Tour Packaging",
            "22A. यात्रा-विवरण एवं पर्यटन पैकेजिंग",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-22A",
            "WS-22A"
          ],
          [
            "22B. Supporting Operations of Hotel",
            "22B. होटल के सहायक संचालक",
            "-",
            "-",
            "-",
            "-",
            "-",
            "WS-22B",
            "WS-22B"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-transportation-and-warehouse-management-377",
    "title": "Transportation and Warehouse Management (377)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/transportation-and-warehouse-management-(377).aspx",
    "paragraphs": [
      "-",
      "-",
      "-"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio",
            "TMA",
            "English",
            "Hindi",
            "Hindi",
            "English"
          ],
          [
            "Curriculum",
            "-",
            "-",
            "-",
            "Tutor Mark Assignment",
            "-",
            "-",
            "-"
          ],
          [
            "Book-1 (Cover Page )",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "General Instructions for Worksheet"
          ],
          [
            "Pre-Pages-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-1 (India's Road Network)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-2 (Highways in India)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-3 (Institutional Framework of Infrastructure Development)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-4 (Structural Framework of NHAI -PPP Model)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-5 (Railways in Indian Logistics)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-6 (Features of Freight & Passenger Movement)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-7 (Inland Waterways)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-8 (Indian Inland Waterways)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-9 (Modes of Air Transportation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-10 (Trends in Logistics Industry)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-11 (Multimodal Transportation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-12 (Air Transportation)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Pre-Pages-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-13 (Warehouse: Meaning, Definition and Objectives)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-14 (Need for Scientific Warehouses)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-15 (Types of Warehouses)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-16 (Warehouse Organisation Structure - Roles and Responsibilities)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-17 (Warehouse Utilization Management)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-18 (Inventory Management of a Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-19 (Operations and Handling of a Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-20 (Need for Physical Distribution in Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-21 (Channels of Distribution)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-22 (Warehouse Activities)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-23 (Cross Docking Method)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-24 (Warehouse Handling Equipment)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-25 (Methods of various Material Handling Systems in Warehouse)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Chapter-26 (Technology for Warehouse Management)",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Paper & Marking Scheme",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sr-secondary-courses-urdu-medium-srsecondary",
    "title": "urdu_medium_srsecondary",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/urdu_medium_srsecondary.aspx",
    "paragraphs": [],
    "lists": [
      [
        "311 -Mathematics",
        "312 - Physics",
        "313 - Chemistry",
        "314 - Biology",
        "315-History",
        "318 - Economics",
        "319 - Commerce / Business Studies",
        "320 - Accountancy",
        "328 - Psychology",
        "336 - Data Entry Operation",
        "338- Introduction to Law"
      ]
    ],
    "tables": []
  },
  {
    "slug": "sr-secondary-courses-veda-adhyayan-345",
    "title": "Veda Adhyayan (345)",
    "category": "Sr. Secondary",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/sr-secondary-courses/veda-adhyayan-(345).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media",
            "TMA",
            "Learner's Guide",
            "Worksheet"
          ],
          [
            "Sanskrit",
            "Hindi",
            "Video",
            "Audio",
            "Tutor Mark Assignment",
            "Sanskrit",
            "Hindi",
            "Sanskrit",
            "Hindi"
          ],
          [
            "Veda Adhyayan Book 1",
            "Book-1",
            "-",
            "-",
            "Tutor Marks Assignment",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Veda Adhyayan Book 2",
            "Book-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Introduction Book1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "प्रथम पृष्ठ",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "L-1",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2",
            "L-2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3",
            "L-3",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4",
            "L-4",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5",
            "L-5",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6",
            "L-6",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7",
            "L-7",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8",
            "L-8",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9",
            "L-9",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10",
            "L-10",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11",
            "L-11",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12",
            "L-12",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13",
            "L-13",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14",
            "L-14",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Introduction Book2",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 15",
            "L-15",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 16",
            "L-16",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 17",
            "L-17",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 18",
            "L-18",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 19",
            "L-19",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 20",
            "L-20",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 21",
            "L-21",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 22",
            "L-22",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 23",
            "L-23",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 24",
            "L-24",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 25",
            "L-25",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 26",
            "L-26",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "Sample Question Paper, Marking Scheme & Question Paper Design",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses",
    "title": "Vocational Courses",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses.aspx",
    "paragraphs": [
      "Beekeeping Practical (English)",
      "Hand and Foot Care Practical (220 KB)",
      "Hand and Foot Care Theory (Hindi Medium)",
      "Hand and Foot Care Practical (Hindi Medium)",
      "Paddy Farming Practical (449 KB)",
      "Web Development -Theory Web Development -Practcal",
      "Web Development -Theory (Hindi) Web Development -Practcal (Hindi)",
      "CRM Domestic Voice -(661)",
      "CRM Domestic Voice -(661) (Hindi)",
      "Computer Hardware Assembly and Maintenance -Theory",
      "Computer Hardware Assembly and Maintenance -Theory (Hindi)",
      "Supplementary Material (Computer & ICT)",
      "Hair Care and Style NSQF Level -3 English",
      "Hair Care and Style NSQF Level -3 Practical Manual English",
      "Beauty Culture and Hair Care (Practical)",
      "Preservation of Fruit and Vegetables English",
      "फल एव सब्जियों के परीक्षण Hindi Urdu",
      "Dress Designing (मॉड्यूल) मूलभूत (सिलाई कौशल) Hindi English",
      "Dress Designing",
      "Welding Technology English Hindi",
      "Welding Technology",
      "Refrigration And Airconditioning Eng",
      "प्र्शीतल एव वातानुकूलन Hindi",
      "Certificate in Early Childhood Care and Education (Eng) Hindi Urdu",
      "Certificate in Early Childhood Care and Education",
      "ECCE (Revised)Book-1",
      "ECCE (Revised)Book-2",
      "ECCE (Revised)Book-3",
      "ECCE (Revised)Book-Practical",
      "Basic Rural Technology Practical (Manual) (English) (Hindi)",
      "Certificate in Yog (Hindi)",
      "Certificate in Yog (English)",
      "PanchKarma Assistant English Hindi",
      "PanchKarma Assistant",
      "Certificate in Computer and office Applications English",
      "Certificate in Computer and office Applications (Hindi Medium)",
      "Supplementary Material (Computer & ICT)",
      "Solar Energy Technician English",
      "Sor Urja Technician Hindi",
      "Plumbing and Senitation Hindi English",
      "Plumbing and Senitation",
      "Certificate in Construction Supervision (Civil) Hindi English",
      "Cetificate_in_Web_Designing_and_Development English",
      "Certificate in Care of the Elderly (General Care And Specific Need of the Elderly) English",
      "Shorthand Writing English",
      "Diploma In Radiography English",
      "Certificate Course in Community Health Theory English (Theory/Practical) Hindi",
      "English Theory Book",
      "Certificate Course in Community Health Pratical English",
      "दु पहिया वाहन यंत्रिकी Hindi Urdu",
      "Certificate in Two Wheeler Mechanism English",
      "Certificate Course in Ayurvedic Therapy English Hindi",
      "Certificate in Homeopathic Dispensing English Hindi",
      "Stenography English Urdu",
      "Secreterial Practice English Hindi",
      "Typewriting English",
      "Certificate in Care of the Elderly (CCE) Aspects of ageing English",
      "Ayurveda Assistant English Hindi",
      "Bio-Chemestry English",
      "Poultry Farming Hindi English (old)",
      "Poultry Farming",
      "Poultry Farming Theory (Revised)",
      "Poultry Farming Practical (Revised) (NSQF Level 4)",
      "Certificate in Care of the Elderly (Basic Life Sciences) English",
      "Carpentry English Hindi",
      "laundry service Hindi",
      "Bakery and Confectionery English Urdu",
      "Plant protection English",
      "Plant protection",
      "Catering management English Hindi",
      "Catering management",
      "Soil and Fertiliger Management English Hindi",
      "Soil and Fertiliger Management",
      "711-712",
      "Certificate in Computer Application [Old]",
      "Certificate in Computer Application [REVISED]- Eng",
      "Certificate in Computer Application [REVISED]-Hindi",
      "Dress Designing (Certificate in Ladies Wear) English Hindi",
      "Electrical_Technician English Hindi",
      "Electrical_Technician-(601-701)",
      "Yoga Teachers Training Programme (Hindi) Hindi English",
      "Certificate in Desktop Publishing English",
      "Certificate Course in Security Service English",
      "Certificate in Mushroom Production Revised (English)",
      "Certificate in Mushroom Production Revised-Theory (Hindi)",
      "Certificate in Mushroom Production Revised-Practical(Hindi)",
      "VERMI COMPOST PRODUCER (REVISED)-Theory & Practical (NSQF Level 3)",
      "Certificate in Vermicomposting [REVISED]",
      "Certificate in Vermicomposting [REVISED] English",
      "Certificate in Vermicomposting [OLD] English Hindi Urdu",
      "Fire Prevention and Industrial Safety English",
      "Certificate in Indian Embroidery [REVISED] (Hindi ) (English )",
      "Certificate in Indian Embroidery [Old] English Urdu Hindi",
      "Certificate in Data Entry Operations English",
      "Certificate in Data Entry Operations(Hindi )",
      "Supplementary Material (Computer & ICT)",
      "Digital Mitra (632)-Theory",
      "Digital Mitra (632)-Practical",
      "होटल फ्रंट ऑफिस ऑपरेशन Hindi English",
      "खाध संसाधन Hindi English",
      "आशुलिपि Hindi",
      "Typewriting Hindi",
      "Basic Computing (Revised)",
      "Hindi Sample Question Paper",
      "English Urdu",
      "Supplementary Material (Computer & ICT)",
      "Yoga Assistant",
      "Yoga Assistant (Hindi)",
      "Typewriting Hindi",
      "House Keeping Urdu English",
      "Certificate Course in Library Science (Chapter Wise)",
      "Hindi || English || Practical || Practical Manual (Hindi) || Practical Manual (English)",
      "Bamboo Cultivation (673)",
      "FOOD_PRODUCTION_MANAGEMENT",
      "FOOD PRODUCTION MANAGEMENT (Practical)",
      "Food and Beverage Operations",
      "Housekeeping and Maintenance",
      "DIPLOMA IN BAKERY AND CONFECTIONARY",
      "Homeopathic Dispensing (718)",
      "Homeopathic Dispensing (719)",
      "होम्योपैथिक वितरण (718-719)",
      "Automotive Service Technician (Four Wheeler)-734",
      "Drinking Water Purifier Technician (Theory)",
      "Drinking Water Purifier Technician (Practical)",
      "Certificate in Institutional Leadership and Management",
      "Diploma in Institutional Leadership and Management",
      "Internship for Diploma in Institutional Leadership and Management programme",
      "Certificate in Organic Grower (Theory)",
      "Certificate in Organic Grower (Practical)",
      "Certificate in Organic Grower (Theory)-[Hindi]",
      "Certificate in Organic Grower (Practical)-[Hindi]",
      "Cyber Security Assistant -Theory",
      "Cyber Security Assistant-Practical",
      "YOGA ASSISTANT SPORTS",
      "YOGA TRAINER SPORTS",
      "YOGA SPORTS INSTRUCTOR",
      "Artificial Intelligence Assistant-Theory",
      "Artificial Intelligence Assistant-Practical",
      "Diploma in Insurance Services (English) Hindi",
      "456-Revised (Eng)",
      "457-Revised (Eng)",
      "458-Revised (Eng)",
      "459-Revised (Eng)",
      "460-Revised (Eng)",
      "Practical_456-460-Revised (Eng)"
    ],
    "lists": [
      [
        "449 Eng",
        "450 Eng",
        "451 Eng"
      ],
      [
        "Practical book (Eng)"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "NIOS LIVE Video"
          ],
          [
            "S.No.",
            "Course Code",
            "Name of The Course",
            "You tube Video",
            "YouTube Link (Sign Language)",
            "Training Schedule"
          ],
          [
            "NSQF Compliance Course"
          ],
          [
            "1",
            "640",
            "Junior Beauty Therapist Theory (4209 KB)",
            "",
            "-",
            "-"
          ],
          [
            "2.",
            "650",
            "Beekeeping Theory (English) Hindi Beekeeping Practical (English)",
            "",
            "-",
            "-"
          ],
          [
            "3",
            "642",
            "Hand and Foot Care Theory (3425 KB) Hand and Foot Care Practical (220 KB) Hand and Foot Care Theory (Hindi Medium) Hand and Foot Care Practical (Hindi Medium)",
            "---",
            "-",
            "-"
          ],
          [
            "4",
            "652",
            "Paddy Farming Theory (English) Hindi Paddy Farming Practical (449 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "5.",
            "660",
            "Web Development -Theory Web Development -Practcal Web Development -Theory (Hindi) Web Development -Practcal (Hindi)",
            "-",
            "-",
            "-"
          ],
          [
            "6.",
            "661",
            "CRM Domestic Voice -(661) CRM Domestic Voice -(661) (Hindi)",
            "",
            "-",
            "-"
          ],
          [
            "7.",
            "663",
            "Computer Hardware Assembly and Maintenance -Theory Computer Hardware Assembly and Maintenance -Theory (Hindi) Supplementary Material (Computer & ICT)",
            "-",
            "-",
            "-"
          ],
          [
            "8.",
            "641",
            "Hair Care and Style NSQF Level -3 English Hair Care and Style NSQF Level -3 Practical Manual English",
            "-",
            "-",
            "-"
          ],
          [
            "1.",
            "612",
            "Beauty Culture and Hair Care Beauty Culture and Hair Care (Practical)",
            "-",
            "-",
            "-"
          ],
          [
            "",
            "",
            "Beauty Culture and Hair Care (Theory) English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "6.",
            "605/606 705-706",
            "Cutting Tailoring & Dress Making English Urdu",
            "-",
            "-",
            "-"
          ],
          [
            "7.",
            "363",
            "Preservation of Fruit and Vegetables English फल एव सब्जियों के परीक्षण Hindi Urdu",
            "-",
            "-",
            "-"
          ],
          [
            "8.",
            "462",
            "Dress Designing (मॉड्यूल) बच्चो के परिधान Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "9.",
            "461",
            "Dress Designing (मॉड्यूल) मूलभूत (सिलाई कौशल) Hindi English Dress Designing",
            "-",
            "-",
            "-"
          ],
          [
            "10.",
            "464",
            "Dress Designing (मॉड्यूल) पुरूषो की परिधान Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "11",
            "257-I",
            "Welding Technology English Hindi Welding Technology",
            "-",
            "-",
            "-"
          ],
          [
            "12",
            "257-I & II",
            "Welding Technology 257 (1 -2)",
            "-",
            "-",
            "-"
          ],
          [
            "13",
            "709/710",
            "Refrigration And Airconditioning Eng प्र्शीतल एव वातानुकूलन Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "16.",
            "439/440/441",
            "Certificate in Early Childhood Care and Education (Eng) Hindi Urdu Certificate in Early Childhood Care and Education ECCE (Revised)Book-1 ECCE (Revised)Book-2 ECCE (Revised)Book-3 ECCE (Revised)Book-Practical",
            "-",
            "-",
            "-"
          ],
          [
            "17.",
            "452-455",
            "Basic Rural Technology Practical (Manual) (English) (Hindi) Basic Rural Technology",
            "-",
            "-",
            "-"
          ],
          [
            "18.",
            "603,604,703,704",
            "Radio & T.V Technician (English) Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "20.",
            "614",
            "Certificate in Yog (Hindi) Certificate in Yog (English)",
            "-",
            "-",
            "-"
          ],
          [
            "21.",
            "666",
            "PanchKarma Assistant English Hindi PanchKarma Assistant",
            "",
            "-",
            "-"
          ],
          [
            "22.",
            "631",
            "Certificate in Computer and office Applications English Certificate in Computer and office Applications (Hindi Medium) Supplementary Material (Computer & ICT)",
            "-",
            "-",
            "-"
          ],
          [
            "23.",
            "445",
            "मूलभूत जीव विज्ञान (भाग -1)",
            "-",
            "-",
            "-"
          ],
          [
            "24.",
            "446",
            "व्र्द्धावस्था के पहलू (भाग -2)",
            "-",
            "-",
            "-"
          ],
          [
            "25.",
            "447",
            "्र्द्धाजनो के समान्य देखभाल ओर विशेष (भाग -3)",
            "-",
            "-",
            "-"
          ],
          [
            "26.",
            "448",
            "व्र्द्धा जनो के योग (भाग -4)",
            "-",
            "-",
            "-"
          ],
          [
            "27.",
            "416",
            "Certificate in Toy Making & Joyful Learning(English) Hindi",
            "-",
            "-",
            "-"
          ],
          [
            ".",
            "417",
            "Certificate in Toy Making & Joyful Learning(English) Hindi",
            "-",
            "-",
            "-"
          ],
          [
            ".",
            "418",
            "Certificate in Toy Making & Joyful Learning(English) Hindi",
            "-",
            "-",
            "-"
          ],
          [
            ".",
            "416,417,418",
            "Certificate in Toy Making & Joyful Learning (Practical Manual )(English)",
            "-",
            "-",
            "-"
          ],
          [
            "28.",
            "218",
            "Typewriting (English) Eng",
            "-",
            "-",
            "-"
          ],
          [
            "29.",
            "253",
            "Solar Energy Technician English Sor Urja Technician Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "32.",
            "451",
            "Community_Health",
            "",
            "-",
            "-"
          ],
          [
            "33.",
            "611",
            "Plumbing and Senitation Hindi English Plumbing and Senitation",
            "-",
            "-",
            "-"
          ],
          [
            "34.",
            "620",
            "Certificate in Construction Supervision (Civil) Hindi English Construction Supervision (Civil)",
            "-",
            "-",
            "-"
          ],
          [
            "35.",
            "652",
            "Paddy Farming English",
            "-",
            "-",
            "-"
          ],
          [
            "39.",
            "471 - 473",
            "Diploma in Medical Imaging and Technology (Module 4 -6) English",
            "-",
            "-",
            "-"
          ],
          [
            "41.",
            "412",
            "Secretarial Procedure English",
            "-",
            "-",
            "-"
          ],
          [
            "42.",
            "413",
            "Computer Application in Office English",
            "-",
            "-",
            "-"
          ],
          [
            "43.",
            "414",
            "Business Communication English",
            "-",
            "-",
            "-"
          ],
          [
            "44.",
            "622",
            "Cetificate_in_Web_Designing_and_Development English Cetificate_in_Web_Designing_and_Development",
            "-",
            "-",
            "-"
          ],
          [
            "46.",
            "411",
            "Certificate in Care of the Elderly (General Care And Specific Need of the Elderly) English",
            "-",
            "-",
            "-"
          ],
          [
            "47.",
            "415",
            "Shorthand Writing English",
            "-",
            "-",
            "-"
          ],
          [
            "48.",
            "430 -435",
            "Diploma In Radiography English",
            "-",
            "-",
            "-"
          ],
          [
            "49.",
            "449 -450",
            "Certificate Course in Community Health Theory English (Theory/Practical) Hindi English Theory Book 449 Eng 450 Eng 451 Eng Certificate Course in Community Health Pratical English Practical book (Eng)",
            "",
            "-",
            "-"
          ],
          [
            "50.",
            "713",
            "दु पहिया वाहन यंत्रिकी Hindi Urdu Certificate in Two Wheeler Mechanism English",
            "-",
            "-",
            "-"
          ],
          [
            "51.",
            "721-722",
            "Certificate Course in Ayurvedic Therapy English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "52.",
            "718 -719",
            "Certificate in Homeopathic Dispensing English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "53.",
            "325 - 425, 329",
            "Stenography English Urdu",
            "-",
            "-",
            "-"
          ],
          [
            "54.",
            "326 -426",
            "Secreterial Practice English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "55.",
            "323 -423",
            "Typewriting English",
            "-",
            "-",
            "-"
          ],
          [
            "56.",
            "410",
            "Certificate in Care of the Elderly (CCE) Aspects of ageing English",
            "-",
            "-",
            "-"
          ],
          [
            "57.",
            "665",
            "Ayurveda Assistant English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "58.",
            "477",
            "Bio-Chemestry English",
            "-",
            "-",
            "-"
          ],
          [
            "59.",
            "653",
            "Poultry Farming Hindi English (old) Poultry Farming Poultry Farming Theory (Revised) Poultry Farming Practical (Revised) (NSQF Level 4)",
            "-",
            "-",
            "-"
          ],
          [
            "60.",
            "409",
            "Certificate in Care of the Elderly (Basic Life Sciences) English",
            "-",
            "-",
            "-"
          ],
          [
            "61.",
            "252",
            "Carpentry English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "62",
            "255",
            "laundry service Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "63.",
            "256",
            "Bakery and Confectionery English Urdu Bakery and Confectionery",
            "-",
            "-",
            "-"
          ],
          [
            "64.",
            "351",
            "Plant protection English Plant protection",
            "-",
            "-",
            "-"
          ],
          [
            "65.",
            "357",
            "Catering management English Hindi Catering management",
            "-",
            "-",
            "-"
          ],
          [
            "66.",
            "362",
            "Soil and Fertiliger Management English Hindi Soil and Fertiliger Management",
            "-",
            "-",
            "-"
          ],
          [
            "67.",
            "711-712",
            "Certificate in Computer Application [Old] Certificate in Computer Application [REVISED]- Eng Certificate in Computer Application [REVISED]-Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "68.",
            "463",
            "Dress Designing (Certificate in Ladies Wear) English Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "69.",
            "601,701,602,702",
            "Electrical_Technician English Hindi Electrical_Technician-(601-701)",
            "-",
            "-",
            "-"
          ],
          [
            "70.",
            "495,496,497,498,499",
            "Yoga Teachers Training Programme (Hindi) Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "71.",
            "613",
            "Certificate in Desktop Publishing English",
            "-",
            "-",
            "-"
          ],
          [
            "72.",
            "615",
            "Certificate Course in Security Service English",
            "-",
            "-",
            "-"
          ],
          [
            "73.",
            "618",
            "Certificate in Mushroom Production Revised (English) Certificate in Mushroom Production Revised-Theory (Hindi) Certificate in Mushroom Production Revised-Practical(Hindi)",
            "",
            "-",
            "-"
          ],
          [
            "74.",
            "621",
            "VERMI COMPOST PRODUCER (REVISED)-Theory & Practical (NSQF Level 3) Certificate in Vermicomposting [REVISED] Certificate in Vermicomposting [REVISED] English Certificate in Vermicomposting [OLD] English Hindi Urdu",
            "-",
            "-",
            "-"
          ],
          [
            "75.",
            "626",
            "Fire Prevention and Industrial Safety English",
            "-",
            "-",
            "-"
          ],
          [
            "76.",
            "628",
            "Certificate in Indian Embroidery [REVISED] (Hindi ) (English ) Certificate in Indian Embroidery [Old] English Urdu Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "77.",
            "632",
            "Certificate in Data Entry Operations English Certificate in Data Entry Operations(Hindi ) Supplementary Material (Computer & ICT) Digital Mitra (632)-Theory Digital Mitra (632)-Practical",
            "-",
            "-",
            "-"
          ],
          [
            "79.",
            "360",
            "होटल फ्रंट ऑफिस ऑपरेशन Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "80.",
            "358",
            "खाध संसाधन Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "81.",
            "324/424",
            "आशुलिपि Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "82.",
            "217",
            "Typewriting Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "83.",
            "608",
            "Basic Computing (Revised) Hindi Sample Question Paper English Urdu Supplementary Material (Computer & ICT)",
            "-",
            "-",
            "-"
          ],
          [
            "84.",
            "667",
            "Yoga Assistant Yoga Assistant (Hindi)",
            "-",
            "-",
            "-"
          ],
          [
            "85.",
            "322 - 422",
            "Typewriting Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "86.",
            "356",
            "House Keeping Urdu English",
            "-",
            "-",
            "-"
          ],
          [
            "87.",
            "436,437,438,479",
            "Certificate Course in Library Science (Chapter Wise) Hindi || English || Practical || Practical Manual (Hindi) || Practical Manual (English)",
            "-",
            "-",
            "-"
          ],
          [
            "88.",
            "673",
            "Bamboo Cultivation (673)",
            "-",
            "-",
            "-"
          ],
          [
            "89.",
            "725",
            "FOOD_PRODUCTION_MANAGEMENT FOOD PRODUCTION MANAGEMENT (Practical)",
            "-",
            "-",
            "-"
          ],
          [
            "90.",
            "726",
            "Food and Beverage Operations",
            "-",
            "-",
            "-"
          ],
          [
            "91.",
            "727",
            "Housekeeping and Maintenance",
            "-",
            "-",
            "-"
          ],
          [
            "92.",
            "729",
            "DIPLOMA IN BAKERY AND CONFECTIONARY",
            "-",
            "-",
            "-"
          ],
          [
            "93.",
            "718-719",
            "Homeopathic Dispensing (718) Homeopathic Dispensing (719) होम्योपैथिक वितरण (718-719)"
          ],
          [
            "94.",
            "734",
            "Automotive Service Technician (Four Wheeler)-734"
          ],
          [
            "95.",
            "677",
            "Drinking Water Purifier Technician (Theory) Drinking Water Purifier Technician (Practical)"
          ],
          [
            "96.",
            "739/740",
            "Certificate in Institutional Leadership and Management Diploma in Institutional Leadership and Management Internship for Diploma in Institutional Leadership and Management programme"
          ],
          [
            "97.",
            "678",
            "Certificate in Organic Grower (Theory) Certificate in Organic Grower (Practical) Certificate in Organic Grower (Theory)-[Hindi] Certificate in Organic Grower (Practical)-[Hindi]"
          ],
          [
            "98.",
            "670",
            "Cyber Security Assistant -Theory Cyber Security Assistant-Practical",
            "-",
            "-",
            "-"
          ],
          [
            "99.",
            "671",
            "YOGA ASSISTANT SPORTS",
            "-",
            "-",
            "-"
          ],
          [
            "100.",
            "741",
            "YOGA TRAINER SPORTS",
            "-",
            "-",
            "-"
          ],
          [
            "101.",
            "742",
            "YOGA SPORTS INSTRUCTOR",
            "-",
            "-",
            "-"
          ],
          [
            "102.",
            "672",
            "Artificial Intelligence Assistant-Theory Artificial Intelligence Assistant-Practical",
            "-",
            "-",
            "-"
          ],
          [
            "Non Compliance Course"
          ],
          [
            "S.No.",
            "Course Code",
            "Name of The Course",
            "You tube Video",
            "YouTube Link (Sign Language)",
            "Training Schedule"
          ],
          [
            "1.",
            "495-499",
            "योग शिक्षक प्रशिक्षण कार्यक्रम (Yoga Teacher Training Programme)",
            "",
            "",
            "-"
          ],
          [
            "2.",
            "456-460",
            "Diploma in Insurance Services (English) Hindi 456-Revised (Eng) 457-Revised (Eng) 458-Revised (Eng) 459-Revised (Eng) 460-Revised (Eng) Practical_456-460-Revised (Eng)",
            "",
            "-",
            "-"
          ],
          [
            "3.",
            "354",
            "-Furniture and Cabinet Nirman Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "4.",
            "412",
            "Secretarial Practices (Hindi)",
            "-",
            "-",
            "-"
          ],
          [
            "5.",
            "-",
            "Computer and Office Applications",
            "-",
            "-",
            "-"
          ],
          [
            "6.",
            "-",
            "Basic Computing Skills",
            "-",
            "-",
            "-"
          ],
          [
            "7.",
            "-",
            "Diploma in Modern Secretarial Practice",
            "-",
            "-",
            "-"
          ],
          [
            "8.",
            "384-484",
            "eTypewriting",
            "-",
            "-",
            "-"
          ],
          [
            "9.",
            "474-477",
            "Diploma in Medical Laboratory Technology",
            "-",
            "-",
            "-"
          ],
          [
            "10.",
            "811-822",
            "प्रकर्तिक चिकित्सा एव योग विज्ञान मे डिप्लोमा (Diploma in Naturopathy and Yogic Science)",
            "-",
            "-",
            "-"
          ],
          [
            "11.",
            "823-832",
            "योग विज्ञान मे डिप्लोमा",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-bakery",
    "title": "bakery",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/bakery.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Introduction (3984 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1 : Ingredients and Equipments (8982 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2 : Biscuits (6334 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3 : Cakes (6234 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4 : Icings (13912 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5 : Pastes or mixtures (8598 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6 Breads and Bread Rolls (8968 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7 Danish Pastries and Croissant (0223 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8 : Accounting Procedures(12758 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9 : Glossary of Bakery Terms(5070 KB)",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-bamboo-cultivation-673",
    "title": "Bamboo Cultivation (673)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/bamboo-cultivation-(673).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Lesson-01",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-02",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-03",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-04",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-05",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-06",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-07",
            "-",
            "-",
            "-"
          ],
          [
            "Practical Manual",
            "-",
            "-",
            "-"
          ],
          [
            "Pre Page Practical Manual",
            "-",
            "-",
            "-"
          ],
          [
            "Pre Page",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-basic-rural-technology",
    "title": "Basic Rural Technology",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/basic-rural-technology.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [
      [
        "Our Health (452) (47883 KB)",
        "Agriculture and Animal Husbandry (453) (12788 KB)",
        "Rural Engineering (454) (78888 KB)",
        "Home Environment and Basics of Electricity (54616 KB)",
        "Section B - Basics of Electricity (59568 KB)",
        "Practical Manual (152046 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-beauty-therapy-640",
    "title": "Beauty Therapy (640)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/beauty-therapy-(640).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Theory",
            "-",
            "",
            "-"
          ],
          [
            "Practical",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-beauty",
    "title": "beauty",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/beauty.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Lesson 1 Grooming and Personality (6417 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2 Body Perfection (11569 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3 Communication Skills (6664 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4 Manicure and Pedicure (11907 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5 Mehendi Application (5198 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6 Science of Skin and Hair (4197 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7 Hair and its Care (10222 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8 Superfluous Hair Removal (6416 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9 Facial and Massage (6954 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10 Make-up (5242 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11 Hair Cutting Tools (5876 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12 Technique of Hair Cutting (6964 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13 Hair Styling (7083 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 14 Colouring and Perming(6096 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Practical",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1 Body Massage (2416 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 2 Removal OF Superflous hair (2589 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 3 MAnicure & Pedicure (3739 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 4 Eye Brow Shaping (1741 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 5 Plain Facial (2231 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 6 Facial For Drry Skin (3113 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 7 Make Up (2694 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 8 Hair Cutting and Shaping (4181 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 9 Styling (2503 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 10 Artifical Aids in Hair Styling (2358 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 11 Hair Colouring (2587 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 12 Hair Perming (1582 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 13 Setting up and Care of the Beauty Saloon (8512 KB)",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-certificate-course-in-library-science",
    "title": "Certificate Course in Library Science",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/certificate-course-in-library-science.aspx",
    "paragraphs": [
      "विषय 2 : ग्रंथालय संसाधन : अधिग्रहण तथा प्रसंस्करण (437)",
      "PRACTICAL GUIDE",
      "SYLLABUS FOR PRACTICAL EXAMINATION"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Subject -1: LIBRARY AND SOCIETY (436)",
            "विषय -1 ग्रंथालय और समाज (436)",
            "-",
            "-"
          ],
          [
            "Lesson-1 Library and its Purpose",
            "पाठ -1: ग्रंथालय और इसका उद्देश्य",
            "-",
            "-"
          ],
          [
            "Lesson - 2 Libraries, Documentation Centre and Information Centres",
            "पाठ -2 : ग्रंथालय, प्रलेखन केंद्र और सूचना केंद्र",
            "-",
            "-"
          ],
          [
            "Lesson -3 Five Laws of Library Science",
            "पाठ - 3 ग्रंथालय विज्ञान के पाँच नियम",
            "-",
            "-"
          ],
          [
            "Lesson-4 Types of Libraries",
            "पाठ -4 ग्रंथालय के प्रकार",
            "-",
            "-"
          ],
          [
            "Lesson-5 Library and Information Services",
            "पाठ -5 पुस्तकालय और सूचना सेवा",
            "-",
            "-"
          ],
          [
            "Subject -2: LIBRARY RESOURCES: ACQUISTION AND PROCESSING (437)",
            "विषय 2 : ग्रंथालय संसाधन : अधिग्रहण तथा प्रसंस्करण (437)",
            "-",
            "-"
          ],
          [
            "Lesson-1 Introduction to Library Materials",
            "पाठ -1: पुस्तकालय सामाग्री का परिचय",
            "-",
            "-"
          ],
          [
            "Lesson -2 Introduction to Library Classification",
            "पाठ -2 ग्रंथालय वर्गीकरण का परिचय",
            "-",
            "-"
          ],
          [
            "Lesson-3 Introduction to Library Catalogue",
            "पाठ -3 ग्रंथालय प्र्सूचीकरण का परिचय",
            "-",
            "-"
          ],
          [
            "Lesson - 4 Maintenance of Periodicals",
            "पाठ - 4 पत्रिकाओ का रख - रखाव",
            "-",
            "-"
          ],
          [
            "Lesson-5 Maintenance of Library Materials",
            "पाठ -5 ग्रंथालय सामाग्री का रख - रखाव",
            "-",
            "-"
          ],
          [
            "Subject -3 LIBRARY RECORDS (438)",
            "विषय -3 ग्रंथालय अभिलेख (438)",
            "-",
            "-"
          ],
          [
            "Lesson -1 Need, purpose and Types of Library records",
            "पाठ - 1 ग्रंथालय अभिलेखो की आवश्यकता, प्रायोजना तथा प्रकार",
            "-",
            "-"
          ],
          [
            "Lesson-2 Introduction to Accession Register,",
            "पाठ - 2 परिग्रहन पंजिका का परिचय",
            "-",
            "-"
          ],
          [
            "Lesson - 3 Library Catalogue and Shelf-list",
            "पाठ - 3 ग्रंथालय प्रसूचीकरण तथा परिचय",
            "-",
            "-"
          ],
          [
            "Lesson -4 Records for Periodicals Registration",
            "पाठ - 4 पत्रिकाओ के पंजीकरण के अभिलेख",
            "-",
            "-"
          ],
          [
            "Lesson- 5 Circulation Records",
            "पाठ - 5 आदान- प्रदान अभिलेख",
            "-",
            "-"
          ],
          [
            "Subject -4 COMPUTER APPLICATIONS IN LIBRARIES (478)",
            "विषय -4 ग्रंथालयों में कंप्यूटर के प्रयोग (478)",
            "-",
            "-"
          ],
          [
            "Lesson - 1 Computer Fundamentals",
            "पाठ - 1 कंप्यूटर के मूलभूत तत्व",
            "-",
            "-"
          ],
          [
            "Lesson- 2 Computer Applications",
            "पाठ -2 कंप्यूटर अनुप्रयोग",
            "-",
            "-"
          ],
          [
            "Lesson-3 Library Automation",
            "पाठ --3 ग्रंथालय स्वचलन",
            "-",
            "-"
          ],
          [
            "Lesson - 4 Resource Sharing and Networking",
            "पाठ - 4 संसाधन साझा करना तथा नेटवर्किंग",
            "-",
            "-"
          ],
          [
            "SAMPLE QUESTION PAPER",
            "-",
            "-",
            "-"
          ],
          [
            "Subject -1 (436) : Library and Society",
            "-",
            "-",
            "-"
          ],
          [
            "Subject -2 (437) Library Resource : Acquisition and Processing",
            "-",
            "-",
            "-"
          ],
          [
            "Subject -3 (438) Library Records",
            "-",
            "-",
            "-"
          ],
          [
            "Subject -4 (478) Computer Applications in Libraries",
            "-",
            "-",
            "-"
          ],
          [
            "PRACTICAL GUIDE SYLLABUS FOR PRACTICAL EXAMINATION",
            "-",
            "-",
            "-"
          ],
          [
            "Subject - 1 (436) LIBRRY AND SOCIETY",
            "-",
            "-",
            "-"
          ],
          [
            "Subject -2 (437) LIBRARY RESOURCES: ACQUISITION AND PROCESSING",
            "-",
            "-",
            "-"
          ],
          [
            "Subject-3 (438) LIBRARY RECORD",
            "-",
            "-",
            "-"
          ],
          [
            "Subject- 4 (478) COMPUTER APPLICATION IN LIBRARIES",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-certificate-in-computer-application",
    "title": "Certificate in Computer Application",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/certificate-in-computer-application.aspx",
    "paragraphs": [
      "Please, follow the links below for details.",
      "Please, follow the links below for details."
    ],
    "lists": [
      [
        "Lesson-1 Basic Concepts (103 KB)",
        "Lesson-2 Computer Organisation (160 KB)",
        "Lesson-3 Software and Programming Languages (85 KB)",
        "Lesson-4 Communication and Computer Network (123 KB)",
        "Lesson-5 Operating System (113 KB)",
        "Lesson-6 Using Window XP (1.04 MB)",
        "Lesson-7 Basics of MS Word (304 KB)",
        "Lesson-8 Working with Text (93 KB)",
        "Lesson-9 Working with Tables, Graphics and Pages (171 KB)",
        "Lesson-10 Document Views and Formatting (268 KB)",
        "Lesson-11 Mail Merge (233 KB)",
        "Lesson-12 MS Excel: Basic (285 KB)",
        "Lesson-13 Formatting Worksheets (132 KB)",
        "Lesson-14 Formulas and Functions (263 KB)",
        "Lesson-15 Charts and Graphics (299 KB)",
        "Lesson-16 Preparing Slides (8.55 MB)",
        "Lesson-17 Fundamental of Internet (88 KB)"
      ],
      [
        "Lesson-1 Introduction to Systems Analysis and Design (79 KB)",
        "Lesson-2 System description Techniques (98 KB)",
        "Lesson-3 System Development Methodologies (119 KB)",
        "Lesson-4 Visual FoxPro - An Introduction (500 KB)",
        "Lesson-5 Visual FoxPro - Menu System (759 KB)",
        "Lesson-6 Creating Tables and Viewing Data (233 KB)",
        "Lesson-7 Creating Query with Query Wizard and Query Designer (289 KB)",
        "Lesson-8 Creating Form with form Wizard and Form Designer (227 KB)",
        "Lesson-9 Creating Reports with Report Wizard and Report Designer (264 KB)",
        "Lesson-10 Fundamentals of 'C' (83 KB)",
        "Lesson-11 Operators and Expressions in 'C' (72 KB)",
        "Lesson-12 Input and Output of data (69 KB)",
        "Lesson-13 A complete C Program (69 KB)",
        "Lesson-14 Making decisions in 'C' (87 KB)",
        "Lesson-15 Functions in 'C' (72 KB)",
        "Lesson-16 Arrays (73 KB)",
        "Lesson-17 Pointers (71 KB)",
        "Lesson-18 Structures and unions (69 KB)",
        "Lesson-19 Data files (69 KB)",
        "Lesson-20 C Preprocessor (59 KB)",
        "Lesson-21 Setting up a computer business centre (46 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-certificate-in-mushroom-production-revised-618",
    "title": "Certificate in Mushroom Production Revised (618)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/certificate-in-mushroom-production-revised-(618).aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Lesson-01.pdf",
            "-",
            "-",
            "L-1"
          ],
          [
            "Lesson-02.pdf",
            "-",
            "-",
            "L-2"
          ],
          [
            "Lesson-03.pdf",
            "-",
            "-",
            "L-3"
          ],
          [
            "Lesson-04.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-05.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-06.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-07.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-08.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-09.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-10.pdf",
            "-",
            "-",
            "L-10"
          ],
          [
            "Lesson-11.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-12.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-13.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson-14.pdf",
            "-",
            "-",
            "-"
          ],
          [
            "Practical_Manual",
            "-",
            "-",
            "-"
          ],
          [
            "Pre Page Theory",
            "-",
            "-",
            "-"
          ],
          [
            "Pre Page Practical Manual",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-computer-and-office-applications",
    "title": "Computer and Office Applications",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/computer-and-office-applications.aspx",
    "paragraphs": [
      "1. Basic Concepts of Computer (1.25 MB)",
      "2. Basics of Data Communication and Computer Networking (262 KB)",
      "3. Introduction to Internet (239 KB)",
      "4. Office Productivity Tools (Part I) (3.13 MB)",
      "5. Office Productivity Tools (Part II) (5.71 MB)",
      "5a. Office Productivity Tools (Part II) (2.74 MB)",
      "6. Planning and Designing a Website (62 KB)"
    ],
    "lists": [],
    "tables": []
  },
  {
    "slug": "vocational-courses-construction-supervision-civil",
    "title": "Construction Supervision (Civil)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/construction-supervision-(civil).aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Lesson-1 Nomenclatures and their Meaning (51 KB)",
            "पाठ्यक्रम 1 (51 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-2 Introduction to Drawing (513 KB)",
            "पाठ्यक्रम 2 (513 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-3 Surveying (218 KB)",
            "पाठ्यक्रम 3 (218 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-4 Introduction to Construction Work (170 KB)",
            "पाठ्यक्रम 4 (170 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-5 Earth Work (Cutting and Filling) (700 KB)",
            "पाठ्यक्रम 5 (700 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-6 Prevention of Building from Termite and Dampness (114 KB)",
            "पाठ्यक्रम 6 (114 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-7 Security Arrangements (72 KB)",
            "पाठ्यक्रम 7 (72 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-8 Building Materials (96 KB)",
            "पाठ्यक्रम 8 (96 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-9 Brick Work (1.48 MB)",
            "पाठ्यक्रम 9 (1.48 MB)",
            "-",
            "-"
          ],
          [
            "Lesson-10 Ordinary Cement Concrete (531 KB)",
            "पाठ्यक्रम 10 (531 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-11 Reinforced Cement Concrete (540 KB)",
            "पाठ्यक्रम 11 (540 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-12 Roof (318 KB)",
            "पाठ्यक्रम 12 (318 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-13 Plastering, Painting and Polishing (53 KB)",
            "पाठ्यक्रम 13 (53 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-14 Flooring (1.08 MB)",
            "पाठ्यक्रम 14 (1.08 MB)",
            "-",
            "-"
          ],
          [
            "Lesson-15 Wooden and Fabrication Work (1.54 MB)",
            "पाठ्यक्रम 15 (1.54 MB)",
            "-",
            "-"
          ],
          [
            "Lesson-16 Construction of Drains/Sewers (257 KB)",
            "पाठ्यक्रम 16 (257 KB)",
            "-",
            "-"
          ],
          [
            "Lesson-17 Road Work (194 KB)",
            "पाठ्यक्रम 17 (194 KB)",
            "-",
            "-"
          ],
          [
            "Appendix A List of Equipments, B List of Class Room Requirements, C Faculty and Supporting Staff (31 KB)",
            "-",
            "-",
            "-"
          ],
          [
            "Appendix D, E Site Plan, Elevation & Cross Sections, F Centre Line Map, G Centre Line Map, H Centre Line Map (5.89 MB)",
            "-",
            "-",
            "-"
          ],
          [
            "Syllabus (17 KB)",
            "पाठ्य विवरण (17 KB)",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-crm-domestic-voice-661",
    "title": "CRM Domestic Voice (661)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/crm-domestic-voice-(661).aspx",
    "paragraphs": [
      "1. L-4",
      "2. L-4 (part2 )",
      "1. L-11",
      "2. L-11(part-2)"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Theory",
            "-",
            "",
            "-"
          ],
          [
            "Practical",
            "-",
            "-",
            "-"
          ],
          [
            "Theory",
            "-",
            "-",
            "-"
          ],
          [
            "Lesson 1",
            "-",
            "-",
            "L-1"
          ],
          [
            "Lesson 2",
            "-",
            "-",
            "L-2"
          ],
          [
            "Lesson 3",
            "-",
            "-",
            "L-3"
          ],
          [
            "Lesson 4",
            "-",
            "-",
            "1. L-4 2. L-4 (part2 )"
          ],
          [
            "Lesson 5",
            "-",
            "-",
            "L-5"
          ],
          [
            "Lesson 6",
            "-",
            "-",
            "L-6"
          ],
          [
            "Lesson 7",
            "-",
            "-",
            "L-7"
          ],
          [
            "Lesson 8",
            "-",
            "-",
            "L-8"
          ],
          [
            "Lesson 9",
            "-",
            "-",
            "L-9"
          ],
          [
            "Lesson 10",
            "-",
            "-",
            "L-10"
          ],
          [
            "Lesson 11",
            "-",
            "-",
            "1. L-11 2. L-11(part-2)"
          ],
          [
            "Practical",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 1",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 2",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 3",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 4",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 5",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 6",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 7",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 8",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 9",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 10",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 11",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 12",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 13",
            "-",
            "-",
            "-"
          ],
          [
            "Practical 14",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-diploma-in-insurance-services-english-456-460",
    "title": "Diploma in Insurance Services (English) (456-460)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/diploma-in-insurance-services-(english)-(456-460).aspx",
    "paragraphs": [
      "Please, follow the links below for details.",
      "Table of Contents (198 KB)",
      "Table of Contents (213 KB)",
      "Table of Contents (218 KB)",
      "Table of Contents (214 KB)",
      "Table of Contents (204 KB)"
    ],
    "lists": [
      [
        "Recent Trends in Insurance Sector (231 KB)",
        "Business Opportunities in Insurance Sector (155 KB)",
        "Forms of Business Organization (274 KB)",
        "Principles of Management (152 KB)",
        "Basic Accounting Principles (274 KB)",
        "Communication (206 KB)",
        "Information Technology (IT) Application in Insurance (181 KB)"
      ],
      [
        "Risk & Insurance (216 KB)",
        "Introduction to Insurance (234 KB)",
        "Essentials of Insurance Contract (151 KB)",
        "Principles of Life Insurance (163 KB)",
        "Principles of General Insurance (300 KB)",
        "Peculiarities of Insurance Contracts (138 KB)"
      ],
      [
        "Life Insurance Products",
        "Insurance Documents (195 KB)",
        "Life Insurance Underwriting (223 KB)",
        "Premium and Bonus (217 KB)",
        "Policy Conditions (247 KB)",
        "Group Insurance (202 KB)",
        "Claims and Settlement (200 KB)",
        "Project Work-Life Insurance"
      ],
      [
        "Fire Insurance (233 KB)",
        "Marine Insurance (252 KB)",
        "Motor Insurance (232 KB)",
        "Personal Accident Insurance (198 KB)",
        "Health Insurance (229 KB)",
        "Rural Insurance (251 KB)",
        "Liability Insurance & Documents in General Insurance (191 KB)"
      ],
      [
        "Insurance Regulatory & Development Authority Act (190 KB)",
        "Regulations issued by IRDA (250 KB)",
        "Investments, Accounts & Misc Provisions (195 KB)",
        "Rights & Remedies Available to Consumers (185 KB)",
        "Public Liability Insurance Act 1991, Workmen Compensation Act 1923 and Motor Vehicle Act 1988 (158 KB)",
        "Laws Related to Marine Insurance and Income Tax Provisions Related to Insurance (210 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-diploma-in-modern-secretarial-practice",
    "title": "Diploma in Modern Secretarial Practice",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/diploma-in-modern-secretarial-practice.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [
      [
        "Lesson-1 Introduction to Stenography (45 KB)",
        "Lesson-2 Consonants (41 KB)",
        "Lesson-3 Vowels, Diphthongs, Triphones, Diphones and Abbreviated 'W' (60 KB)",
        "Lesson-4 Grammalogues, Punctuation Signs and Phraseography (35 KB)",
        "Lesson-5 Alternative Forms of 'R' and 'H' (50 KB)",
        "Lesson-6 Circles, Loops & Hooks (119 KB)",
        "Lesson-7 Compound Consonants and Medial Semi-Circle (48 KB)",
        "Lesson-8 Upward and Downward 'L' and 'SH' (35 KB)",
        "Lesson-9 Halving and Doubling Principles (75 KB)",
        "Lesson-10 Contractions, Prefixes, Suffixes, Intersections, Figures and Advanced Phrases (136 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-diploma-in-naturopathy-and-yogic-science",
    "title": "Diploma in Naturopathy and Yogic Science",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/diploma-in-naturopathy-and-yogic-science.aspx",
    "paragraphs": [
      "प्राकृतिक चिकित्सा - 812",
      "प्राकृतिक चिकित्सा का व्यावरिक ज्ञान (प्रयोगिक)- 815"
    ],
    "lists": [
      [
        "For Admission visit voc.nios.ac.in",
        "Brochure (32 KB)",
        "प्रशिक्षण केंद्र तालिका"
      ],
      [
        "योग का आधार भूत ज्ञान -811",
        "प्राकृतिक चिकित्सा - 812",
        "मानव शरीर रचना, क्रिया विज्ञान ओर योग के प्रभाव-813",
        "योग अभ्यास (प्रयोगिक) - 814",
        "प्राकृतिक चिकित्सा का व्यावरिक ज्ञान (प्रयोगिक)- 815",
        "मानव शरीर रचना, क्रिया विज्ञान ओर योग के प्रभाव - 816",
        "यौगिक अभ्यास 817",
        "प्राकृतिक चिकित्सा 818",
        "अन्य प्राचीन प्राकृतिक चिकित्सा पद्धतिया 819",
        "यौगिक अभ्यास (प्रायोगिक ) (820)",
        "प्राकृतिक चिकित्सा (प्रायोगिक ) -821",
        "अन्य प्राचीन प्राकृतिक चिकित्सा पद्धतिया (प्रायोगिक ) - 822"
      ],
      [
        "Basics of Yoga -811",
        "Basics of Naturopathy -812",
        "Human Anatomy, Physiology and EffectsYoga -813",
        "Yoga Practices -814",
        "Applied Training of Naturopathy (Practical) -815",
        "Human Anatomy, Physiology and Effects of Yoga -816",
        "Yogic Therapy -817",
        "Naturopathy -818",
        "Other Ancient Naturopathy Systems -819",
        "Yoga Therapy (Practical) -820",
        "Naturopathy (Practical) -821",
        "Other Ancient Naturopathy Systems (Practical) -822"
      ],
      [
        "Guidelines for Practical Examination DNYS (814)",
        "Guidelines for Practical Examination DNYS (815)",
        "Guidelines for Practical Examination DNYS (816)",
        "Guidelines for Practical Examination DNYS (820-822)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-dmlt",
    "title": "dmlt",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/dmlt.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [
      [
        "Lesson-1 Composition of blood and Normal Erythropoiesis (290 KB)",
        "Lesson-2 Technique of blood collection (276 KB)",
        "Lesson-3 Estimation of Hemoglobin (280 KB)",
        "Lesson-4 Hematocrit (290 KB)",
        "Lesson-5 Selection & registration of donors (272 KB)",
        "Lesson-6 Collection of blood from donors (276 KB)",
        "Lesson-7 ABO Blood grouping (290 KB)",
        "Lesson-8 Erythrocyte Sedimentation Rate (ESR) (280 KB)",
        "Lesson-9 Staining of PBF and interpretation of normal and abnormal red cell morphology (280 KB)",
        "Lesson-10 Maturation and development of leucocytes (280 KB)",
        "Lesson-11 Formation of platelets & thrombocytopenia (282 KB)",
        "Lesson-12 Rhesus Blood Group System (280 KB)",
        "Lesson-13 Pretransfusion testing & Compatibility testing (283 KB)",
        "Lesson-14 Transfusion Reactions (286 KB)",
        "Lesson-15 Introduction to Anemia (288 KB)",
        "Lesson-16 Microcytic hypochromic anemia (275 KB)",
        "Lesson-17 Macrocytic anemia(273 KB)",
        "Lesson-18 Hemolytic anemia (280 KB)",
        "Lesson-19 Hemolytic anemia due to abnormal Hemoglobin synthesis (280 KB)",
        "Lesson-20 Hemolytic anemia due to abnormal Red Cell Enzymes (280 KB)",
        "Lesson-21 Screening for blood transfusion transmitted infections (287 KB)",
        "Lesson-22 Antiglobulin test (287 KB)",
        "Lesson-23 Leukemia (288 KB)",
        "Lesson-24 Haemostasis (289 KB)",
        "Lesson-25 Autoimmune Hemolytic Anemia (AHA) (287 KB)",
        "Lesson-26 Hemolytic disease of New Born (HDNB) (287 KB)",
        "Lesson-27 Blood components(287 KB)"
      ],
      [
        "Lesson-1 Introduction to histopathology (286 KB)",
        "Lesson-2 Light Microscopy(286 KB)",
        "Lesson-3 Special Light Microscopy (285 KB)",
        "Lesson-4 Receiving of surgical Specimens (286 KB)",
        "Lesson-5 Fixation of tissues (286 KB)",
        "Lesson-6 Decalcification (286 KB)",
        "Lesson-7 Tissue Processing(286 KB)",
        "Lesson-8 Embedding (286 KB)",
        "Lesson-9 Microtome (286 KB)",
        "Lesson-10 Hematoxylin and Eosin Staining(286 KB)",
        "Lesson-11 Staining methods to demonstrate special/Special tissue (286 KB)",
        "Lesson-12 Metachromatic staining(286 KB)",
        "Lesson-13 Lipid stain(286 KB)",
        "Lesson-14 Staining techniques for demonstration and identification of microorganisms (286 KB)",
        "Lesson-15 Cryostat and frozen section(290 KB)",
        "Lesson-16 Procedures for DNA, RAN and Mitochondria demonstration(286 KB)",
        "Lesson-17 Special processing(286 KB)",
        "Lesson-18 Immunohistochemistry(286 KB)",
        "Lesson-19 Electron Microscopy(286 KB)",
        "Lesson-20 Museum Techniques(286 KB)",
        "Lesson-21 Exfoliative Cytology(286 KB)",
        "Lesson-22 Cytology specimen collection & storage(286 KB)",
        "Lesson-23 Cytology specimen processing & staining (286 KB)",
        "Lesson-23 Cytology disposal of human waste(286 KB)",
        "Lesson-25 Cytology staining methods(286 KB)",
        "Lesson-26 Cytologic screening(292 KB)",
        "Lesson-27 Quality control in cytology (286 KB)",
        "Lesson-28 Cytomorphology (290 KB)",
        "Lesson-29 Hormonal assessment (286 KB)",
        "Lesson-30 Fine needle aspiration cytology (286 KB)",
        "Lesson-31 Morphology of organs(286 KB)"
      ],
      [
        "Lesson 1. Morphology & Classification of Bacteria (290 KB)",
        "Lesson 2.Common Staining techniques (290 KB)",
        "Lesson 2.Common Staining techniques (290 KB)",
        "Lesson 3. Nutrition & Growth of Bacteria (290 KB)",
        "Lesson 4.Sterilization & Disinfection (290 KB)",
        "Lesson 5.Biomedical Waste Management(290 KB)",
        "Lesson 6.Laboratory Safety & Standard Precautions (290 KB)",
        "Lesson 7.Normal Flora of human body(290 KB)",
        "Lesson 8.Pathogenesis of Bacterial Infection (290 KB)",
        "Lesson 9.Culture Media (290 KB)",
        "Lesson 10. Methods of Isolation of Bacteria (290 KB)",
        "Lesson 11. Bacterial Identification Tests(290 KB)",
        "Lesson 12. Antimicrobial Susceptibility testing(290 KB)",
        "Lesson 13. Quality control in Microbiology(290 KB)",
        "Lesson 14. Staphylococcus(290 KB)",
        "Lesson 15. Streptococci (290 KB)",
        "Lesson 16. Pneumoccus(290 KB)",
        "Lesson 17. Enterococcus(290 KB)",
        "Lesson 18. Neisseria(290 KB)",
        "Lesson 19. Corynbacteria (290 KB)",
        "Lesson 20. Mycobacterium (286 KB)",
        "Lesson 21. E.Coli, Klebsiella (286 KB)",
        "Lesson 22. Enterobacter, Citrobacter, Serratia & Edwardsiella (286 KB)",
        "Lesson 23. Salmonella (286 KB)",
        "Lesson 24. Shigella(286 KB)",
        "Lesson 25. Proteus, Providencia (286 KB)",
        "Lesson 26. Yersinia (286 KB)",
        "Lesson 27. Vibros & related organisms (286 KB)",
        "Lesson 28. Pseudomonas (286 KB)",
        "Lesson 29. Haemophillus (286 KB)",
        "Lesson 30. Bordetella (286 KB)",
        "Lesson 31. Spirochetes (286 KB)",
        "Lesson 32. Rickettsia(286 KB)",
        "Lesson 33. Chlamydia (286 KB)",
        "Lesson 34. Mycoplasm & L-forms (286 KB)",
        "Lesson 35. Spore forming Anaerobes (286 KB)",
        "Lesson 36. Nonsporing Anaerobes(286 KB)",
        "Lesson 37. Medical Parasitology (286 KB)",
        "Lesson 38. E. Histolytica and other Rhizopodia (286 KB)",
        "Lesson 39. Plasmodium (286 KB)",
        "Lesson 40. Nematode (286 KB)",
        "Lesson 41. Entrobius Vermicularis (286 KB)",
        "Lesson 42. Leishmaniasis (286 KB)",
        "Lesson 43. Nematodes classification (286 KB)",
        "Lesson 44. Hook worm and strongyloides (286 KB)",
        "Lesson 45. Trichuris Trichura (286 KB)",
        "Lesson 46. Trematodes (286 KB)",
        "Lesson 47. Cestodes(286 KB)",
        "Lesson 48. Echinococcus Granulosus(286 KB)",
        "Lesson 49. Tissue nematodes(286 KB)",
        "Lesson 50. Stool Examination (286 KB)",
        "Lesson 51. Morphology & General Properties of fungi(286 KB)",
        "Lesson 52. Laboratory diagnosis of fungal infection's (286 KB)",
        "Lesson 53. Morphology & General Properties of viruses (286 KB)",
        "Lesson 54. Laboratory diagnosis of viral infection's(286 KB)",
        "Lesson 55. Immunity (286 KB)",
        "Lesson 56. Antigens (286 KB)",
        "Lesson 57. Immunoglobulins (286 KB)",
        "Lesson 58. Complement (286 KB)",
        "Lesson 59. Structure & function of immune system(286 KB)",
        "Lesson 60. Agglutination (286 KB)",
        "Lesson 61. Complement fixation test (286 KB)",
        "Lesson 62. Immunoflourescence(286 KB)",
        "Lesson 63. EIA and RIA(286 KB)",
        "Lesson 64. Auto Immunity and auto immune diseases(286 KB)",
        "Lesson 65. Organ transplantation(286 KB)"
      ],
      [
        "Lesson 1. General Biochemistry (376 KB)",
        "Lesson 2.Carbohydrates (376 KB)",
        "Lesson 3.Carbohydrate Metabolism (467 KB)",
        "Lesson 4.Protein (376 KB)",
        "Lesson 5. Lipids (376 KB)",
        "Lesson 6. Nucleiotides (576 KB)",
        "Lesson 7. Clinical Chemistry (676 KB)",
        "Lesson 8. Enzymes (376 KB)",
        "Lesson 9. Biological Oxidation, Electron transfer Chain & Oxidative Phosphorylation(376 KB)",
        "Lesson 10. Vitamins (376 KB)",
        "Lesson 11. Minerals (376 KB)",
        "Lesson 12. Hormones (376 KB)",
        "Lesson 13. Clinical biochemistry (376 KB)",
        "Lesson 14. Body Water, Osmolarity and Ionic composition of Body fluids (376 KB)",
        "Lesson 15. Nutrition (376 KB)",
        "Lesson 16. Kidney function tests (376 KB)",
        "Lesson 17. Liver function tests (376 KB)",
        "Lesson 18. Spectrophotometric techniques, Light emission & scattering techniques (376 KB)",
        "Lesson 19. Basic principles of radioactive measurements (376 KB)",
        "Lesson 20. Electro chemistry (376 KB)",
        "Lesson 21. Electrophoresis (376 KB)",
        "Lesson 22. Chromatography & Mass spectrophotometer (376 KB)",
        "Lesson 23. Clinical enzymology (376 KB)",
        "Lesson 24. lmmuno- chemical techniques (376 KB)",
        "Lesson 25. Automation in clinical laboratory (376 KB)",
        "Lesson 26. Laboratory quality management (376 KB)",
        "Lesson 27. Electrolyte and blood gases (376 KB)",
        "Lesson 28. Centrifuge(376 KB)",
        "Lesson 29. Primary and secondary standards (376 KB)",
        "Lesson 30. Radioactive Isotopes (376 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-etypewriting",
    "title": "ETypewriting",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/etypewriting.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [
      [
        "e-Typewriting (3113 KB)",
        "Keyboarding (12486 KB)",
        "Touch Typewriting (5023 KB)",
        "Typewriting Speed and Accuracy (1692 KB)",
        "Managing Documents Using Word Processor (43055 KB)",
        "Official Document Preparation (1316 KB)",
        "Managing Data Through Spreadsheets (33655 KB)",
        "Presentation (27054 KB)",
        "Proof Reading (1141 KB)",
        "Using Internet (14796 KB)"
      ],
      [
        "e-Typewriting in Hindi Medium (21759 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-gender-green-teacher",
    "title": "Gender Green Teacher",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/gender-green-teacher.aspx",
    "paragraphs": [],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Material in PDF",
            "Media"
          ],
          [
            "English",
            "Hindi",
            "Video",
            "Audio"
          ],
          [
            "Theory Book",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ],
          [
            "-",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-secretarial-practices-hindi",
    "title": "Secretarial Practices (Hindi)",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/secretarial-practices-(hindi).aspx",
    "paragraphs": [
      "Please, follow the links below for details.",
      "Table of Contents (61.1 KB)"
    ],
    "lists": [
      [
        "निजी सचिव का अर्थ, महत्व, कौशल, और कर्तव्य (70 KB)",
        "संगठनात्मक ढांचा (7.82 MB)",
        "संमप्रेण (14.1 MB)",
        "व्याव्सायिक पत्राचार (99.1 KB)",
        "डाक की व्यवस्था (120 KB)",
        "रिकार्डो का अनुरक्ष्ण (232 KB)",
        "मुलाकाती समय (54.5 KB)",
        "बैठकें (90.1 KB)",
        "यात्रा व्यवस्थाए (154 KB)",
        "कार्यालय उपकरण (266 KB)",
        "कंप्यूटर का मौलिक ज्ञान (312 KB)",
        "प्रेक्टिकल गतिविधिया (49.6 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "vocational-courses-vocational-archive",
    "title": "Vocational Archive",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/vocational-archive.aspx",
    "paragraphs": [
      "Handloom Weaving Course-",
      "कृषि उत्पादन के लिए जल प्रबध (हिन्दी)",
      "Water Management for Crop Production English",
      "Four Wheeler Mechanism English Urdu",
      "मोटर वाहन इंजिन यंत्रिकी (हिन्दी)",
      "Footwear Design & Production Module 1 Hindi",
      "Footwear Design & Production Module 2 Hindi",
      "Footwear Design & Production Module 3 Hindi",
      "Advanced Web Designing English"
    ],
    "lists": [],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "S.No.",
            "Course Code",
            "Name of The Course",
            "You tube Video",
            "YouTube Link (Sign Language)",
            "Training Schedule"
          ],
          [
            "NIOS - MICROSOFT COLLABORATIVE COURSES /PROGRAMMES"
          ],
          [
            "1",
            "730 & 731",
            "Certificate in Artificial Intelligence,Data Analytics and Machine Learning",
            "-",
            "-",
            "-"
          ],
          [
            "2",
            "732 & 733",
            "Certificate in Data Science",
            "-",
            "-",
            "-"
          ],
          [
            "3",
            "668",
            "Fibre to Fabric Eng Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "4",
            "669",
            "Handloom Weaving Eng Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "5",
            "670",
            "Design Development Eng Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "6",
            "671",
            "Dyeing and Printing Eng Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "7",
            "672",
            "Entrepreneurship for Handloom Weavers Eng Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "8",
            "352",
            "कृषि उत्पादन के लिए जल प्रबध (हिन्दी) Water Management for Crop Production English Water Management for Crop Production",
            "-",
            "-",
            "-"
          ],
          [
            "9",
            "353",
            "शुक्ति मशरूम उत्पादन",
            "-",
            "-",
            "-"
          ],
          [
            "10",
            "251",
            "Jute Utpadan Technology",
            "-",
            "-",
            "-"
          ],
          [
            "11",
            "623/723",
            "Four Wheeler Mechanism (English) Urdu",
            "-",
            "-",
            "-"
          ],
          [
            "12",
            "624/724",
            "Four Wheeler Mechanism English Urdu मोटर वाहन इंजिन यंत्रिकी (हिन्दी)",
            "-",
            "-",
            "-"
          ],
          [
            "13",
            "629",
            "Welding and Metal Fabrication (Hindi)",
            "-",
            "-",
            "-"
          ],
          [
            "14",
            "254",
            "Bio gas Urja Technisian Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "15",
            "355",
            "Electro- Plating Hindi English",
            "-",
            "-",
            "-"
          ],
          [
            "16",
            "623-723",
            "Certificate Course in Four Wheeler Chassis Mechanisms (Motor Vahan) Hindi Urdu",
            "-",
            "-",
            "-"
          ],
          [
            "17",
            "419",
            "Footwear Design & Production English",
            "-",
            "-",
            "-"
          ],
          [
            "18",
            "420",
            "Footwear & Design English",
            "-",
            "-",
            "-"
          ],
          [
            "19",
            "421",
            "Footwear Design & Production English",
            "-",
            "-",
            "-"
          ],
          [
            "20",
            "716",
            "Footwear Design & Production Module 1 Hindi Footwear Design & Production Module 2 Hindi Footwear Design & Production Module 3 Hindi",
            "-",
            "-",
            "-"
          ],
          [
            "21",
            "633",
            "Advanced Web Designing English",
            "-",
            "-",
            "-"
          ]
        ]
      }
    ]
  },
  {
    "slug": "vocational-courses-water-management",
    "title": "water management",
    "category": "Vocational",
    "sourceUrl": "https://www.nios.ac.in/online-course-material/vocational-courses/water-management.aspx",
    "paragraphs": [
      "Please, follow the links below for details."
    ],
    "lists": [
      [
        "Module 1 Unit 1 : Soil Water (47883 KB)",
        "Module 1 Unit 2 : Plant and Atmosphere (4257 KB)",
        "Module 2 Unit 1 : SCHEDULING IRRIGATION TO CROP (4257 KB)",
        "Module 2 Unit 2 : METHODS AND DEPTH OF IRRIGATION WATER(3995 KB)",
        "Practical Manual(4521 KB)"
      ]
    ],
    "tables": []
  },
  {
    "slug": "online-course-materialhi",
    "title": "ऑनलाइन पाठ्यक्रम सामग्री: राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान",
    "category": "Special & General",
    "sourceUrl": "https://www.nios.ac.in/online-course-materialhi.aspx",
    "paragraphs": [],
    "lists": [
      [
        "मुख्य पृष्ठ",
        "ऑनलाइन पाठ्यक्रम सामग्री"
      ],
      [
        "माध्यमिक पाठ्यक्रम",
        "उच्‍चतर माध्यमिक पाठ्यक्रम",
        "भारतीय ज्ञान परंपरा",
        "व्‍यावसायिक पाठ्यक्रम",
        "मुक्‍त बेसिक शिक्षा",
        "प्रारंभिक शिक्षा में डिप्‍लोमा (डी.एल.एड.)",
        "जन स्‍वास्‍थ्‍य",
        "संकाय सदस्‍यों से पूछें",
        "अक्षमों के लिए अध्‍ययन सामग्री"
      ]
    ],
    "tables": []
  }
];
