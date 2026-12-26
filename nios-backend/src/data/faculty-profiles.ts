export interface FacultyTable {
  headers: string[];
  rows: string[][];
}

export interface FacultyProfile {
  slug: string;
  image?: string;
  name: string;
  role: string;
  department: string;
  sourceUrl: string;
  headings: string[];
  paragraphs: string[];
  lists: string[][];
  tables: FacultyTable[];
}

export const FACULTY_PROFILES: FacultyProfile[] = [
  {
    "slug": "director-academic",
    "name": "Dr. Rajiv Kumar Singh",
    "role": "Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/director-academic.aspx",
    "headings": [
      "Brief Profile",
      "Dr. Rajiv Kumar Singh",
      "Designation: Director (Academic)",
      "Department: Academic",
      "E-mail: diracad@nios.ac.in",
      "Office Phone: 0120-4626903"
    ],
    "paragraphs": [
      "Dr. Rajiv Kumar Singh is presently serving as Director (Academic) at National Institute of Open Schooling, India. He is having more than 20 years of experience in the school education system and has rendered his services at various levels. He has extensively worked for curriculum planning and development at Primary, Secondary and Senior Secondary levels. He has published extensively in the area of curriculum development, technology enabled education, Open Distance Learning, and eLearning. Most recently, he has edited the book titled 'Addressing the Learning Needs of Out-of-School Children and Youths through the Expansion of Open Schooling' published by Commonwealth of Learning (COL), Canada. He is also Chief Editor of International Journal of Open Schooling (IJOS) published by NIOS.",
      "As head of Academic Department, Dr. Singh has guided the department in successful implementation of various innovative projects and programmes in NIOS. Some of these selected interventions include:",
      "(i) launching of thee-Library platform of NIOS- \"DEEP' (Digital Education and E-Resource Platform) which has more than 12000 freely downloadable e-books and 340 e-newspapers and can be remotely accessed 24x7.",
      "(ii)Second Chance Education and Vocational Learning (SCE) with UN Women-India.",
      "(iii) World bank supported Project Tejaswini for socio-economic empowerment of adolescent girls and young women in Jharkhand with Government of Jharkhand.",
      "(iv) introduction ofIndian Sign Language based curriculum which won UNESCO King Sejong Award in the year 2021 as well as development of Inclusive Education Policy.",
      "(v) opening ofIndian Knowledge Tradition (IKT) Centre in NIOS, which led to offering of various course and development of self-learning material in various areas of Indian Knowledge System.",
      "(vi) promotion of Sindhi Language and certification of certificate and diploma courses in collaboration with National Council for Promotion of Sindhi Language (NCPSL).",
      "(vii) 'Introduction of New Course in Bhoti Language and Bodh Darshan\" for the benefit ofMonastic Community of Monks at Buddhist Monasteriesin collaboration with Indian Himalayan Council of Nalanda Buddhist Tradition (IHCNBT), Ministry of Culture, Govt. of India.",
      "(viii) imparting education to Madarsa studentsthrough collaboration with Jamiat-i- Ulema Hind Project, Islamic Madarsas and MCE Society.",
      "(ix) Extending support and strengtheningState Open Schools (SOSs)through capacity building and other academic support.",
      "(x) live learning support to NIOS learners through Swayam Prabha/PM eVidya channels since COVID 19 outbreak in 2020.",
      "Dr. Singh has been on various national policy framing committees which includes Thematic Core Group for implementing Inclusive Education, Early Childhood Care and Education and finalization of Tool Kit and class room and School support Plan of Govt. of India. He also worked as the Member of Review Committee, Govt. of India for National Education Policy(NEP), 2020, the Member of Committee for implementing PM e-Vidya Programme; member of National Focus Group to prepare Position Paper in the area of Adult Education for providing inputs for the National Curriculum Frameworks and member of Committee at Association of Indian Universities (AIU) for developing a Standard Operating Procedure for granting equivalence to the Government and Private School Boards and giving equivalence to foreign boards and boards with in the country."
    ],
    "lists": [],
    "tables": []
  },
  {
    "slug": "koushalya",
    "image": "/images/staff/koushalya.jpg",
    "name": "Ms. Koushalya Barik",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/koushalya.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Ms. Koushalya Barik",
      "Designation : Deputy Director(Academic)",
      "Department : ODES"
    ],
    "paragraphs": [
      "Office Phone : 0120-4089834 E-mail : koushalyabarik@nios.ac.in Personal Webpage :",
      "Addition of more courses/programmes inVirtual Open Schooling platform",
      "On going activity"
    ],
    "lists": [
      [
        "Master degree in Mathematics, B. Ed., DCA, Certificate in Designing & Facilitating e-Learning (level 5) from Open Polytechnic, New Zealand; Ph. D. (thesis submitted)"
      ],
      [
        "E- Learning and Open Educational Resources (OER)"
      ],
      [
        "17 years in NIOS as faculty"
      ],
      [
        "Designed and developed Certificate Programme in ICT Applications for Virtual Open Schooling (VOS). The same is uploaded in moodle platform. Apart from the course content, Progamme Guide, question bank, assignments, project work and practical activities for the above programme are also developed and uploaded at website."
      ],
      [
        "Awarded scholarship from the Open Polytechnic, New Zealand in 2012 for further studies in e-learning. Attended several conferences and seminars at national and international levels."
      ],
      [
        "\"Introduction of Credit System in School Curriculum: An NIOS Perspective\" COMOSA Journal of Open Schooling Vol. 4, No. 2, July-December. 2013",
        "\"EnrolmentTrendofVocational Education Programmes in Open Schooling: A Study of NIOS, India\", COMOSA Journal of Open Schooling,Vol. 1, No. 1, July-December. 2010",
        "\"IntegratingVocationalEducationwithAcademicEducationinCommonwealthOpenSchools\"Chapter on NIOS, Commonwealth of Learning, British Columbia, Canada, 2012 (coauthor)",
        "\"Open Vocational Education and Entrepreneurship Development\" in Ambasht, N. K. (ed.) Enterprising Community Education, National Institute of Open Schooling, 2003 (coauthor)",
        "'Role of Distance Education in Imparting VocationalEducation at School Level' Proceedings of XV Annual Conference of the Asian Association of Open Universities, New Delhi, 2002.",
        "'Skill Upgradation of Primary Teachers Through Information Technology' International Workshop on Information and Communication Technology for Professional Development of Primary Education Personnel, New Delhi,2001",
        "'Roles and Applications of Information and Communication Technology', in M.A. Education Programme (IGNOU), 2009",
        "'Impact of Computers in Education', in B. Ed. Programme (IGNOU), 2001",
        "'The Computer System-Hardware for Educational Computing', in B.Ed. Programme (IGNOU), 2001",
        "'Introduction to DBMS',in Certificate in Computer Applications (NIOS)",
        "'Use of Rational and Arithmetical Operations in dBASE' in Certificate in Computer Applications (NIOS)",
        "Database Arrangements'in Certificate Computer Applications (NIOS)",
        "'MultipleDatabaseConcepts' inCertificateinComputerApplications (NIOS)",
        "'Computer Fundamentals'in Certificate in Basic Computing (NIOS)'Internet and Services' in Certificate in Web Designing(NIOS) 2007"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Revision of courses in Computer and IT Sector Addition of more courses/programmes inVirtual Open Schooling platform",
            "March 2016 On going activity"
          ]
        ]
      }
    ]
  },
  {
    "slug": "anitanair",
    "image": "/images/staff/anitanair.jpg",
    "name": "Ms. Anitha Nair",
    "role": "Deputy Director",
    "department": "Vocational Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/anitanair.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Anitha Nair",
      "Designation :Deputy Director",
      "Department : Vocational Education"
    ],
    "paragraphs": [
      "Office Phone : 0120-4626921 E-mail : anithanair@nios.ac.in Personal Webpage :",
      "Designing and development of courses in the ODL mode in the area of Office Management and Secretarial Practice, development of Teachers Manual, Development of Question Paper Design and Blue print, Video programmes for the distant learners",
      "--",
      "Assignments in Hand",
      "Expected date of completion",
      "Coordination of Live Video every Wednesday and Mukta Vidya Vani every day",
      "Once a week",
      "Coordination of three MOOCS vocational programmes",
      "January/February",
      "Coordination and supervision of 06 new courses being developed and 03 existing courses being revised in the area of Business and Commerce and Home Science",
      "December 2019",
      "Coordination of development of Vocational Prospectus 2019",
      "February 2019",
      "Coordination of 16 vocational MOOCS courses being developed in all vocational major areas",
      "December 2019 and few to be carried forward in 2020",
      "Reply to MHRD representations/RTIs/Parliament/Grievances",
      "Regular Activity",
      "Establishment of Vocational Study Centre at Tihar, Mandoli and Rohini Jails",
      "Jan/Feb 2019",
      "Coordination of AVI Coordinators meeting",
      "Regular Activity"
    ],
    "lists": [
      [
        "Masters in English Literature, B.Ed and Diploma in Secretarial Practice"
      ],
      [
        "Designing and development of courses in the ODL mode in the area of Office Management and Secretarial Practice, development of Teachers Manual, Development of Question Paper Design and Blue print, Video programmes for the distant learners"
      ],
      [
        "Four years teaching experience in the YWCA of Delhi, Ashoka Road for 12 th pass and Graduate students",
        "Twenty Years in NIOS in various capacities; as Academic Officer (09 years), Assistant Director (08 years) Deputy Director (03 years)",
        "Worked in Regional Centre Delhi, Student Support Service Dept and Vocational Dept of NIOS"
      ],
      [
        "Coordinated various Exhibitions in various cities in collaboration with Confederation of Indian Industry.",
        "Coordinated the prelim study by Quality Council of India regarding Vocational programmes and activities.",
        "Coordinated the development of four Vocational courses on Swayam platform with Media unit on regular basis. All courses launched on time.",
        "Coordinate the development of NSQF alignment of courses for approval of the NSQC.",
        "Coordinated the weekly live video of the vocational programs every Wednesday.",
        "Liasoning with Officials of Ministry of Textiles for implementation of the Handloom Weaving project and Handicraft Artisans project.",
        "Coordinated the conduct of two Departmental Advisory Meetings in one year.",
        "Coordinated the various AVI Coordinators meeting in various states.",
        "Conduct of Akansha event at Gandhinagar for the divyangs.",
        "Reviewed development of Training Schedule of various courses.",
        "Reply to all Grievances and MHRD representations and Parliament Questions on regular basis.",
        "Coordinated the development of one of the modules of Handloom Weaving SLM - 'Entrepreneurship for Handloom Weavers'."
      ],
      [
        "Awarded two times Certificate of Merit by DAV Committee whilst doing Bachelor programme from Delhi University.",
        "Lifetime Member of IASAP (Indian Association of Secretaries and Administrative Professional, Delhi Chapter",
        "Received Appreciation Certificate for the work on Handloom Weavers program from the competent authority of NIOS",
        "Presented 'Learner Engagement Activity - NIOS Report' at a workshop conducted by British Council, UK Chapter at Birmingham, United Kingdom."
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Assignments in Hand",
            "Expected date of completion"
          ],
          [
            "Coordination of Live Video every Wednesday and Mukta Vidya Vani every day",
            "Once a week"
          ],
          [
            "Coordination of three MOOCS vocational programmes",
            "January/February"
          ],
          [
            "Coordination and supervision of 06 new courses being developed and 03 existing courses being revised in the area of Business and Commerce and Home Science",
            "December 2019"
          ],
          [
            "Coordination of development of Vocational Prospectus 2019",
            "February 2019"
          ],
          [
            "Coordination of 16 vocational MOOCS courses being developed in all vocational major areas",
            "December 2019 and few to be carried forward in 2020"
          ],
          [
            "Reply to MHRD representations/RTIs/Parliament/Grievances",
            "Regular Activity"
          ],
          [
            "Establishment of Vocational Study Centre at Tihar, Mandoli and Rohini Jails",
            "Jan/Feb 2019"
          ],
          [
            "Coordination of AVI Coordinators meeting",
            "Regular Activity"
          ]
        ]
      }
    ]
  },
  {
    "slug": "bkrai",
    "image": "/images/staff/bkrai.jpg",
    "name": "Dr. Bal Krishan Rai",
    "role": "Deputy Director, Academic",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/bkrai.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. Bal Krishan Rai",
      "Designation : Deputy Director, Academic",
      "Department : Academic"
    ],
    "paragraphs": [
      "Office Phone : 0120-4089891 E-mail : bkrai@nios.ac.in Personal Webpage :",
      "Bifurcation of Curriculum at Secondary and Senior secondary level",
      "February 2019",
      "Development of learners guide at Senior Secondary level",
      "May 2019",
      "Development of Audio and Video Programmes in Hindi Subject at both Secondary and Senior Secondary Level.",
      "May 2019",
      "Developed Tutor Marked Assignments in Hindi at both Secondary and Senior Secondary Level.",
      "March/April 2019",
      "Standardization of Marking Scheme in Hindi at both Secondary and Senior Secondary Level",
      "March/April and October/November 2019",
      "Web Radio Programme at Secondary and Senior Secondary Levels",
      "Ongoing",
      "Development of Sindhi Language Course at Senior Secondary Level",
      "May 2019",
      "Workshop of Sindhi for the promotion of language",
      "Three per Year",
      "Development of Videos for Sign Language in Hindi subjects",
      "December 2019",
      "Development/updating of question Bank of Hindi at Senior Secondary Level",
      "December 2019",
      "Organise Academic council meeting",
      "July and December 2019",
      "Support in International activities",
      "Ongoing",
      "Anchoring for the live telecast at vagda channel",
      "Ongoing",
      "Language editing of different subjects",
      "Ongoing",
      "Compilation of Rajbhasha Report",
      "Ongoing",
      "Monitoring of in library activities",
      "Ongoing",
      "Monitoring of different subjects like Accountancy, Business Studies karnatic music, Hindustani Music",
      "Ongoing",
      "Organising Matribhasha Divas and other important activities",
      "February and other designated dates",
      "Monitoring of Regional languages and Regional Mediums",
      "Ongoing",
      "Correspondence with MHRD other educational institutions",
      "Ongoing",
      "Compilation of TMA of Hindi / English and other languages & mediums",
      "July/August 2019",
      "Compilation and preparation of Annual Report",
      "September 2019",
      "Revision of Hindi subject at senior secondary level",
      "As per decision",
      "Development of self learning material at OBE level",
      "As per decision",
      "Preparation of guidelines and other documents",
      "Ongoing",
      "Reply of RTI of academic department",
      "Ongoing",
      "Preparing Annual plan of activities and estimated budget for 2019-2020",
      "March 2019",
      "Organise seminar\\Conference",
      "November/December",
      "Preparing open learning magazine",
      "July 2019",
      "Supporting activities of other departments",
      "Ongoing"
    ],
    "lists": [
      [
        "M.A. (Hindi and Mass Communication), M. Phil., Ph.D.(University of Delhi),Certificate Course in Translation(English-Hindi)"
      ],
      [
        "Adhunik Hindi Sahitya (Prose and Poetry) and Open and Distance Learning",
        "M. Phil. Topic - 'Gantantra Divas ki ShobhaYatra' (Ravindernath Tyagi) :Samvedana or Shilp",
        "Ph.D. Topic: Hindi ke Lalit Nibhandhon mein Manav Mulya",
        "Specialization: Translation, Editing and Mass Communication, Official Language Hindi"
      ],
      [
        "Assistant Director(Academic) since 28.10.2016 at National Institute of Open Schooling, MHRD, Government of India, NOIDA.",
        "Academic Officer (Hindi) since July 2009 at the National Institute of Open Schooling, MHRD, Government of India, NOIDA.",
        "Hindi Officer since November 1999 at the National Institute of Open Schooling, MHRD, Government of India, NOIDA.",
        "Hindi Translator at Mahanagar Telephone Nigam Ltd. Since September 1996"
      ],
      [
        "Development of Audio and Video Programmes in Hindi Subject at both Secondary and Senior Secondary Level.",
        "Developed Tutor Marked Assignments in Hindi at both Secondary and Senior Secondary Level.",
        "Standardization of Marking Scheme in Hindi at both Secondary and Senior Secondary Level.",
        "Web Radio Programme at Secondary and Senior Secondary Levels",
        "Development of Sindhi Language Course at Secondary Level",
        "Workshop of Sindhi for the promotion of language",
        "Development of Videos for Sign Language in 6 subjects",
        "Development/updation of Question Bank of Hindi at sec. Level",
        "Organised Academic council meeting",
        "Supported in International activities",
        "Compered for the live telecast at vagda channel",
        "Languageeditingof different subjects",
        "Compilation of Rajbhasha Report",
        "Monitoring of Regional languages& Regional Mediums",
        "Monitoring of in library activities",
        "Monitoring of different subjects like Physical Education &Yog, karnatic music, Hindustani Music",
        "Organising Matribhasha Divas and other important activities",
        "Correspondence with MHRD othereducational institutions",
        "Compilation of TMA of Hindi / English and other languages & mediums",
        "Compilation and preparation of Annual Report"
      ],
      [
        "Member Curriculum Committee of 'Hindi' course offered at secondary level & senior secondary level by National Institute of Open Schooling, MHRD, Govt. of India.",
        "Member Curriculum Committee of 'Open basic education' level by National Institute of Open Schooling, MHRD, Govt. of India.",
        "Achieve Masters Trainer Certificate from Quality Council of India in collaboration with SQA, Scottish Qualification Authority, Scotland"
      ],
      [
        "Hindi ke Lalit Nimandon mein Manav Mulya",
        "Gantantra Divas kiShobhaYatra (RavindernathTyagi) : Samvedana or Shilp",
        "Vaivaharic Sameeksha Siddhant aur Viniyog",
        "Bhramargeet Saar",
        "About 15 Articles have been published in various Magazines and National Newspapers"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Bifurcation of Curriculum at Secondary and Senior secondary level",
            "February 2019"
          ],
          [
            "Development of learners guide at Senior Secondary level",
            "May 2019"
          ],
          [
            "Development of Audio and Video Programmes in Hindi Subject at both Secondary and Senior Secondary Level.",
            "May 2019"
          ],
          [
            "Developed Tutor Marked Assignments in Hindi at both Secondary and Senior Secondary Level.",
            "March/April 2019"
          ],
          [
            "Standardization of Marking Scheme in Hindi at both Secondary and Senior Secondary Level",
            "March/April and October/November 2019"
          ],
          [
            "Web Radio Programme at Secondary and Senior Secondary Levels",
            "Ongoing"
          ],
          [
            "Development of Sindhi Language Course at Senior Secondary Level",
            "May 2019"
          ],
          [
            "Workshop of Sindhi for the promotion of language",
            "Three per Year"
          ],
          [
            "Development of Videos for Sign Language in Hindi subjects",
            "December 2019"
          ],
          [
            "Development/updating of question Bank of Hindi at Senior Secondary Level",
            "December 2019"
          ],
          [
            "Organise Academic council meeting",
            "July and December 2019"
          ],
          [
            "Support in International activities",
            "Ongoing"
          ],
          [
            "Anchoring for the live telecast at vagda channel",
            "Ongoing"
          ],
          [
            "Language editing of different subjects",
            "Ongoing"
          ],
          [
            "Compilation of Rajbhasha Report",
            "Ongoing"
          ],
          [
            "Monitoring of in library activities",
            "Ongoing"
          ],
          [
            "Monitoring of different subjects like Accountancy, Business Studies karnatic music, Hindustani Music",
            "Ongoing"
          ],
          [
            "Organising Matribhasha Divas and other important activities",
            "February and other designated dates"
          ],
          [
            "Monitoring of Regional languages and Regional Mediums",
            "Ongoing"
          ],
          [
            "Correspondence with MHRD other educational institutions",
            "Ongoing"
          ],
          [
            "Compilation of TMA of Hindi / English and other languages & mediums",
            "July/August 2019"
          ],
          [
            "Compilation and preparation of Annual Report",
            "September 2019"
          ],
          [
            "Revision of Hindi subject at senior secondary level",
            "As per decision"
          ],
          [
            "Development of self learning material at OBE level",
            "As per decision"
          ],
          [
            "Preparation of guidelines and other documents",
            "Ongoing"
          ],
          [
            "Reply of RTI of academic department",
            "Ongoing"
          ],
          [
            "Preparing Annual plan of activities and estimated budget for 2019-2020",
            "March 2019"
          ],
          [
            "Organise seminar\\Conference",
            "November/December"
          ],
          [
            "Preparing open learning magazine",
            "July 2019"
          ],
          [
            "Supporting activities of other departments",
            "Ongoing"
          ]
        ]
      }
    ]
  },
  {
    "slug": "shivali",
    "image": "/images/staff/shivali.jpg",
    "name": "Ms. Shivali Chawla",
    "role": "Assistant Director",
    "department": "Vocational Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/shivali.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Shivali Chawla",
      "Designation : Assistant Director",
      "Department : Vocational Education Department"
    ],
    "paragraphs": [
      "Room No : 509 Office Phone : 0120-4089852 Residence Phone : - E-mail : shivali@nios.ac.in Personal Webpage :",
      "Post graduate in Business Administration with specialization in Finance . Business Administration Graduate specialization in HR & IT",
      "Education Administration and Management , Vocational Education , Business Management , Finance , Marketing, HR",
      "Thirteen years of experience in education sector at both higher education and at school level. Worked as Assistant Professor in University of Delhi for five years teaching various subjects related to Commerce and Business Studies such as Quantitative Techniques , Financial Management, Entrepreneurship , Industrial relations etc . Joined as Academic Officer with National Institute of Open Schooling developing course material for secondary , senior secondary and vocational programmes such as Insurance services, Secretarial Practices, e-typewriting, Entrepreneurship in English and Hindi language. Presently working with NIOS as Assistant Director in Vocational Education Department.",
      "Launching of vocational streams in respective areas of vocational education",
      "Development of MOOCS for Sound Technician course",
      "Development of implementation guidelines for RPL for VE courses",
      "Development of NOS based NSQF complaint courses",
      "June 2019",
      "July 2019",
      "April 2019",
      "Dec 2019",
      "Continuous activity"
    ],
    "lists": [
      [
        "Post graduate in Business Administration with specialization in Finance . Business Administration Graduate specialization in HR & IT"
      ],
      [
        "Education Administration and Management , Vocational Education , Business Management , Finance , Marketing, HR"
      ],
      [
        "Thirteen years of experience in education sector at both higher education and at school level. Worked as Assistant Professor in University of Delhi for five years teaching various subjects related to Commerce and Business Studies such as Quantitative Techniques , Financial Management, Entrepreneurship , Industrial relations etc . Joined as Academic Officer with National Institute of Open Schooling developing course material for secondary , senior secondary and vocational programmes such as Insurance services, Secretarial Practices, e-typewriting, Entrepreneurship in English and Hindi language. Presently working with NIOS as Assistant Director in Vocational Education Department."
      ],
      [
        "As Assistant Director at Regional Centre Kochi was responsible for organizing and conduct of public exam twice in a year . Evaluation and result cell related activities esp. timely submission and settlement of discrepancy cases thereafter",
        "Conduct of On Demand Examination",
        "Translation of PMGDISHA question bank in Malayalam .",
        "Translation work of TMA in Malayalam.",
        "Monitoring of Regional centre accounts and ensured smooth conduct of audit during the year.",
        "Translation of D.eled programme guide in Malayalam",
        "Conduct of D.EL.ED exams in the state of Kerala",
        "Expansion of OBE programs and increased admissions in Kerala",
        "Accreditation and strengthening of AI'S , AVI's in the region",
        "Conducted orientation programmes at various clusters for Handloom weavers project . Approx 128 candidates enrolled within the region ."
      ],
      [
        "UGC NET Qualified .",
        "Certified Internal Auditor.",
        "Certificate in Designing and Facilitating e-learning from Open Polytechnic of New Zealand"
      ],
      [
        "-"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Launching of vocational streams in respective areas of vocational education Development of MOOCS for Sound Technician course Development of implementation guidelines for RPL for VE courses Development of NOS based NSQF complaint courses Unit head of monitoring and evaluation cell in Vocational Education Department for Monitoring of AVIs",
            "June 2019 July 2019 April 2019 Dec 2019 Continuous activity"
          ]
        ]
      }
    ]
  },
  {
    "slug": "rachna",
    "image": "/images/staff/rachna.jpg",
    "name": "Ms. Rachna Bhatia",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/rachna.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. Rachna Bhatia",
      "Designation : Deputy Director (Academic) & Regional Director - Kolkata",
      "Department : Academic"
    ],
    "paragraphs": [
      "Room No : Office Phone : Residence Phone : - E-mail : rachnabhatia@nios.ac.in Personal Webpage :",
      "Coordinated Cultural Activities for NIOS Foundation Day Celebration for year 2014",
      "Attended and actively participated in one session and presented a paper on 'Hindi Curriculum Development and Vigyan' in \"Rashtriya Hindi Vigyan Sammelan-2014\" held at Bhopal on 1-2 August, 2014 organised by Madhya Pradesh Vigyan evam Prodyogiki Parishad, Vigyan Bharati and Atal Bihari Vajpeyi Hindi Vishwa Vidyalaya.",
      "Prepared presentation for one session and Group work done on 'Translation of items in Hindi' on 29 August, 2014 and repeat session scheduled to be held on 2 September but actually held on 3 September ,2014 in a training programme organized by Capacity Building Cell for new question paper setters.",
      "Coordinated series of Silver Jubilee Lectures (7th onwards) during Silver Jubilee year celebration in 2013 on behalf of Academic Department.",
      "Initiated learners' engagements activities at NIOS by arranging Swami Vivekanand Competitions-Creative Writing, Poster and Painting etc. on behalf of Academic Department during Silver Jubilee year celebration year. Later on in year 2014, Celebration of Swatantrata Diwas, Bal Swachhta Diwas, Shiksha Diwas etc. were celebrated with NIOS Learners at NIOS HQs by Academic Department.",
      "CPIO for responding RTIs on behalf of Academic Department",
      "Planning and Monitoring of allocated AOs and SEOs",
      "Monitoring of Language Courses -Hindi and Urdu in Academic Department.",
      "Monitoring the development of Tutor Marked Assignments in all Subjects at Secondary and Senior Secondary Level",
      "To prepare schedule for Monitoring of Standardization of Marking Scheme of Secondary and Senior Secondary Examination for October-November, 2014 and March-April, 2015.",
      "Monitoring the submission of Rajbhasha timahi report in time on behalf of Academic Department and to attend Samiti Baithak trice a year.",
      "To provide the Academic inputs for draft Academic Prospectus for Session 2015-16 as member of the Prospectus Committee.",
      "To finalize monthly programme schedule for Live telecast on Mukta Vidya Vani-Audio streaming for Academic Department for Secondary and Senior Secondary Level and to monitor the same.",
      "Ongoing",
      "Ongoing",
      "Ongoing",
      "Done submitted the CRCs for approval of the Competent Authority.",
      "Done for April-May, 2015 Examination. In September, 2015 will do for October-November, 2015 Examination.",
      "Ongoing",
      "Done in time.",
      "Last week of Every month"
    ],
    "lists": [
      [
        "B. Sc., M. A. (Linguistics and Hindi), M. Phil., Ph. D"
      ],
      [
        "Text Book development, Hindi Language Teaching, Literary Interviews, ICT, ODL."
      ],
      [
        "21 Year working experience in NIOS.",
        "Affiliated as Resource Person in different Course/ Textbook Development Programmes",
        "Indira Gandhi Open University- Written lessons for various level courses in Hindi",
        "Development of Textbooks for Hindi Elective Course in NCERT for Class XI and XII",
        "Evaluation and Secret work done for NIOS, IGNOU and Dakshin Bharat Hindi Prachar Sabha, Chennai, Post Graduate Courses."
      ],
      [
        "Developed and Finalized the ISO Document and Annual Reports for year 2012-13, 2013-14 on behalf of Academic Department. Coordinated Cultural Activities for NIOS Foundation Day Celebration for year 2014 Attended and actively participated in one session and presented a paper on 'Hindi Curriculum Development and Vigyan' in \"Rashtriya Hindi Vigyan Sammelan-2014\" held at Bhopal on 1-2 August, 2014 organised by Madhya Pradesh Vigyan evam Prodyogiki Parishad, Vigyan Bharati and Atal Bihari Vajpeyi Hindi Vishwa Vidyalaya. Prepared presentation for one session and Group work done on 'Translation of items in Hindi' on 29 August, 2014 and repeat session scheduled to be held on 2 September but actually held on 3 September ,2014 in a training programme organized by Capacity Building Cell for new question paper setters. Coordinated series of Silver Jubilee Lectures (7th onwards) during Silver Jubilee year celebration in 2013 on behalf of Academic Department. Initiated learners' engagements activities at NIOS by arranging Swami Vivekanand Competitions-Creative Writing, Poster and Painting etc. on behalf of Academic Department during Silver Jubilee year celebration year. Later on in year 2014, Celebration of Swatantrata Diwas, Bal Swachhta Diwas, Shiksha Diwas etc. were celebrated with NIOS Learners at NIOS HQs by Academic Department."
      ],
      [
        "Got Merit Scholarship during Post- Graduation in Linguistics Department, AMU, Aligarh"
      ],
      [
        "Book Published: \"Sahityik Sakshatkar Aur Dr. Rangra\", 2009, Tej Prakashan, Delhi.",
        "Edited book published \"Naari Vimarsh\" 2011, by Kusum Prakashan, Aligarh"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Open Basic Education Programme - Academic and Administrative work CPIO for responding RTIs on behalf of Academic Department Planning and Monitoring of allocated AOs and SEOs Monitoring of Language Courses -Hindi and Urdu in Academic Department. Monitoring the development of Tutor Marked Assignments in all Subjects at Secondary and Senior Secondary Level To prepare schedule for Monitoring of Standardization of Marking Scheme of Secondary and Senior Secondary Examination for October-November, 2014 and March-April, 2015. Monitoring the submission of Rajbhasha timahi report in time on behalf of Academic Department and to attend Samiti Baithak trice a year. To provide the Academic inputs for draft Academic Prospectus for Session 2015-16 as member of the Prospectus Committee. To finalize monthly programme schedule for Live telecast on Mukta Vidya Vani-Audio streaming for Academic Department for Secondary and Senior Secondary Level and to monitor the same.",
            "Ongoing Ongoing Ongoing Ongoing Done submitted the CRCs for approval of the Competent Authority. Done for April-May, 2015 Examination. In September, 2015 will do for October-November, 2015 Examination. Ongoing Done in time. Last week of Every month"
          ]
        ]
      }
    ]
  },
  {
    "slug": "praveenchauhan",
    "image": "/images/staff/praveenchauhan.jpg",
    "name": "Dr. (Ms.) Praveen Chauhan",
    "role": "Assistant Director (Academic)",
    "department": "Vocational Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/praveenchauhan.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. (Ms.) Praveen Chauhan",
      "Designation : Assistant Director",
      "Department : Vocational Education Department"
    ],
    "paragraphs": [
      "Room No : 504 Office Phone : 0120-4089852 Residence Phone : - E-mail : praveen.nios@yahoo.com Personal Webpage :",
      "Natural Dyes, Clothing and Textiles, Human Development and Childhood Studies, Open and Distance Learning",
      "Handicraft Artisan Program",
      "Handloom Weavers Program",
      "ISO Certification",
      "Course Development and Translation",
      "Miscellaneou s",
      "Assignments in Hand",
      "Expected date of completion",
      "Development of course on Self Employed Tailor as per national occupational standards",
      "June 2019",
      "Revision of Certificate course in Bakery and Confectionery",
      "July 2020",
      "Revision of Two Year Diploma Course in Dress Designing",
      "December 2019",
      "Translation of course on Indian Embroidery",
      "April 2019",
      "Translation of Certificate course on Self Employed Tailor",
      "November 2019",
      "Development of MOOCs on Hair care and Styling",
      "April 2019",
      "Development of MOOCs on Hand and Foot Care",
      "December 2019",
      "Work related to implementation of Handloom Weavers Program of NIOS and Ministry of Textiles",
      "On going",
      "Work related to implementation of Handicraft Artisans Program of NIOS with Ministry of Textiles",
      "On going",
      "Work related to NIOS- ITDC jointly run courses.",
      "As required",
      "Live Audio and video programmes for Mukta Vidya Vani and Vagda Channel",
      "As per schedule"
    ],
    "lists": [
      [
        "Graduation (Home Science) and Post-graduation (Textiles and Clothing) from CCS Haryana Agricultural University, Hisar.",
        "Ph.D. in Textiles and Clothing from CCS Haryana Agricultural University, Hisar"
      ],
      [
        "Natural Dyes, Clothing and Textiles, Human Development and Childhood Studies, Open and Distance Learning"
      ],
      [
        "Working as Assistant Director (Academic) from December 2018.",
        "Seven year experience as Academic Officer (Home Science) at National Institute of Open Schooling since 08.08.2011.",
        "Worked as Senior Executive Officer at National Institute of Open Schooling from December 2009 to July 2011."
      ],
      [
        "Handicraft Artisan Program Revision of theIndian Embroiderycourse in Hindi medium for theHandicraft Artisans Project. Coordination of theHandicraft Artisans Programin Varanasi, accreditation and enrolment of learners, budget plan for the funding from MoT for the conduct of training. Handloom Weavers Program Accreditation of WSCs and IIHTs, development of SOPs, Payment norms, Brochures. Coordination and compilation of enrolment data for fee reimbursement from MoT. ISO Certification Development of SOPs for Vocational department for ISO certification. Course Development and Translation Translation of 3 vocational stream courses in Beauty and Wellness Sector namely,Beauty Therapy, Hand & Foot CareandHair Care and Styling. Development of MOOCs program for vocational course onBeauty Therapy. Miscellaneou s Developed24 training schedulesfor the conduct of PCPs under the Home Science and Hospitality sector. Prepared Qualification files for two courses for NSQF compliance. Conduct of Live audio and video programs as per schedule."
      ],
      [
        "Revision of theIndian Embroiderycourse in Hindi medium for theHandicraft Artisans Project.",
        "Coordination of theHandicraft Artisans Programin Varanasi, accreditation and enrolment of learners, budget plan for the funding from MoT for the conduct of training."
      ],
      [
        "Accreditation of WSCs and IIHTs, development of SOPs, Payment norms, Brochures.",
        "Coordination and compilation of enrolment data for fee reimbursement from MoT."
      ],
      [
        "Development of SOPs for Vocational department for ISO certification."
      ],
      [
        "Translation of 3 vocational stream courses in Beauty and Wellness Sector namely,Beauty Therapy, Hand & Foot CareandHair Care and Styling.",
        "Development of MOOCs program for vocational course onBeauty Therapy."
      ],
      [
        "Developed24 training schedulesfor the conduct of PCPs under the Home Science and Hospitality sector.",
        "Prepared Qualification files for two courses for NSQF compliance.",
        "Conduct of Live audio and video programs as per schedule."
      ],
      [
        "Recipient of University fellowship throughout B.Sc., M.Sc. and Ph.D.",
        "Received Appreciation Certificate for the work on Handloom Weavers program.",
        "Master Trainer Certificate from Quality Council of India in collaboration with SQA, Scottish Qualification Authority, Scotland."
      ],
      [
        "M.Sc. Thesis on Utilization of Banyan Leaves for Wool Dyeing.",
        "Utilization of Banyan (Ficus Bengalensis) leaves for Wool Dyeing, Tomer, Praveen and Jeet Singh, S, Textile Trends, 2004.",
        "Ph. D Thesis on Development of Technology for Dye Production from Medicinal Plants",
        "Presented paper on Flexible Learning for Inclusive Education: NIOS Perspective in the International seminar on Development through ODeL: Innovations, Entrepreneurship, Employment for Inclusive and Sustainable Livelihoods held from 9-11 March 2017.",
        "Joint Paper on Empowerment of Women through ODL - NIOS a Case Study presented in ICDE -International Conference, March 2017, Symbiosis centre for Distance learning.",
        "Written Lesson on Handloom: The Pride of India for the book Handloom Weaving, ISBN: 987-93-86656-11-7"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Assignments in Hand",
            "Expected date of completion"
          ],
          [
            "Development of course on Self Employed Tailor as per national occupational standards",
            "June 2019"
          ],
          [
            "Revision of Certificate course in Bakery and Confectionery",
            "July 2020"
          ],
          [
            "Revision of Two Year Diploma Course in Dress Designing",
            "December 2019"
          ],
          [
            "Translation of course on Indian Embroidery",
            "April 2019"
          ],
          [
            "Translation of Certificate course on Self Employed Tailor",
            "November 2019"
          ],
          [
            "Development of MOOCs on Hair care and Styling",
            "April 2019"
          ],
          [
            "Development of MOOCs on Hand and Foot Care",
            "December 2019"
          ],
          [
            "Work related to implementation of Handloom Weavers Program of NIOS and Ministry of Textiles",
            "On going"
          ],
          [
            "Work related to implementation of Handicraft Artisans Program of NIOS with Ministry of Textiles",
            "On going"
          ],
          [
            "Work related to NIOS- ITDC jointly run courses.",
            "As required"
          ],
          [
            "Live Audio and video programmes for Mukta Vidya Vani and Vagda Channel",
            "As per schedule"
          ]
        ]
      }
    ]
  },
  {
    "slug": "rajeev",
    "image": "/images/staff/rajeev.jpg",
    "name": "Dr. Rajeev Prasad",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/rajeev.aspx",
    "headings": [
      "Brief Profile",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. Rajeev Prasad",
      "Designation :Assistant Director (Academic) & Regional Director",
      "Department : Academic",
      "Working at : NIOS Regional Centre, Ranchi, Jharkhand"
    ],
    "paragraphs": [
      "Office Phone : 0651-2217030, Fax: 0651-2217060",
      "E-mail : rdranchi@nios.ac.in, rajeevao61nios@gmail.com Personal Webpage : http://rajeeveducationalsociety.com",
      "Qualification",
      "1. Studies on the reactivity of amino and methyl groups in 3-Amino-2-methyl-3,4-dihydro-4-oxoquinazolines towards condensation with aldehydes. J.Chemtracks,11(2),389-392,2009",
      "2. Synthesis and physiological activity of pyradazinoquinazolones from some 3-amino-2-alkyl/aryl-8-alkyl/alkoxy-quinazoloine-4(3H)-one, J. Chemtracks,11(2),527-534,2009",
      "3. Oxidation of some amino acids by potassium hexacyanoferrate(III) in presence of Rh(III) chloride as catalyst in Acidic medium, a kinetic Study,J.Chemtracks,11(1),359-368,2009",
      "4. Presented paper on Future Challenges in Green Chemistryat National seminar, Gaya College, Gaya, Bihar.",
      "5. One Research Paper Titled Role of Mobile and Multimedia Technology in Open and Distance Learning is published in July-December 2012 issue of COMOSA Journal, NIOS.",
      "6. Article Titled Chemistry in Everyday life is Published in Jan-June 2013 issue of Open Learning Magazine of NIOS.",
      "7. Various articles/abstracts were published related to Chemistry in repute Journals/Magazines.",
      "1. Allotment of 1.98 Acres of Land for Regional Centre, Ranchi, Jharkhand.",
      "2. Revision of Sr. Secondary Chemistry Course",
      "3. Development of AV Programmes SAWAYAM online course in Sr. Secondary (Chemistry) course as PI.",
      "4. Starting of new Vocational Course Diamond Grading and Assorter Course (639) for Gujarat.",
      "5.Completion of all work related to Diploma in Elementary Education (D.El.Ed) & PDPET Course in Jharkhand.",
      "6. Increase in Academic and Vocational admissions in Jharkhand",
      "Decxember 2019",
      "December 2020",
      "Completed.",
      "February 2019",
      "January 2019",
      "December 2020"
    ],
    "lists": [
      [
        "M.Sc.(Chemistry), B.Ed, Ph.D(Organic Chemistry), PGDDE-IGNOU"
      ],
      [
        "Research in ODL, Course Development for ODL Institutions, Development of Multimedia Programmes in Chemistry/ Organic Chemistry."
      ],
      [
        "10 Years of Teaching Experience in Sr.Secondary Chemistry at PVSS DAV School, Koderma, Jharkhand.",
        "1 Year Teaching Experience as Assistant Prof. Chemistry at DAV Engineering College, Daltonganj, Jharkhand.",
        "5+ Year working experience as Academic Officer (Chemistry) at NIOS, Heqrt. Noida",
        "3 Years as Regional Director, RC Gandhinagar, Gujarat"
      ],
      [
        "Successful management of NIOS Regional Centre, Gandhinagar, Gujarat.",
        "Successful Conduct of Diploma in Elementary Education (D.El.Ed) & PDPET Course in Gujarat.",
        "Successful organisation of AKANSHA National Event at Gandhinagar.",
        "Developed new Vocational Course Diamond Grading and Assorter Course (639).",
        "Initiated official procedure for acquiring 2 Acres of Land for Regional Centre, Gandhinagar.",
        "Collaboration with SSA Gandhinagar for increase in enrolment in OBE Courses.",
        "Academic Collaboration between Swarnim Gujarat Sports University and National Institute of Open Schooling to develop new Vocational courses in Sports.",
        "Successful management of SAWAYAM online course in Sr. Secondary (Chemistry) course as PI.",
        "Several initiatives were taken to increase admissions in Vocational Course.",
        "Collaboration with J.K. Laxami Cement to increase enrolment in Academic and Vocational Courses.",
        "Good coordination with State Officials/K.V Sangathan"
      ],
      [
        "Life time Fellow membership of Indian Chemical Society,Kolkata, India, 2019",
        "Member ofAmerican Chemical Society,Washington, DC, US,2019"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "1. Allotment of 1.98 Acres of Land for Regional Centre, Ranchi, Jharkhand. 2. Revision of Sr. Secondary Chemistry Course 3. Development of AV Programmes SAWAYAM online course in Sr. Secondary (Chemistry) course as PI. 4. Starting of new Vocational Course Diamond Grading and Assorter Course (639) for Gujarat. 5.Completion of all work related to Diploma in Elementary Education (D.El.Ed) & PDPET Course in Jharkhand. 6. Increase in Academic and Vocational admissions in Jharkhand",
            "Decxember 2019 December 2020 Completed. February 2019 January 2019 December 2020"
          ]
        ]
      }
    ]
  },
  {
    "slug": "neelima",
    "image": "/images/staff/neelima.jpg",
    "name": "Dr. Neelima Pant",
    "role": "Assistant Director (Academic)",
    "department": "Vocational Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/neelima.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "ARTICLES PUBLISHED",
      "Dr. NEELIMA PANT",
      "Designation : Assistant Director (Academic)",
      "Department : Vocational Educational Department"
    ],
    "paragraphs": [
      "Office Phone : 0120-4089836 E-mail : neelima@nios.ac.in Personal Webpage :",
      "2) Bhushan K. B., Goswami, A.K.,Pant, Neelimaand Singh, Y.V.2016. \"Variability in eggplant (Solanummelongena L.)) cultivars as revealed by SDS-PAGE of seed protein\".Hortflora Research Spectrum.Vol 5, Issue 2, June 2016. March 2013. ISSN: 2250-2823.pp 107-111. 3) Bhushan K. B., Pant,Neelima,Singh, Y.V. and Bora Lila 2016. \"Expression of heterosis and combining ability analysis in intervarietal crosses of eggplant (Solanummelongena L.)\".Hortflora Research Spectrum.Vol 5, Issue 2, June 2016. March 2013. ISSN: 2250-2823. Pp 143-140. 4) Kumar B. B., Singh, Y.V., Upadhyay, R.K.andJoshi, N.2013.\"Heterosis breeding & Protein Profiling through SDS PAGE in brinjal (Solanum melongenaL.)\".Research on Crops.An International Journal. Vol 14 (1). March 2013. ISSN: 0972-3226 5) Joshi, N.,Singh, Y.V. and Maurya, S.K. 2010. \"Studies on variability, heritability and genetic advance in brinjal\".Annals of Horticulture.Vol 3 (2) Dec 2010 pp:191-194 (2010). ISSN-0974-8774. 6) Joshi, N.,Singh, Y.V. and Kumar B.B. 2008.Heterosis for different quantitative traits in brinjal (Solanum melongenaL.).Pantnagar Journal of Research. Vol. 6(2): Dec 2008.pp 266-269.ISSN-0972-8813. 7) Joshi, N.,Singh, Y.V. and Maurya, S.K. 2008. Combining ability analysis for various quantitative traits in egg plant (Solanum melongenaL.).Annals of Horticulture1(1): pp. 32-36.(2008). ISSN-0974-8774. 8) Singh, Y.V., Kumar, S., Joshi, N. and Kumar B.B. 2007. Current status of brinjal Improvement using indigenous germplasm at Pantnagar. Acta Horticulture.752, pp 603-607. ISSN 0567-7572. 9) Joshi, N.and Raghav, M. 2007. Growth and yield of potato as affected by zinc sulphate and their method of application.Progressive Horticulture. Vol 39 (2): pp 189-193. ISSN: 0970-3020.",
      "Assignments in Hand",
      "Expected date of Completion",
      "A. New Course Development",
      "Six months Certificate Course in Bamboo Cultivation",
      "Six months Certificate Course in Floriculture",
      "B. Revision of Courses",
      "Six months Certificate Course in Vermicomposting (NSQF level 4)",
      "Six month Certificate Course Mushroom Production (NSQF Level 4)",
      "Two year Diploma Course in Basic Rural Technology",
      "C. Translation (English to Hindi)",
      "Six months Certificate Course in Dairy Operator",
      "D. MOOCs",
      "Agriculture and Animal Husbandry (VOS)",
      "Mushroom Production",
      "E. Miscellaneous",
      "Training Schedules for Agriculture courses",
      "Live Video programmes",
      "Radio programme",
      "Course Promotional activities",
      "May 2019",
      "September 2019",
      "June 2019",
      "May 2019",
      "December 2019",
      "August 2019",
      "May 2019",
      "December 2019",
      "January 2019",
      "As per schedule",
      "As per schedule",
      "Routine basis"
    ],
    "lists": [
      [
        "Ph.D. (Vegetable Science) with Major in Vegetable Science & Minor in Genetics & Plant Breeding from G.B. Pant University of Agriculture & Technology, Pantnagar, Distt. Udham Singh Nagar (Uttarakhand)"
      ],
      [
        "Agriculture and animal husbandry",
        "Horticulture",
        "Vegetable Science",
        "Skill development in Vocational Subjects"
      ],
      [
        "Working as Assistant Director (Academic) at National Institute of Open Schooling, A-24/25, Sector 62, Noida since 17.12.18",
        "Worked as Academic Officer (Agriculture) at National Institute of Open Schooling, A-24/25, Sector 62, Noida w.e.f. 05.07.2012 to 16.12.18.",
        "Worked as Post Doctoral Fellow (Horticulture) at Krishi Vigyan Kendra, Ranichauri, Tehri Garhwal w.e.f. 09.08.2010 to 08.02.2012.",
        "Worked as Senior Research Fellow in the project entitled \"Production of Quality Seeds and Planting materials of Vegetables and Spices\" w.e.f. 27.11.06 to 31.10.07."
      ],
      [
        "Developed Self Learning Material for following 3 courses under Vocational Stream - Agriculture and Animal Husbandry in Hindi and English Medium Beekeeping Poultry Farming Paddy Farming",
        "Developed SWAYAM-MOOCs course on \"Beekeeping\" in Hindi medium as per four quadrants and is Course Coordinator for the same.",
        "Delivered Live TV Programme at VAGDA Channel in the area of Agriculture and Animal Husbandry sector.",
        "Delivered Live PCP through Mukta Vidya Vani @ 4-6 PCP/ month.",
        "Prepared Training schedule for Agriculture and Animal Husbandry courses of NIOS.",
        "Prepared Brochure for promotion of Agriculture and Animal Husbandry courses of NIOS."
      ],
      [
        "Beekeeping",
        "Poultry Farming",
        "Paddy Farming"
      ],
      [
        "Recipient of Young scientist award 2007 at Uttarakhand 2 nd State Science Congress held at Nainital, 14-17 th November, 2007.",
        "Cleared National Eligibility Test (ICAR), 2006 in Horticulture (Vegetable).",
        "Recipient of university fellowship during Ph.D. tenure.",
        "Recipient of Graduate Assistantship during M. Sc. tenure."
      ],
      [
        "Pant, Neelima. 2018, राष्ट्रीय मुक्त विध्यालयी शिक्षा संस्थान द्वारा कृषि क्षेत्र मे कौशल विकास कार्यक्रम. कृषि उत्कर्ष -सुखी एवं समृद्ध किसान,4 th Edition, April 2018,pp 36-37",
        "Singh, Hansraj,Pant, Neelima, Kumar Arvind, Kumar Vipin and Tiwari, P.S. 2016. Basant vale ganne ki vigyanic kheti. Farm and Food. March 2016, pp 8-9",
        "Pant,Neelima. 2013.मुर्गी पालन: एक सफल व्यवसाय. लोक विज्ञान एवं पर्यावरण पत्रिका: विज्ञान आपके लिए; 2013, न. 3, pp 29-33",
        "Pant,Neelima. 2013.गृह वाटिका से खाध्य सुरक्षा, सरिता अगस्त (प्रथम), 2013, pp-100-103",
        "Pant, Neelima.2013. \"Glorious 25 years of NIOS, Open Learning: An awareness magazine for the NIOS learners. July- Dec 2013, pp 57-64",
        "Pant, Neelima. 2012. \"पोधे करे तैयार\". Farm & Food. Jan ,2012, pp 32-33.",
        "Pant, Neelima. 2011. \"फलों और सब्जियों की तुड़ाई, भंडारण तथा परीक्षण की वैज्ञानिक तकनीक\".Farm & Food.August,2011, pp 10-11.",
        "Singh, Y.V., Bisht Bhawana,Joshi, Neelimaand Bhushan, K.B. 2008.Grow cherry tomato for salad, processing and potential export purpose. Indian Farmers Digest. October, 2008, pp 37-39.",
        "Singh, Y.V. andJoshi, Neelima. 2006.Precision farming.Pratiyogita Darpan.",
        "3.October, 2006, pp.613 & 618.4.",
        "Singh, Y.V., Raghav, M. andJoshi, Neelima.2006. **उत्तरांचल में स्नो पी वैज्ञानिक खेती**.fdlku Hkkjrh. August, 2006, pp 16-18.",
        "Joshi, Neelimaand Singh, Y.V. 2005.Grow rabi vegetables in a better way.Indian Farmers Digest, October,2005, pp 18-23.",
        "Singh, Y.V. andJoshi, Neelima.2004. **मटर की उन्नतशील खेती आधुनिक किसान, August - September, 2004, pp 3 - 7.",
        "Singh, Y.V. andJoshi, Neelima.2004. **फूलगोभी की उन्नतशील खेती आधुनिक किसान, August - September, 2004, pp 8 - 13.",
        "Kumar, Tarun, Chauhan, Reshu,Joshi, Neelimaand Raghav Manoj 2004. खरपतवार सब्जियों का विनाशक किसान भारती, January,2004, pp 33 - 35.",
        "Joshi, Neelima, Chauhan, R. Kumar, T. and Raghav, M. 2003. **आलू की उन्नतशील किस्में**,किसान भारती,November, 2003. pp. 20-22.",
        "Chauhan, R.Joshi, Neelima, Kumar, T. and Raghav, M. 2003.आलू की उन्नतशील खेती किसान भारती,November, 2003, pp. 23-25."
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "Assignments in Hand",
            "Expected date of Completion"
          ],
          [
            "A. New Course Development Six months Certificate Course in Bamboo Cultivation Six months Certificate Course in Floriculture B. Revision of Courses Six months Certificate Course in Vermicomposting (NSQF level 4) Six month Certificate Course Mushroom Production (NSQF Level 4) Two year Diploma Course in Basic Rural Technology C. Translation (English to Hindi) Six months Certificate Course in Dairy Operator D. MOOCs Agriculture and Animal Husbandry (VOS) Mushroom Production E. Miscellaneous Training Schedules for Agriculture courses Live Video programmes Radio programme Course Promotional activities",
            "May 2019 September 2019 June 2019 May 2019 December 2019 August 2019 May 2019 December 2019 January 2019 As per schedule As per schedule Routine basis"
          ]
        ]
      }
    ]
  },
  {
    "slug": "ramnarayan",
    "image": "/images/staff/ramnarayan.jpg",
    "name": "Sh. Ram Narayan Meena",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/ramnarayan.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Publication, if any",
      "Ram Narayan Meena",
      "Designation : Assistant Director (Academic)",
      "Department : Academic Department, NIOS HQs"
    ],
    "paragraphs": [
      "Office Phone : 0120-4626912 E-mail : rnmeena@nios.ac.in Personal Webpage :www.rnmeena.com",
      "Awards and Honors",
      "Published Books",
      "Chapters Published in Books:",
      "Article in Magazines:",
      "7. Standardization of marking scheme in courses (10) under Bhartiya Jnana Prampra at both Secondary and Sr. Secondary Level.",
      "8. Development of Tutor Marked Assignment (TMA) in courses (10) under Bhartiya Jnana Prampra at both Secondary and Sr. Secondary Level.",
      "10. Development of SOP (Academic Department) for ISO certification",
      "October 2019",
      "October 2019",
      "October 2019",
      "October 2019",
      "May 2019",
      "April 2019",
      "October 2019",
      "July 2019",
      "March 2019",
      "April 2019",
      "November 2019",
      "July 2020",
      "July 2020",
      "July 2020",
      "July 2020",
      "December 2019",
      "December 2019",
      "December 2019",
      "December 2019",
      "July 2019",
      "July 2019",
      "July 2019",
      "July 2019",
      "April-May & Oct.-Nov.",
      "April-May",
      "Ongoing",
      "January 2019"
    ],
    "lists": [
      [
        "BA, MA, M. Phil. (JNU), PGDDE (IGNOU), Ph.D. (JNU)"
      ],
      [
        "Open and Distance Learning, Indian Knowledge Tradition, Philosophy, Political Philosophy and Thoughts, Linguistics, Folk Theatre and Cinema, Gender, Caste and Tribal Issues"
      ],
      [
        "Assistant Director (Academic) at the National Institute of Open Schooling, MHRD, Government of India, NOIDA since 28 th October 2016.",
        "Academic Officer (Sanskrit) at the National Institute of Open Schooling, MHRD, Government of India, NOIDA from March 2011 to October 2016.",
        "Official Language Officer at Corporation Bank (A Primer Public Sector Bank) from 28.06.2007 to 24.03.2011.",
        "Guest Faculty at National Academy of Customs, Excise and Narcotics (NACEN) Faridabad for 61st batch (2009-10) of the Probationers (IRS) for teaching the Course: Official Language."
      ],
      [
        "Development of Curriculum and Self Learning Material(SLM) in following courses of Bhartiya Jnana Prampara at both Secondary and Sr. Secondary level:"
      ],
      [
        "Veda Adhyayan (245/345)",
        "Sanskrit Vyakarana (246/346)",
        "Indian Philosophy (247/347)",
        "Sanskrit Sahitya (248/348)."
      ],
      [
        "Review and Updation of Question Bank in Sanskrit (209) and Indian Culture and Heritage (223) at Secondary Level.",
        "Developed Tutor Marked Assignments in four course of Indian Knowledge Tradition (IKT) and Sanskrit Language course at both Secondary and Senior Secondary Level.",
        "Standardization of Marking Scheme in four course of Indian Knowledge Tradition (IKT) and Sanskrit Language course at both Secondary and Senior Secondary Level.",
        "Development of Audio and Vedio Programmes in Sanskrit Subject at both Secondary and Senior Secondary Level.",
        "'Nodal Officer' of Academic Department for development of SOP for ISO Certification.",
        "Central Public Information Officer (CPIO)/APIO Assistant Public Information Officer (APIO) of D.El.Ed. Programme and Academic Department, NIOS HQs.",
        "Nodal officer for provide Informations/replies to administration department of Parliamentary questions/Grievances/correspondence with different Ministries/Organizations.",
        "Worked as Head of the Flying Squad Team (Reginal Cente- Patana, Bihar) for D.El.Ed. Public Examination of NIOS for September 2018.",
        "Coordination with faculty members and other staff of Academic Department, NIOS HQs."
      ],
      [
        "Member of Curriculum Committee of'Indian Cultural and Heritage' (2011), Sanskrit (2011), Value Education (2015), Veda Adhyayan (2017), Sanskrit Vyakaran (2017), Indian Philosophy (2017), Sanskrit Sahitya (2017)'courses offered at secondary level by National Institute of Open Schooling, MHRD, Govt. of India.",
        "Member of Curriculum Committee of 'Veda Adhyayan (2017), Sanskrit Vyakaran (2017), Indian Philosophy (2017), Sanskrit Sahitya (2017)''Indian Cultural and Heritage(2015)' at Sr. secondary level by National Institute of Open Schooling, MHRD, Govt. of India.",
        "Awarded'Junior Research Fellowship(JRF) and National Eligibility Test (NET) Certificate' inWomen Studiesby the University Grants Commission, Government of India on December 2012.",
        "Awarded'State Level Eligibility Test (SLET)'Certificate inSanskritby the Rajasthan Public Service Commission, State Government of Rajasthan on July 2005.",
        "Awarded the'National Eligibility Test (NET)'Certificate inSanskritby the University Grants Commission, Government of India on June 2005.",
        "Successfully Faced 'Committee of Parliament' on Official Language' on 19.09.2010 and 12.04.2008 regarding the use of Official Language in Corporation Bank, Zonal Office Delhi(As Official Language Officer)."
      ],
      [
        "(2018) 'Enactment (Abhinaya): The Basic Principles of Nāṭyaśāstra, Kindle edition, Amazon Asia-Pacific Holdings Private Limited, (ISBN/ASIN- B074P66M8W).",
        "(2018) 'Khyāla Theatre of Rajasthan , Kindle edition, Amazon Asia-Pacific Holdings Private Limited, (ISBN/ASIN- B077K1CGGT).",
        "Folk Theater of Rajasthan: A Special Emphasis on Folk Theatre of Eastern Rajasthan,Kindle edition, Amazon Asia-Pacific Holdings Private Limited, (ISBN/ASIN- B077P9DR7X).",
        "(2018)'Nauṭankī Folk Theatre of Rajasthan',Kindle edition, Amazon Asia-Pacific Holdings Private Limited, (ISBN/ASINB077JRLQ34).",
        "(2014)āzād Lafz (Revolt by the Lady Heart),Novel in Hindi Language, White Falcon Publishing, Chandigarh, (ISBN-10: 163415150X, ISBN-13: 978-1634151504)."
      ],
      [
        "(2012)\"Patra-lekhanam (Letter writing in Sanskrit Language)\" published in the Subject of \"Sanskrit\" course offered at secondary level by National Institute of Open Schooling, MHRD, Government of India,Noida. (http://www.nios.ac.in/media/documents/secsancour/CH.22.PDF)",
        "(2012) \"Indian Social Structure\" published in the Subject of \"Indian Culture and Heritage\" course offered at secondary level by National Institute of Open Schooling, MHRD, Government of India, Noida. (http://www.nios.ac.in/media/documents/SecICHCour/English/CH.19.pdf)"
      ],
      [
        "(2008) Mānavādikār Āndolana (Human Right Movement), Published in MANGLA-(Extra Issue) Corp Banks Quarterly Magazine , year 9,series-30,(January-March, 2008) Published from Corporation Bank , Official Language Division, Head Office,Manglā Devi Mandir Mārg, Pandeshwar, Mangloor-575001.",
        "(2009) Article entitled: Mānasika Gulāmi, Published in MANGLA, Corp Banks Quarterly Magazine , year _,series-_,(January-March, 2009) Published from Corporation Bank , Official Language Division, Head Office,Manglā Devi Mandir Mārg, Pandeshwar, Manglore (KARNATAKA)."
      ],
      [
        "Ayurveda Shastra",
        "Yoga Shastra",
        "Vedapath",
        "Nyaya Shastra",
        "Jyotish Shastra",
        "Prayogik Sanskrit Vyakaran"
      ],
      [
        "Value Education",
        "Bhoti Language"
      ],
      [
        "Veda Adhyayan",
        "Sanskrit Vyakaran",
        "Bhartiya Darshan",
        "Sanskrit Sahitya"
      ],
      [
        "Veda Adhyayan",
        "Sanskrit Vyakaran",
        "Bhartiya Darshan",
        "Sanskrit Sahitya"
      ],
      [
        "Veda Adhyayan",
        "Sanskrit Vyakaran",
        "Bhartiya Darshan",
        "Sanskrit Sahitya"
      ],
      [
        "Veda Adhyayan",
        "Sanskrit Vyakaran",
        "Bhartiya Darshan",
        "Sanskrit Sahitya"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "1.Development of following new courses underBhartiya Jnana Parampara (Indian Knowledge Tradition) at both secondary and sr. secondary level: Ayurveda Shastra Yoga Shastra Vedapath Nyaya Shastra Jyotish Shastra Prayogik Sanskrit Vyakaran 2. Development of following new course at secondary level: Value Education Bhoti Language 3. Development of Question Bank for On Demand Examination System (ODES) in following subjects at sr. secondary level: Veda Adhyayan Sanskrit Vyakaran Bhartiya Darshan Sanskrit Sahitya 4.Development of Question Bank for On Demand Examination System (ODES) in following subjects at secondary level: Veda Adhyayan Sanskrit Vyakaran Bhartiya Darshan Sanskrit Sahitya 5. Development of e-content in following new courses under Bhartiya Jnana Prampara at secondary level for MOOCs at Swayam Platform: Veda Adhyayan Sanskrit Vyakaran Bhartiya Darshan Sanskrit Sahitya 6. Development of e-content in following new courses under Bhartiya Jnana Prampara at Sr. secondary level for MOOCs at Swayam Platform: Veda Adhyayan Sanskrit Vyakaran Bhartiya Darshan Sanskrit Sahitya 7. Standardization of marking scheme in courses (10) under Bhartiya Jnana Prampra at both Secondary and Sr. Secondary Level. 8. Development of Tutor Marked Assignment (TMA) in courses (10) under Bhartiya Jnana Prampra at both Secondary and Sr. Secondary Level. 9. RTI related to D.El.Ed. Programme 10. Development of SOP (Academic Department) for ISO certification",
            "October 2019 October 2019 October 2019 October 2019 May 2019 April 2019 October 2019 July 2019 March 2019 April 2019 November 2019 July 2020 July 2020 July 2020 July 2020 December 2019 December 2019 December 2019 December 2019 July 2019 July 2019 July 2019 July 2019 April-May & Oct.-Nov. April-May Ongoing January 2019",
            "October 2019 October 2019 October 2019 October 2019 May 2019 April 2019 October 2019 July 2019 March 2019 April 2019 November 2019 July 2020 July 2020 July 2020 July 2020 December 2019 December 2019 December 2019 December 2019 July 2019 July 2019 July 2019 July 2019 April-May & Oct.-Nov. April-May Ongoing January 2019"
          ],
          [
            "October 2019 October 2019 October 2019 October 2019 May 2019 April 2019 October 2019 July 2019 March 2019 April 2019 November 2019 July 2020 July 2020 July 2020 July 2020 December 2019 December 2019 December 2019 December 2019 July 2019 July 2019 July 2019 July 2019 April-May & Oct.-Nov. April-May Ongoing January 2019"
          ]
        ]
      },
      {
        "headers": [],
        "rows": [
          [
            "October 2019 October 2019 October 2019 October 2019 May 2019 April 2019 October 2019 July 2019 March 2019 April 2019 November 2019 July 2020 July 2020 July 2020 July 2020 December 2019 December 2019 December 2019 December 2019 July 2019 July 2019 July 2019 July 2019 April-May & Oct.-Nov. April-May Ongoing January 2019"
          ]
        ]
      }
    ]
  },
  {
    "slug": "radhika",
    "image": "/images/staff/radhika.jpg",
    "name": "Ms. Radhika B.",
    "role": "Academic Officer (ICT)",
    "department": "Vocational Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/radhika.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Awards and Honors",
      "Publication, if any",
      "Contribution to NIOS in last one year",
      "Ms. Radhika B",
      "Designation : Academic Officer(ICT)",
      "Department : Vocational Education"
    ],
    "paragraphs": [
      "Office Phone : 0120 - 4089836 E-mail : radhikab@nios.ac.in Personal Webpage :",
      "March 2019",
      "Data Entry Operations (229) Revision",
      "May 2019",
      "Basic Computing (608) Revision",
      "June 2019",
      "Certificate in Computer Applications (711) and (712) Revision",
      "July 2019",
      "Translation of Vocational Stream IT courses",
      "March 2019",
      "Customer Relationship Management (CRM) Domestic Voice - MOOCs (Video recording and Editing)",
      "February 2019"
    ],
    "lists": [
      [
        "Master of Computer Applications from Avinashilingam Univeristy, Coimbatore, Tamil Nadu",
        "Bachelor of Education from Tamil Nadu Teacher Education University.",
        "Bachelor of Mathematics in Bharatiar University, Coimbatore, Tamil Nadu"
      ],
      [
        "Software Engineering",
        "Data Analytics"
      ],
      [
        "Six years and six months experience in the Open and Distance Learning system (NIOS)",
        "Worked as Senior Software Engineer in NIIT Technologies Ltd., and Wipro Technologies Ltd.,"
      ],
      [
        "-"
      ],
      [
        "Radhika. B, Abhishek Sharmait, Dhairay Ahujait, Arun Kr Dubey \"Security in Cloud computing environment\" on Journal of Multi Disciplinary Engineering Technologies (JMDET) , March 2017, ISSN: 0974-1771",
        "Written and presented the paper on \"Technology Induced Innovation in NIOS\" in the International Seminar held at IGNOU. Abstract was published in the seminar."
      ],
      [
        "Developed Vocational Stream courses in IT-ITeS area.",
        "Revised Computer Science (330) Senior Secondary course.",
        "Delivered live video programmes on VAGDA channel for the vocational Computer and IT area.",
        "Reviewed and developed question bank for Data Entry Operations (336).",
        "Translated two courses of Vocational stream IT-ITeS area.",
        "Developed Tutor Marked Assignment for Data Entry Operations (229), Data Entry Operations (336) and Computer Science (330) subjects.",
        "Developed videos for Computer Science (330) Senior Secondary subject and coordinating SWAYAM MOOCs for the same subject. Uploaded all the edited 20 videos and MCQs for this subject.",
        "Coordinator for Data Entry Operations (229) - MOOCs Secondary subject.",
        "Developed sample question papers, blue print and question paper designs for Vocational Stream IT - ITeS courses.",
        "Brochure prepared for Computer and Information Technology courses.",
        "Finalized marking scheme for three academic computer courses for the Oct / Nov and March / Apr examination.",
        "Revised curriculum for Basic Computing (608) Certificate in Computer Applications (711 & 712) Data Entry Operations (229)"
      ],
      [
        "Basic Computing (608)",
        "Certificate in Computer Applications (711 & 712)",
        "Data Entry Operations (229)"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Digital Services Management -Data Entry Operations (336) revision",
            "March 2019"
          ],
          [
            "Data Entry Operations (229) Revision",
            "May 2019"
          ],
          [
            "Basic Computing (608) Revision",
            "June 2019"
          ],
          [
            "Certificate in Computer Applications (711) and (712) Revision",
            "July 2019"
          ],
          [
            "Translation of Vocational Stream IT courses",
            "March 2019"
          ],
          [
            "Customer Relationship Management (CRM) Domestic Voice - MOOCs (Video recording and Editing)",
            "February 2019"
          ]
        ]
      }
    ]
  },
  {
    "slug": "alok",
    "image": "/images/staff/alok.jpg",
    "name": "Dr. Alok Kumar Gupta",
    "role": "Assistant Director & Regional Director",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/alok.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Dr. Alok Gupta",
      "Designation : ASSISTANT DIRECTOR & REGIONAL DIRECTOR",
      "Department : REGIONAL CENTRE - KOCHI"
    ],
    "paragraphs": [
      "Office Phone : 0484-2310033",
      "E-mail : alokgupta@nios.ac.in / rdkochi@nios.ac.in",
      "Personal Webpage :",
      "B.Sc., M. Sc. (Physics), D. Phil. (Physics) from University of Allahabad, Allahabad, PGDDE (IGNOU, New Delhi)",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors -",
      "Publication, if any",
      "In Journal:",
      "[1] \"Acoustical Properties of Rare-earth Monochalcogenides\"",
      "R. R. Yadav andA. K. Gupta and Devraj Singh",
      "J. Acoust. Soc. India, vol. 31 (2003) 300-303 ISSN 0973-3302",
      "[2] \"Electron-Phonon Interaction in Nano Crystalline Fe\"",
      "R. R. Yadav,A.K. Gupta and D. K. Pandey",
      "J. Acoust. Soc. India, vol. 32 (2004) 249-251 ISSN 0973-3302",
      "[3] \"Acoustic Attenuation of Scandium Antimonide\"",
      "Devraj Singh R. R. Yadav andA.K. Gupta",
      "J. Acoust. Soc. India, vol. 32 (2004) 252-254 ISSN 0973-3302",
      "[4] \"Ultrasonic Investigations in Particles-Reinforced Nanofluids\"",
      "R. R. Yadav, P. K. Yadawa,A. K. Gupta and D. K. Pandey",
      "J. Acoust. Soc. India, vol. 33 (2005) 219-222 ISSN 0973-3302",
      "[5] \"Acoustic Wave Propagation in Chalcogenides of Tm\"",
      "Devraj Singh,A. K. Gupta and R. R. Yadav",
      "J. Acoust. Soc. India, vol. 33 (2005) 309-315 ISSN 0973-3302",
      "[6] \"Ultrasonic Attenuation in Ni-Pd Alloys at High Temperature Phase\"",
      "R. R. Yadav,A. K. Gupta and D. Singh",
      "J. Phys. Studies, vol. 9, no. 3 (2005) 227-232 ISSN 1027-4642",
      "[7] \"Ultrasonic Properties in Au Nanoparticles Reinforced PVA Solution\"",
      "R. R. Yadav,A. K. Gupta, S. K. Kor and S. Ram",
      "Materials Research Innovations, vol. 10 no. 4 (2006) 398-401 ISSN 1432-8917",
      "[8] \"Ultrasonic Properties of Nanoparticles-Liquid Suspensions\"",
      "R. R. Yadav, G. Mishra, P. K. Yadawa, S. K. Kor,A. K. Gupta, Baldev Raj and T. Jayakumar",
      "Ultrasonics, vol. 48 (2008) 591-593 ISSN 0041-624X",
      "[9] \" Resonant Tunneling Properties of One-dimensional Photonic Crystals Containing Negative Refractive Index Materials\"",
      "K. B. Thapa, R. Kumar and A. K. Gupta",
      "Journal of Optoelectronic and Advanced Materials, Vol. 12 no. 8 August (2010) 1670-1675 ISSN",
      "1454-4164",
      "[10] \"Ultrasonic Wave Propagation in Semi-Metallic Single Crystals\"",
      "D. Singh, S. Tripathi, D. K. Pandey,A. K. Gupta, D. K. Singh and J. Kumar",
      "Modern Physics Letters B, Vol. 25, No. 31 (2011) 2377-2390 ISSN 0217-9849",
      "[11] \"Sensitivity of Nanostructured Iron Metal on Ultrasonic Properties\"",
      "A. K. Gupta, Archana Gupta, D. Singh and S. Tripathi",
      "Open Journal of Metal, Vol. 1 (2011) 34-40 ISSN Print: 2164-2761, ISSN Online: 2164-277X",
      "[12] \"Temperature Dependent Ultrasonic Study in Scandium Antimonide Semiconductor\"",
      "A. K. Gupta, S. Srivastava and K. B. Thapa",
      "E-Journal of Chemistry, Vol. 9 (3) (2012) 1400-1406 ISSN 2390-9810",
      "[13] \"Ultrasonic Properties of Hexagonal Closed Packed Metals\"",
      "A. K. Gupta, Archana Gupta, S. Tripathi, V. Bhalla and Devraj Singh",
      "Universal Journal of Materials Science Vol. 1(2) (2013) 63-68 ISSN 2331-6691",
      "[14] \"Temperature-Dependent Elastic and Ultrasonic Properties of Berkelium Monopnictides\" D. Singh, S. Kaushik, S. Tripathi, V. Bhalla andA. K. Gupta",
      "Arabian Journal for Science and Engineering, Vol. 39 (1) (2014) 485-494 ISSN 1319-8025",
      "[15] \"Ultrasonic Properties of Plutonium Monochalcogenides\" D. Singh, V. Bhalla, S. Tripathi, V. K. Singh andA. K. Gupta",
      "Universal Journal of Physics and Application 2(1) (2014) 1-6 ISSN 2331-6535",
      "[16] \"Study of Elastic and Acoustic Properties of TiN\"",
      "Nitu Yana, S. Srivastava,A. K. Gupta and Y Srivastava",
      "Open Journal of Modern Physics 1(1) (2014) 11-15 ISSN 2372-6288",
      "In Proceedings:",
      "[1] \"Ultrasonic velocity and Attenuation in Polymer Colloidal Solution with Gold Nanoparticles\"",
      "A. K. Gupta, R. R. Yadav, S. K. Kor, A. K. Tiwari and S. Ram",
      "Presented and published in the proceeding of the \"International Symposium on Advanced Materials and Processing (ISAMAP2K4)\" held at IIT Kharagpur, India, 06-08 December, 2004 vol. II (2004) 1379-1385",
      "[2] \"Ultrasonic Characterization of fcc Metals at the Nanoscale\"",
      "A. K. Gupta and R. R. Yadav",
      "Presented and published in the proceeding of the \"International Conference on Nanomaterials (NANO 2005)\" held at Mepko Schlenk Engg. College, Shivakashi, Virudhunagar (Dt), India, 13-15 July, 2005 vol. I (2005) 367-374",
      "Paper Presented in Conferences and Abstract Published",
      "[1] \"Size Dependent Acoustical Properties of fcc Metal\"",
      "R. R. Yadav andA. K. Gupta",
      "National Symposium on Ultrasonics (XIII-NSU) (2004) held at Department of Physics, Bundelkhand University, Jhansi, India, 21-23 December, 2004.",
      "[2] \"Ultrasonic Characterization in Thulium Monochalcogenides in the temperature Range 100-300K\"",
      "D. Singh, R. R. Yadav, andA. K. Gupta",
      "74 th Annual session of the National Academy of Sciences (2004) held at University of Jaipur & BISR, India, 02-04 December, 2004.",
      "[3] \"Ultrasonic Spectroscopy of Nanostructured Materials\"",
      "A. K. Gupta R. R. Yadav and P. Awasthi",
      "National Conference on Current Trends of Research in Science and Technology (2005) held at Guwahati University, Guwahati, India, 28-29 January, 2005.",
      "[4] \"Ultrasonic Properties of Structural Materials\"",
      "R. R. Yadav, P. Awasthi and A. K. Gupta",
      "National Conference on Current Trends of Research in Science and Technology (2005) held at Guwahati University, Guwahati, India, 28-29 January, 2005.",
      "[5] \"Ultrasonic Characterization of Nanoparticles Suspended in Polymer Solution\"",
      "P. K. Yadawa, D. K. Pandey, R. R. Yadav and A. K. Gupta",
      "National Conference on Advanced Characterization Techniques on Nanomaterials (ACTON-2005) held at IIT Roorkee, India, 24-26 August, 2005.",
      "[6] \"High Temperature Ultrasonic Study of Intermetallics\"",
      "A. K. Gupta and R. R. Yadav",
      "75 th Annual session of the National Academy of Sciences (2005) held at Pondicherry University, Pondicherry, India, 08-09 December, 2005.",
      "[7] \"Temperature Dependent Anisotropic Properties of 6H-SiC\"",
      "A. K. Guptaand R. R. Yadav",
      "17 th AGM of Materials Research Society of India (2006), held at Department of Physics, Lucknow University, Lucknow, India, 13-15 February, 2006.",
      "[8] \"Ultrasonic Velocity in Ag Nanoparticles reinforced PVA solution\"",
      "A. Panchal,A. K. Gupta, R. R. Yadav, T. Jayakumar and Baldev Raj",
      "National Symposium on Ultrasonics (XV-NSU) (2006) held at Department of Physics, University of Allahabad, Allahabad, India, 01-03 November, 2006.",
      "[9] \"Ultrasonic Properties of Nanoparticles-Liquid Suspensions\"",
      "R. R. Yadav, G. Mishra, P. K. Yadawa, S. K. Kor, A. K. Gupta, Baldev Raj and T. Jayakumar",
      "International Congress on Ultrasonics-2007 held at Vienna University, Vienna (Austria), 09-12 April, 2007. [10] \"Ultrasonic Behaviour of HCP Metals\"",
      "A. K. Gupta and R. R. Yadav",
      "National Symposium on Ultrasonics (XVII-NSU) (2008) held at Department of Physics, BHU, Varanasi, India, 04-06, December, 2008.",
      "[11] \"High Temperature Acoustical Study of Nanostructured bcc Iron Metal\"",
      "A. K. Gupta, R. R. Yadav and K. B. Thapa",
      "MMSETLSA-2009 Held at Department of Physics, University of Allahabad, Allahabad, India, 23-25 March, 2009.",
      "[12] \"Photonic Band Gaps in Multilayered Chiral Structure\"",
      "K. B. Thapa andA. K. Gupta",
      "MMSETLSA-2009 Held at Department of Physics, University of Allahabad, Allahabad, India, 23-25 March, 2009.",
      "[13] \"Acoustical Study of HCP Metals\"",
      "A. K. Gupta, Archana Gupta and D. Singh",
      "NSMCU-2012 Held at Department of Physics, Amity School of Engineering & Technology (ASET), Bijwasan, New Delhi, 03-04 April, 2012.",
      "[14] \"Temperature and Orientation Dependent Ultrasonic Properties of HoX (X: P & As)\"",
      "C. Tripathy, D. Singh andA. K. Gupta",
      "XIX National Symposium on Ultrasonics-2012 Held at CSIR-National Physical Laboratory, New Delhi, 30-31 October, 2012.",
      "Monitoring and Management of Regional Centre, Kochi in Academic and Administrative aspects",
      "Thought the Year",
      "D.EL.Ed. Project",
      "2019",
      "PDPET",
      "2019",
      "Academic and Vocational Admission, Examination and Evaluation",
      "Thought the Year"
    ],
    "lists": [
      [
        "B.Sc., M. Sc. (Physics), D. Phil. (Physics) from University of Allahabad, Allahabad, PGDDE (IGNOU, New Delhi)"
      ],
      [
        "Development of Self Learning Materials for Open and Distance Learning mode",
        "Multimedia Programme of Science & Technology and Physics",
        "Ultrasonic Characterization of Nanomaterials Suspended in Polymer",
        "Acoustical Study of Solid/Liquid Materials",
        "Theoretical and Experimental Physics",
        "Development & Application of Nanotechnology for Electro-Optical Devices etc.."
      ],
      [
        "Assistant Director & Regional Director, Regional Centre of NIOS at Allahabad (U.P.) and Kochi (Kerala).",
        "Academic Officer (Physics) & APIO, since January 07, 2011 to July 20, 2015 at National Institute of Open Schooling (NIOS), Ministry of HRD, Govt. of India, NOIDA.",
        "Lecturer at UIET, CSJM, University, Kanpur-208024 (U.P.) for M. Phil. and B. Tech. Classes from April 30, 2007 to Jan. 06, 2011.",
        "Lecturer at Mody University of Science and Technology, Lakshmangarh-332311, Sikar (Rajasthan) for B. Tech. classes from July 31, 2006 to April 25, 2007.",
        "Guest Lecturer as a Research Scholar in the Department of Physics, University of Allahabad, Allahabad - 211002 for B. Sc. classes during session 2002 to 2006.",
        "Supervised 15-M.Phil. Dissertations and many Projects in B.Sc. of students.",
        "Actively working in the field of Ultrasonics/Nanomaterials/Material Science research area from July 2002."
      ],
      [
        "Successfully managed Regional Centre Allahabad and Kochi in terms of Academic as well as Administrative.",
        "Successful conduct of Public Examinations, On Demand Examinations and D.El.Ed. Examinations.",
        "Appreciable enhancement of enrollment of learners in Academic, Vocational and Open Basics Education courses.",
        "Introduced Malayalam (343) subject at Senior Secondary Level."
      ],
      [
        "Life Memberof the\"Ultrasonic Society of India\", India.",
        "Life Memberof the\"Acoustical Society of India\", India.",
        "Life Memberof the\"Materials Research Society of India\", India.",
        "Life Memberof the\"Indian Association of Physics Teachers (IAPT)\", India.",
        "Ex-Member of Executive Councilof the\"Acoustical Society of India\", India.",
        "Ex-Member of Executive Councilof Region Council-1 (Delhi & Haryana), IAPT, New Delhi.",
        "Ex-Member of Executive Councilof the\"Ultrasonic Society of India\", India.",
        "Reviewerof Journal of Pure and applied Ultrasonics, India.",
        "Best Student Paper Award - Young Scientistby\"Acoustical Society of America\"(India Chapter) in Nov. 2004.",
        "Visiting Research Fellow, Centre for Theoretical Studies at IIT, Kharagpur, India.",
        "National Merit Scholarship by U. P. Govt. during 1997-2000.",
        "Ex-Vice President/Jt. Secretaryof Physics Society, Physics Department, University of Allahabad, Allahabad.",
        "Organizing Memberof 15 th National Symposium on Ultrasonics held at University of Allahabad, Allahabad during Nov. 01-03, 2006.",
        "Attended\"Winter School\"at Materials Science centre,IITKharagpur during Nov. 05-16, 2007.",
        "Participated\"Science Conclave - A Congregation of Noble Prize Winners\"at IIIT, Allahabad during Dec. 15-21, 2008.",
        "Organizing Memberand participated inXXIV Annual ConventionofIndian Association of",
        "Physics Teachers (IAPT)held at CSJM University, Kanpur during Oct. 10-12, 2009.",
        "\"Special Award\"honoured by Cabinet Minister (Coal), Govt. of India, Minority Education & Social Development Society, Kanpur.",
        "Organizing Memberand participated inInternational Women's Dayat India Habitat Centre (IHC) (2011) and Vigyan Bhawan (2012), New Delhi.",
        "\"Bharat Jyoti Award\"by India International Friendship Society (IIFS), New Delhi.",
        "MemberofNational Advisory Committeeof National Seminar on Materials Characterization by Ultrasonics by (NSMCU-2012) by Department of Physics, Amity School of Engineering & Technology (ASET), New Delhi during April 03-04, 2012.",
        "Attended and participated in Management Programme at India International Centre (IIC), New Delhi.",
        "Organizing Memberand participated in International Conference on Integration of Academic Courses with Vocational Education in Secondary Schools at Institute of Defense Studies and Analysis (IDSA), New Delhi.",
        "Session ChairedandInvited TalkatNational Seminar on Materials Characterization by Ultrasonics (NSMCU-2012) by Dept. of Physics, ASET, Bijwasan, New Delhi.",
        "Worked as aJury Memberin National Level Competition ofINSPIREProgramme, DST, New Delhi at Pragati Maidan, New Delhi.",
        "Invited Talkat Rajdhani College, University of Delhi inINSPIREProgramme, DST, New Delhi.",
        "Resource Personfor Academic Facilitators at Regional Centre, NIOS, Raipur.",
        "Memberof National Curriculum Committee Member of Physics and OBE-Mathematics at NIOS, Ministry of HRD, Govt. of India, NOIDA.",
        "Lesson Writer & EditorPhysics, Science and Technology & OBE-Mathematics at NIOS, Ministry of HRD, Govt. of India, NOIDA.",
        "Subject Expert and Presenterfor Physics, Science and Technology, CIET, NCERT and NIOS, Ministry of HRD, Govt. of India, NOIDA.",
        "Honoured asChief Guest/Special Guestin many Academic, Social and Sports activities.",
        "Chief Guestin Kaushambi Public School, Kaushambi (U.P.)",
        "Guest of Honorin Allahabad Public School, Allahabad (U.P.)",
        "Chief Guestin Sree Mahaprabhu Public School & College, Allahabad (U.P.)",
        "Chief Guestin Sree Narayan Ashram Balika Intermediate College, Shivkuti, Allahabad (U.P.)",
        "Chief Guestin M. P. Birla Shiksha Bhawan and Inter College, Jhunsi, Allahabad (U.P.)",
        "Guest of Honorin Vishnu Bhagwan Public School, Jhalwa, Allahabad (U.P.)",
        "Chief Guestin Study Hall School, Gomti Nagar, Lucknow (U.P.)",
        "Invited Talkat V.B.S. Purvanchal University, Jaunpur (U.P.).",
        "Chief Guestin Hindi Divas at Dhakshina Bharat Hindi Prachar Sabha, Kochi (Kerala).",
        "Chief Guestfor Inauguration of Atal Tinkering Lab, NITI Aayog, Saraswathi Vidyanikethan Public School, Elamakkara, Kochi (Kerala)",
        "Guest of Honor& Key Note Address in Jnanodayam Public School, Edakochi, Kochi (Kerala)"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Monitoring and Management of Regional Centre, Kochi in Academic and Administrative aspects",
            "Thought the Year"
          ],
          [
            "D.EL.Ed. Project",
            "2019"
          ],
          [
            "PDPET",
            "2019"
          ],
          [
            "Academic and Vocational Admission, Examination and Evaluation",
            "Thought the Year"
          ]
        ]
      }
    ]
  },
  {
    "slug": "azmat",
    "image": "/images/staff/azmat.jpg",
    "name": "Dr. Azmat Noori",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/azmat.aspx",
    "headings": [
      "Qualification",
      "Experience",
      "Awards and Honors",
      "Publication, if any",
      "Dr.Azmat Noori",
      "Designation : Assistant Director (Academic)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Brief Profile",
      "Room No.: 308",
      "Office Phone : 0120-4626946 E-mail : aohistory@nios.ac.in, azmatnoori@gmail.in",
      "Personal Webpage :",
      "Areas of Interest/Specialization",
      "Contribution to NIOS in last one year",
      "SECONDARY LEVEL-",
      "1. Social Science: Self Learning Material Development, Tutor Marked Assignment Standardization of Marking Scheme, Audio/Video and Web Radio",
      "2. ICH: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme Audio/Video and Web Radio",
      "3.Urdu: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme Audio/Video and Web Radio",
      "4. Persian: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme",
      "5.Arabic: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme",
      "SENIOR SECONDARY LEVEL-",
      "6.History: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme, Audio/Video and Web Radio",
      "7. Political Science: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme, Audio/Video and Web Radio",
      "8. Tourism: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme,",
      "Audio/Video and Web Radio",
      "9.Urdu: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme Audio/Video and Web Radio",
      "10. Persian: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme",
      "11.Arabic: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme",
      "January, 2019",
      "March, 2019",
      "March,2019",
      "March, 2019",
      "December,2019",
      "June,2019",
      "March,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "June,2019",
      "February,2019",
      "February,2019",
      "February,2019",
      "February,2019",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity",
      "Routine Activity"
    ],
    "lists": [
      [
        "Ph.D (History), 2010, Aligarh Muslim University, Aligarh",
        "M.A (History), 2005, Aligarh Muslim University, Aligarh",
        "B.A (Hons), History, 2003, Aligarh Muslim University, Aligarh",
        "P.G Diploma in Women Studies,2008, Aligarh Muslim University, Aligarh"
      ],
      [
        "Medieval Indian History",
        "Women studies",
        "Open and Distance Learning"
      ],
      [
        "Working as Assistant Director (Academic),National Institute of Open Schooling, MHRD, Govt. of India, NOIDA, since 17-12-2019",
        "Worked as Academic Officer (History), National Institute of Open Schooling, MHRD, Govt. of India, NOIDA from 30-3-2012 to 16-12-2018",
        "Worked as Assistant Professor in Maharaja Agrasen College, Delhi University from 06-09-2011 to 29-03-2012",
        "Worked as Assistant Professor in School of Open Learning (Rajdhani College) Delhi University from February 2012 to April 2012",
        "Worked as Archival Assistant in National Archives of India, Ministry of Culture , Govt. of India, New Delhi from 12-05-2010 to 05-09-2011"
      ],
      [
        "CRC of Tourism (337) course at Senior Secondary level has been submitted.",
        "Translation of Tourism Course at Senior Secondary in Hindi medium has been done and submitted.",
        "Translation of TMAs of all courses at secondary level in Urdu medium has been done.",
        "Translation of TMAs of all courses at sr. secondary level in Urdu medium has been done.",
        "Coordinator of ICH course at Secondary level on Swayam(MOOCs) under MHRD swayam.gov.in",
        "Coordinator of D.EL.ED course-508 on Swayam (MOOCs) under MHRD swayam.gov.in",
        "Approach paper, curriculum and lesson writing has been completed in Physical Education and Yog Course at sr. secondary level under NEPIA project.",
        "Review of Military Studies Course at Sr. Secondary level has been done.",
        "Result Officer Oct-Nov. 2018 Examination",
        "Member of Moderation Committee D.El.ED examination Sep.2018",
        "Member of Core Committee for Parliament Questions and replies to emails/letters to MHRD, Govt. of India.",
        "Member of committee for analysis of flying squad reports of NIOS examination",
        "Member of Academic Council meeting Nov. 2018",
        "Participated in two days National Seminar on RTE Act-Review, 22 nd and 23 rd October 2019 at NIOS, and submit the report of the session.",
        "Nominated to visit RC Bhopal to attend EFC meeting.",
        "Coordinated \"Quami Ekta week\" from 19 th to 25 th November 2018.",
        "Coordinator of 150 th Birth Anniversary Celebration of Gandhiji.",
        "Web-Radio Programmes at Secondary level has been delivered for NIOS learners in the following courses:",
        "34-Social Science 12-ICH 12-Urdu",
        "Web-Radio Programmes at Senior Secondary level has been delivered for NIOS learner in the following courses:",
        "12- Political science 15- Urdu 5- Mass Communication",
        "TMA has been developed at Secondary level in the following courses:",
        "Social Science ICH Urdu Persian Arabic",
        "TMA has been developed at Senior Secondary in the following courses:",
        "History Political Science Mass Communication Urdu",
        "Standardization of Marking has been done at Secondary in the following courses:",
        "Social Science ICH Urdu Persian Arabic",
        "Standardization of Marking has been done at Senior Secondary in the following courses:",
        "History Political Science Urdu Mass Communication",
        "Prepare monthly MVV ( Mukt Vidhya Vani Schedule)",
        "Performed examination duties during examination time."
      ],
      [
        "34-Social Science",
        "12-ICH",
        "12-Urdu"
      ],
      [
        "12- Political science",
        "15- Urdu",
        "5- Mass Communication"
      ],
      [
        "Social Science",
        "ICH",
        "Urdu",
        "Persian",
        "Arabic"
      ],
      [
        "History",
        "Political Science",
        "Mass Communication",
        "Urdu"
      ],
      [
        "Social Science",
        "ICH",
        "Urdu",
        "Persian",
        "Arabic"
      ],
      [
        "History",
        "Political Science",
        "Urdu",
        "Mass Communication"
      ],
      [
        "Merit certificate in High School",
        "Merit Certificate in B.A (Hons.)",
        "Coordinator and member ofCurriculum Committee, Tourism Course at Senior Secondary Level.",
        "Coordinator and member ofCurriculum Committee, Physical Education and Yog Course at Senior Secondary Level",
        "Coordinator and member ofCurriculum Committee, ICH Course at Senior Secondary Level.",
        "Member ofEditorial Board in Social Science, National Institute of Open Schooling (NIOS), Ministry of HRD, Govt. of India, India.",
        "lMember of a workshop title \"Strategy Framework for e-Content Development for Virtual Open Schooling (VOS) of NIOS\"",
        "Coordinator of Social Science and Indian Culture and Heritage courses at secondary on Swayam (MOOCs) under MHRD swayam.gov.in",
        "Result Officer",
        "Coordinator of Course-508 (D.El.ED) on Swayam (MOOCs) under MHRD swayam.gov.in",
        "Course Coordinate of the Course titled\"Learner Support Services\" for Diploma in Open Schooling(DOS) programme."
      ],
      [
        "Research Paper titled 'Strife & Aids: An Study On The Role Of Media On Women Affected By Strife In Northeast India', The Voice: A quarterly journal of GBKS an International Multidisciplinary referred research journal (UGC approved journal no. 49245) ISSN NO.2348-6708, impact factor:2.897, V-5, no.1, jan- march 2018,p.99-105",
        "Research Paper titled 'Role of Mass Media in HIV/AIDS Awareness in India' Horizons, A journal of Social Science, (UGC approved Journal) ISSN No.0975-5535 (Jan.-June, 2014)",
        "Research Paper titled 'Emerging Trends in Online Retail Advertising in India', The Voice: A quarterly journal of GBKS an International Multidisciplinary referred research journal (UGC approved journal no. 49245) ISSN NO.2348-6708, impact factor:2.897, Vol-3, no.3, july- sept 2016, p.93-100",
        "Book Review title \"The Next Generation of Distance Education: Unconstrained Learning\" Comosa Journal Vol, IV no.1 Jan-June 2014",
        "Research Paper titled \"Women and Violence in Third World Countries\", Annual Hall Magazine, Viquar, 2008, A.M.U",
        "Research Paper titled 'Community radio as a catalyst of development',The Voice: A quarterly journal of GBKS an International Multidisciplinary referred research journal (UGC approved journal no. 49245) ISSN NO.2348-6708, impact factor:2.897, V-5, no.1, jan- march 2018,p.187-193.",
        "Research Paper titled 'Feminism in Indian Cinema: Women Characters in Films of 1970's to 2000's'. The Horizon, A journal of Social Science No. 1/2017 (UGC approved Journal) ISSN No.0975-5535, Vol-VIII, January 2017, p-43-45."
      ],
      [
        "Development of New Courses-"
      ],
      [
        "Physical Education and Yog",
        "Military History",
        "Military Studies",
        "ICH"
      ],
      [
        "Course Coordinate of the Course titled \"Learner Support Services\" for Diploma in Open Schooling(DOS) programme",
        "Development of question bank in Tourism course at Sr. Secondary level",
        "MOOCs ICH",
        "MOOCs D.El.ED, Course -508",
        "Translation of TMAs of all subject at secondary level in Urdu medium",
        "Translation of TMAs of all subject at sr. secondary level in Urdu medium",
        "Development of Learners Guide at Sr. Secondary level in the following courses:",
        "History Tourism Political Science Urdu Arabic Persian Physical education and Yog Military History Military Studies ICH",
        "Bifurcation of curriculum at Sr. Secondary level in the following courses:"
      ],
      [
        "History",
        "Tourism",
        "Political Science",
        "Urdu",
        "Arabic",
        "Persian",
        "Physical education and Yog",
        "Military History",
        "Military Studies",
        "ICH"
      ],
      [
        "History Tourism Political Science Urdu Persian Arabic",
        "Prepare monthly Schedule for Mukt Vidya Vani"
      ],
      [
        "History",
        "Tourism",
        "Political Science",
        "Urdu",
        "Persian",
        "Arabic"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Development of New Courses- Physical Education and Yog Military History Military Studies ICH Course Coordinate of the Course titled \"Learner Support Services\" for Diploma in Open Schooling(DOS) programme Development of question bank in Tourism course at Sr. Secondary level MOOCs ICH MOOCs D.El.ED, Course -508 Translation of TMAs of all subject at secondary level in Urdu medium Translation of TMAs of all subject at sr. secondary level in Urdu medium Development of Learners Guide at Sr. Secondary level in the following courses: History Tourism Political Science Urdu Arabic Persian Physical education and Yog Military History Military Studies ICH Bifurcation of curriculum at Sr. Secondary level in the following courses: History Tourism Political Science Urdu Persian Arabic Prepare monthly Schedule for Mukt Vidya Vani SECONDARY LEVEL- 1. Social Science: Self Learning Material Development, Tutor Marked Assignment Standardization of Marking Scheme, Audio/Video and Web Radio 2. ICH: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme Audio/Video and Web Radio 3.Urdu: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme Audio/Video and Web Radio 4. Persian: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme 5.Arabic: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme SENIOR SECONDARY LEVEL- 6.History: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme, Audio/Video and Web Radio 7. Political Science: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme, Audio/Video and Web Radio 8. Tourism: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme, Audio/Video and Web Radio 9.Urdu: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme Audio/Video and Web Radio 10. Persian: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme 11.Arabic: Self Learning Material Development, Tutor Marked Assignment, Standardization of Marking Scheme",
            "January, 2019 March, 2019 March,2019 March, 2019 December,2019 June,2019 March,2019 June,2019 June,2019 June,2019 June,2019 June,2019 June,2019 June,2019 June,2019 June,2019 June,2019 February,2019 February,2019 February,2019 February,2019 Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity Routine Activity"
          ]
        ]
      }
    ]
  },
  {
    "slug": "satish",
    "name": "Sh. V. Satish",
    "role": "Academic Officer (Paramedical)",
    "department": "Vocational Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/satish.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "V. Sathish",
      "Designation : Academic Officer (Paramedical)",
      "Department : Vocational Education"
    ],
    "paragraphs": [
      "Office Phone : 0120-4626959 E-mail : satishv@nios.ac.in Personal Webpage :",
      "Development of Two years Diploma in Ayurvedic Drug Dispensing",
      "Rolling of ASHA certification project in identified states",
      "Aligning of Diploma in Medical Laboratory Technology with NSQF & NOS",
      "Aligning of Diploma in Medical Imaging Technology with NSQF & NOS",
      "Renewal of MoU with Indian Medical Association",
      "Preparation of quarterly News Bulletin",
      "Conduction of 5-6 Live PCP through Mukta Vidhya Vani",
      "Screening of Application for grant of accreditation of Paramedical courses with IMA",
      "December 2015",
      "Oct 2015",
      "December 2015",
      "December 2015",
      "July 2015",
      "Ongoing",
      "Ongoing",
      "Ongoing"
    ],
    "lists": [
      [
        "B.Sc., M. Sc. (Nursing), Diploma in Nursing"
      ],
      [
        "Psychiatric Nursing, Rehabilitation of Children with Special needs, Preventive Psychiatry"
      ],
      [
        "Working as Academic Officer in NIOS since October 2011",
        "Lecturer, college of Nursing, CMC, Vellore 2009 - 2011",
        "Tutor, College of Nursing, CMC, Vellore 2003-2007"
      ],
      [
        "Development of New Courses Developed four modules of Diploma in Medical Laboratory Technology in English  Haematology & Blood Bank Technology  Histology & Cytology  Microbiology  Biochemistry",
        "Revision of Courses o Revised six modules of Diploma in Radiography course",
        "Translation of courses o Translated two modules of Certificate in Ayurvedic Therapy course from English to Hindi",
        "Project for certification of ASHA workers as approved by the Ministry of health and Family Welfare, Government of India o Preparation of project proposal on ASHA certification project which was approved by the Ministry of Health and Family Welfare, GOI",
        "Implementation of roll-out of the project at NIOS Hq and Regional Centres",
        "Implementation of the Memorandum of Understanding (MoU) with Indian Medical Association",
        "Launched two courses namely Diploma in Medical Laboratory Technology and Diploma in Medical Imaging Technology",
        "Identified medical institutions for accreditation as AVIs",
        "Member of Screening Board for the grant of accreditation for paramedical courses",
        "Live PCPs through Mukta Vidhya Vani of NIOS for the Health and Paramedical courses of NIOS",
        "Conduction of five live PCPs every month on the courses of Health and Paramedical",
        "Member of Flying Squad for the smooth conduction of annual Examinations of NIOS"
      ],
      [
        "Scientific committee member of International Journal of Nursing Education",
        "Scientific committee member of International Journal of Nursing Care"
      ],
      [
        "-"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Development of two years Diploma in Operating Room Technology Development of Two years Diploma in Ayurvedic Drug Dispensing Rolling of ASHA certification project in identified states Aligning of Diploma in Medical Laboratory Technology with NSQF & NOS Aligning of Diploma in Medical Imaging Technology with NSQF & NOS Renewal of MoU with Indian Medical Association Preparation of quarterly News Bulletin Conduction of 5-6 Live PCP through Mukta Vidhya Vani Screening of Application for grant of accreditation of Paramedical courses with IMA",
            "March 2016 December 2015 Oct 2015 December 2015 December 2015 July 2015 Ongoing Ongoing Ongoing"
          ]
        ]
      }
    ]
  },
  {
    "slug": "tarun",
    "image": "/images/staff/tarun.jpg",
    "name": "Ms. Tarun",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/tarun.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "TARUN",
      "Designation : Asstt. Director(Academic)",
      "Department : NIOS Regional Centre, Chandigarh",
      "Office Phone : 0172-2744915"
    ],
    "paragraphs": [
      "E-mail : tarun@nios.ac.in Personal Webpage :",
      "M.Sc (Geography), M.Phil, UGC(NET),PGDDE, Certificate in Designing & Facilitating e-Learning (level 5) Open Polytechnic, New Zealand ,Ph.D(Continuing)",
      "Social Science, Indian Culture and Heritage, Designing & Facilitating e-content, Gender and Open and Distance Learning",
      "A) Project and Dissertation:",
      "B) Research Paper Publications:",
      "J. of Water and Land-Use Management, Vol. 8, No.1-2(2008), pages 197-215.",
      "Vol. XV, No.1 (June, 2009), pages 89-94.",
      "Book title: Environment Protection & Sustainable Development of India",
      "COMOSA Journal of Open Schooling, Volume: III, Number:2, July-December-2012 ISSN 0976-0407 http://www.nios.ac.in/media/documents/comosajournal/July-Dec%202012.pdf",
      "International Journal of Scientific & Engineering Research, Volume 3, Issue 11, November-2012 ISSN 2229-5518 http://www.ijser.org/onlineResearchPaperViewer.aspx?A-Case-Study-of-Learners-Support-Services-in-the-National-Institute-of-Open-Schooling.pdf",
      "International Journal of Advancements in Research & Technology, Volume 2, Issue1, January-2013 ISSN 2278-7763 http://www.ijoart.org/docs/Status-of-Industrial-Settlement-of-Gurgaon-and-Faridabad-NCR-Haryana.pdf",
      "A book review on 'Progress in Environment Management: An Indian experiences' The Horizon - A Journal of Social Sciences, No.-II/2016, Volume-VIII, July 2016, pp. 156-159,ISSN-0975-5535",
      "C) Paper Presented in Conferences and Seminars :",
      "Monitoring and Management of Regional Centre, Chandigarh in Academic and Administrative aspects",
      "Coordinating and Monitoring of Social Sciences at Secondary Level ( MOOCs on SWAYAM portal)",
      "Thought the Year",
      "Thought the Year"
    ],
    "lists": [
      [
        "M.Sc (Geography), M.Phil, UGC(NET),PGDDE, Certificate in Designing & Facilitating e-Learning (level 5) Open Polytechnic, New Zealand ,Ph.D(Continuing)"
      ],
      [
        "Social Science, Indian Culture and Heritage, Designing & Facilitating e-content, Gender and Open and Distance Learning"
      ],
      [
        "Assistant Director at NIOS Regional Centre, Chandigarh from Nov 2016 to till now.",
        "Academic Officer (Geography) in National Institute of Open Schooling (NIOS), under Ministry of HRD, Govt. of India, Noida-201309 (U.P.), India from Jan 2011 to Oct 2016 .",
        "Academic Consultant (Full Time, against the post of Assistant Regional Director) in IGNOU, Regional Center, Karnal, Haryana, India from May,2010 to Dec, 2010.",
        "Lecturer (on Temporary Basis) of Geography in KVA DAV College for Women, Karnal, Haryana, India from July, 2009 to March, 2010.",
        "Lecturer (as a Guest Faculty) of Disaster Management in Govt. College for Women, Karnal, Haryana, India from Nov, 2008 to March, 2009."
      ],
      [
        "Delivered a lecture on Indian Culture showing the different food habits, dress, festivals and various dance styles in the different states of India at Industrial high school in Kanagawa Prefecture, Japan on 11 october,2018",
        "Monitored Academic and Vocational courses under NIOS RC, Chandigarh",
        "Monitored of ASHA Project under NIOS RC, Chandigarh",
        "Coordinated and Monitored D.El.Ed Project under NIOS RC, Chandigarh",
        "Coordinated and Monitored of Social Sciences at Secondary Level ( MOOCs on SWAYAM portal)"
      ],
      [
        "Visited Japan as an NIOS Teacher in International Exchange Programme between Japan and India during 7th -14th October, 2018",
        "Awarded second prize in Haryana State Level Science Exhibition in 30-31 Jan, 2004.",
        "Awarded second prize in Haryana State Level Science Exhibition in 18-19 Feb, 2005.",
        "Student Editor of Hindi Section in college magazine in Govt.P.G. College, Gurgaon in 2005.",
        "Awarded 1st prize in Rostrum (Public Speaking competition) organized by DSW, Kurukshetra University, Kurukshetra in 2006.",
        "Member of Editorial Board in Green Earth International Journal.",
        "Member of Curriculum Committee, Gender Studies Course at Senior Secondary Level.",
        "Member of Curriculum Committee, Geography, Senior Secondary Level, NIOS.",
        "Member of Editorial Board in Social Science Book of National Institute of Open Schooling (NIOS), Ministry of HRD, Govt. of India, India.",
        "Member of Core- Committee for Gender Policy project in collaboration with Common Wealth of Learning (COL).",
        "Awarded a certificate of the course on 'Skills for Work' conducted by Quality Council of India, Government of India.",
        "Awarded a certificate of the one week training on Research Methodology in Social Sciences at MDU, Rohtak, Haryana organized by ICSSR, Northern-Western Region Center, Chandigarh.",
        "\"Women Empowerment Award\" on Women's day at Geeta Dham ,Kurukshetra on 8th March,2016 by \"Prerana Samiti,Haryana"
      ],
      [
        "Project on \"A Study of Effectiveness of Tutor Marked Assignments for NIOS Learners\"",
        "M. Phil. Dissertation on Topic\"Development of Urban Agglomeration of Gurgaon city and Changes in Land Use Patterns\"",
        "Supervised by: Dr.S.P. Kaushik, Chairnan, Department of Geography, Kurukshetra University Kurukshetra"
      ],
      [
        "Changing Land-Use Characteristics in Gurgaon Urban Agglomeration"
      ],
      [
        "Regional Dimensions of Urbanization in Punjab"
      ],
      [
        "Impacts of Industrial Development in NCR Haryana'"
      ],
      [
        "A Comparative Analysis of the Learner Support Services of IGNOU and NIOS"
      ],
      [
        "A Case Study of Learners Support Services in the National Institute of Open Schooling"
      ],
      [
        "Status of Industrial Settlement of Gurgaon and Faridabad (NCR, Haryana)"
      ],
      [
        "'Changing Land-Use Characteristics in Gurgaon Urban Agglomeration Using GIS' in 10 th APG National Conference held at Govt. College of Education, Patiala on 31 st Oct-1 st Nov, 2009.",
        "'Strategy for Disaster Management with Special Reference to Northern-Western Region of India' in National Seminar, Sponsored by ICSSR, Northern- Western Region, Chandigarh Held at Govt. College for Women, Karnal on 20 Feb 2010.",
        "'Global Warming: Myths and Realities' in National Seminar, Sponsored by Higher Education Commissioner, Haryana, Held at Govt. College for Women, Karnal on 26-27 Feb, 2010.",
        "'Evaluation through Life skill in Social Science' in National Seminar - \"Life Skills Integration in Open Schooling: Towards Holistic Education\" on December 26-27, 2012 at Gulmohar Hall, India Habitat Centre, New Delhi.",
        "'Analysis of the Industrial Development in Gurgaon and Faridabad Districts of Haryana' in 1 st International Conference of Association of Punjab Geographers on Disasters, Natural Resource Management and Socio-economic Development organized by Department of Geography, Kurukshetra University, Kurukshetra, Haryana, on 4-5 Oct, 2013"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Monitoring and Management of Regional Centre, Chandigarh in Academic and Administrative aspects Coordinating and Monitoring of Social Sciences at Secondary Level ( MOOCs on SWAYAM portal)",
            "Thought the Year Thought the Year"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sukanta",
    "image": "/images/staff/sukanta.jpg",
    "name": "Sh. Sukanta Kumar Mahapatra",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/sukanta.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "SUKANTA KUMAR MAHAPATRA",
      "Designation : Assistant Director (Academic)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Room No.: 308",
      "Office Phone : 0120-4626947 E-mail : sukantamahapatra@nios.ac.in Personal Webpage :",
      "M.A. (Sociology), M.A.(Edn.),B.Ed., M. Phil., Ph.D., UGC(NET) Certificate in Designing and Facilitating E-Learning from Open Polytechnic of New Zealand",
      "Teacher Education, Inclusive Education and Development, Deaf Enabled Education, Open Schooling and Academic facilitation, Sociology of Education, Media and Technology, E-learning, Gender and Society, Capacity Building",
      "Books",
      "Papers",
      "March 2019",
      "December 2019",
      "February 2019",
      "June 2019",
      "September 2019",
      "February-September 2019",
      "Daily preview of Gyanamrit Channel",
      "August 2019",
      "Ongoing activities",
      "As per Schedule",
      "April-May 2019",
      "And Oct-Nov 2019",
      "As per Schedule"
    ],
    "lists": [
      [
        "M.A. (Sociology), M.A.(Edn.),B.Ed., M. Phil., Ph.D., UGC(NET) Certificate in Designing and Facilitating E-Learning from Open Polytechnic of New Zealand"
      ],
      [
        "Teacher Education, Inclusive Education and Development, Deaf Enabled Education, Open Schooling and Academic facilitation, Sociology of Education, Media and Technology, E-learning, Gender and Society, Capacity Building"
      ],
      [
        "Worked as Academic Officer( Sociology) in National Institute of Open Schooling(NIOS) since 15th September 2011",
        "Working as Assistant Director(Academic) in National Institute of Open Schooling(NIOS) since 17 th December 2018"
      ],
      [
        "Coordinator of MOOCs in Sociology in Swayam Platform",
        "Recorded 22 videos and 15 audio programmes in Sociology",
        "Coordinator of the course on Gender Studies at Senior Secondary level",
        "(1 st review of 20 lessons completed, 2 nd review of 15 lessons done)",
        "Contributed one chapter on \"Gender Perspective in Education\" for Course on Gender Studies at Senior Secondary Level",
        "Coordinated for development of Sign Language Video at Secondary level",
        "Till January 2019, about 180 videos recorded, out of which120 videos edited and uploaded in 7 subjects (English, Hindi, Home Science, Social Sciences, Data Entry Operation, Painting and Indian Culture Heritage) and more videos to be added.)",
        "Coordinated for development of Indian Sign Language Dictionary (38 Videos of 1500 words developed and uploaded)",
        "Coordinator of Swayamprabha Gyanamrit 30 Channel",
        "Coordinated Workshop on Indian Sign Language and Billingual Education on 26 th September 2018 in collaboration with ISLRTC, MSJE, Govt. of India.",
        "Submitted the write up on Education of Divyang Learners for news item.",
        "Development of advocacy materials (Brochure) for Education of Divynags",
        "Facilitated in preparing the application for UNESCO Awards in the field of education of Deaf Learners.",
        "Development of Audio and Video Programme in Sociology at Senior Secondary Level",
        "Prepared the coffee table book on NIOS (Publication in process)",
        "Contributed in answering Parliamentary questions.",
        "Worked as Head of the Flying Squad for the Public Examination of NIOS for April-May 2018 and October-November 2018"
      ],
      [
        "Till January 2019, about 180 videos recorded, out of which120 videos edited and uploaded in 7 subjects",
        "(English, Hindi, Home Science, Social Sciences, Data Entry Operation, Painting and Indian Culture Heritage) and more videos to be added.)"
      ],
      [
        "Bharat Jyoti Award in 2013 by International Friendship Society, New Delhi",
        "MHRD-Junior Research Fellowship from the year 2008-10 funded by Ministry of HRD, Govt. of India New Delhi",
        "Attended National Round Interview in 2007 for Ford Foundation International Fellowship Programme",
        "O.P. Lamba Scholarship Award in 2005-07 funded by a Canada based Organisation for securing First Rank in Utkal University(PG Entrance Test) at the post graduation stage",
        "Radhanath Rath Scholarship Award in the year 2006 funded by Samaj -an Odia Delhi as a Merit Scholarship during Post-Graduation Stage",
        "2000-03.National Merit Scholarship, Funded by Department of Higher Education, Government of Orissa"
      ],
      [
        "(2014) ICT in Education: Perspectives on Open Distance Learning. Shipra Publication. New Delhi ISBN: 978-81-7541-725-0 (With Co-authors- S.S. Jena, and K. Agarwal)",
        "(2014)Open and Distance Learning: Equity and Access. Shipra Publication. New Delhi ISBN: 978-81-7541-723-6 (With Co-authors- S.S. Jena, and K. Agarwal)",
        "(2014)Quality in School Education: Issues and Concerns. Shipra Publication. New Delhi ISBN: 978-81-7541-727-4(With Co-authors- S.S. Jena, and K. Agarwal)"
      ],
      [
        "(2018) Gender, Skill Development and Employability: The Context of Open and Distance Learning Perspective in India. Desh Vikas. ISSN: 2394 -1782. Vol 4(4).pp 85-92",
        "(2017) Accessibility and Quality Education of Persons with Disabilities in India: An Open Schooling Perspective. International Journal of Development Studies, ISSN 0975 - 5799.Vol. IX. Issue-II, July-December 2017.pp-56-61",
        "(2013) Ethnic Identity, Power-dynamics and Inequity in Schooling: A SocioCultural Exploration of Schooling in a Tribal Village in India. International Journal of Development Studies and Research. Vol.2 No 2(April-June 2013).ISSN-2277-8654",
        "(2013) Exploring the Education of Differently Challenged Learners through Open Schooling System in India. Asian Journal of Distance Education. The Asian Society of Open and Distance Education. ISSN 1347-9008 Asian J D E 2013 vol 11, no 1, pp 93 - 99",
        "(2012) Reforming Teacher Management System in India: Voices from Within and Outside. Voices of Teachers and Teacher Educators.Volume I Issue 2 May 2012. ISSN 2455-1376 Ministry of Human Resource Development, Government of India, New Delhi",
        "(Co-author) L.D. Behera(2012). Community Participation as Enabling Dimension for Universalisation of Elementary Education: A Case Study Of Tribal Girls Of Odisha. Himalayan Journal of Social Sciences. Volume-2. Issue-1. April 2012.ISSN-2231-6639",
        "(2011) Exploring involvement of Civil Society Organization in Open Schooling in India: A Partnership Perspective for Achieving Gender Equality in School Education. COMOSA journal of Open Schooling.Vol-II, Issue-II,June-December-2011.ISSN- ISSN 0976-0407",
        "(2010). Education of Scheduled Tribes in India: A Cultural and Pedagogical Inquiry. Mangalmay Journal of Education and Pedagogy. Vol-1.Issue1. ISSN 2229 - 3914",
        "(2011)Parental Involvement and Elementary Education System In India: The Social Capital Perspective. Prangnya Journal of Social Sciences.Vol1.Issue2-3.ISSN-2229-48",
        "(2013) \"Unlocking the Potential of Open Learning: A Shared Story ofv Education with Livelihood as a Force of Change for Mainstreaming Marginalized Women\" published in the abstract of 7th Pan Commonwealth Forum on Open Learning organized by Commonwealth of Learning(COL), Canada and National University of Nizeria at International Conference Centre, Abuja, Nizeria from 2nd-6th December 2013",
        "(2012) \"Ritual Effect, Migration and Impoverishment of Tribes: A Socio-Cultural Mapping of Livelihood Options in an Ethnic Differentiatedv Setting in Odisha\" published in the abstract of 8th International Conference of our Research Network on Regional and Local Development of Work and Labour (RLDWL) (2011) Ethnic Identity, Power-dynamics and Inequity in Schooling: Av Socio-Cultural Exploration of Schooling in a Tribal Village in India published in the abstract of -XXXVII All India Sociological Conference organized by Indian Sociological Society held from11th to 13th December'2011"
      ],
      [
        "Click for detail list (76 KB)"
      ],
      [
        "Development of CRCs/Self-Learning material in Gender Studies at Sr. Sec. level",
        "Development of Video programme in Sociology(20)",
        "Bifurcation of curriculum in Sociology and Introduction to Law at Sr. Sec. level",
        "Development of learner guide in Sociology and Introduction to Law at Sr. Sec. level",
        "Development of Videos in 7 subjects at Secondary level (Both editing and uploading)",
        "Hindi(201) English(202) Social Science(213) Home Science(216) Data Entry Operation (229) Painting(225) Indian Culture and Heritage(223)",
        "Development of MOOCs(SWAYAM) platform in 6 subjects at Secondary with input of Sign Language Videos and MCQs in Sign Language",
        "Hindi(201) English(202) Social Science(213) Home Science(216) Data Entry Operation (229) Painting(225)",
        "Review and coordination of Gyanamrit Channel:30",
        "Modification in the guidelines for facilitating learners with disabilities during examinations",
        "Advocacy, Planning and collaborating with organisations for facilitating education of Divyanags",
        "Mukta Vidyavani programme in Sociology and introduction to Law",
        "Standardisation of marking scheme in Sociology and introduction to Law",
        "Development of TMA in Sociology and introduction to Law"
      ],
      [
        "Hindi(201)",
        "English(202)",
        "Social Science(213)",
        "Home Science(216)",
        "Data Entry Operation (229)",
        "Painting(225)",
        "Indian Culture and Heritage(223)"
      ],
      [
        "Hindi(201)",
        "English(202)",
        "Social Science(213)",
        "Home Science(216)",
        "Data Entry Operation (229)",
        "Painting(225)"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Development of CRCs/Self-Learning material in Gender Studies at Sr. Sec. level Development of Video programme in Sociology(20) Bifurcation of curriculum in Sociology and Introduction to Law at Sr. Sec. level Development of learner guide in Sociology and Introduction to Law at Sr. Sec. level Development of Videos in 7 subjects at Secondary level (Both editing and uploading) Hindi(201) English(202) Social Science(213) Home Science(216) Data Entry Operation (229) Painting(225) Indian Culture and Heritage(223) Development of MOOCs(SWAYAM) platform in 6 subjects at Secondary with input of Sign Language Videos and MCQs in Sign Language Hindi(201) English(202) Social Science(213) Home Science(216) Data Entry Operation (229) Painting(225) Review and coordination of Gyanamrit Channel:30 Modification in the guidelines for facilitating learners with disabilities during examinations Advocacy, Planning and collaborating with organisations for facilitating education of Divyanags Mukta Vidyavani programme in Sociology and introduction to Law Standardisation of marking scheme in Sociology and introduction to Law Development of TMA in Sociology and introduction to Law",
            "March 2019 December 2019 February 2019 June 2019 September 2019 February-September 2019 Daily preview of Gyanamrit Channel August 2019 Ongoing activities As per Schedule April-May 2019 And Oct-Nov 2019 As per Schedule"
          ]
        ]
      }
    ]
  },
  {
    "slug": "rajendra",
    "image": "/images/staff/rajendra.jpg",
    "name": "Dr. Rajendra Kumar Nayak",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/rajendra.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. Rajendra Kumar Nayak",
      "Designation :Assistant Director (Academic)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Room No : 712 Office Phone : 0120-4089868 Residence Phone : - E-mail : aomaths@nios.ac.in Personal Webpage :",
      "M.Sc (Mathematics), M.Ed, Ph.D (Education), PGDDE (IGNOU)",
      "Development of TMA in Mathematics at Senior Secondary and Secondary level.",
      "Enrichment of MOOC in Mathematics at Secondary level.",
      "Enrichment of MOOC in Mathematics at Senior Secondary level.",
      "Finalisation of Question papers in Academic Subjects for Public Examination",
      "Coordination of Question papers for D.El.Ed and PDPET examination",
      "Standardization of marking scheme in Maths at Sr. Secondary and Secondary level.",
      "Coordinate the moderation of Question papers for Vocational public examination",
      "Coordinate the moderation of question papers for Academic Subjects for Public Examination",
      "30 th April,2019",
      "Throughout the year",
      "Throughout the year",
      "10 th February and 15 th August for two different public examination",
      "One month before the scheduled date of examination",
      "October and April, Examination.",
      "One month before the scheduled date of examination",
      "One month before the scheduled date of examination"
    ],
    "lists": [
      [
        "M.Sc (Mathematics), M.Ed, Ph.D (Education), PGDDE (IGNOU)"
      ],
      [
        "Mathematics Education",
        "Educational Statistics",
        "Measurement and Evaluation",
        "Teacher Education and",
        "Open and Distance Education"
      ],
      [
        "Presently working as Assistant Director (Academic) and joined at NIOS as Academic Officer (Mathematics) from 13/07/2012.",
        "Worked as Lecturer in Education at Ravenshaw University, Cuttack from 02/05/2011 to 10/07/2012",
        "Worked as Assistant Professor in Mathematics Education at Regional Institute of Education (NCERT), Bhubaneswar 06/07/2010 to 30/04/2011",
        "Worked as Lecturer in Education at Army Institute of Education, Delhi Cantt, New Delhi from 1st October 2009 to 31st May 2010.",
        "Worked as Research fellow in Education Department, Regional Institute of Education (NCERT), Bhubaneswar from 1st July, 2008 to 30th Sept.2009."
      ],
      [
        "Developed Massive Open Online Course in Mathematics (311) at Senior Secondary level",
        "Developed Tutor Marked Assignment (TMA) in Mathematics at Secondary and Senior Secondary level.",
        "Standardised Marking Scheme in Mathematics at Secondary and Senior Secondary level.",
        "Developed 15 video tutorials in Mathematics at Senior Secondary Level.",
        "Proof reading and finalised the question papers in all Academic subjects at Secondary and Senior secondary level.",
        "Participated in web radio programme in Mathematics both at at Secondary and Senior Secondary level live MuktaVidyaVani.",
        "Organize National Mathematics day through A-view video conference.",
        "Visited to Japan and Participated Teacher Exchange programme of Asia-Pacific Cultural Centre for UNESCO.",
        "Academic supports in training and monitoring for D.El. Ed programme of NIOS."
      ],
      [
        "Indian Council of Social Science Research (ICSSR) Doctoral fellowship in 2008.",
        "Samaj Merit Scholarship for best graduate in Mathematics in the state of Odisha in 2005.",
        "Life Member in All India Association for Educational Research (AIAER)."
      ],
      [
        "Nayak, R.K. & Senapaty, H.K. (2010). Effect of Constructivist Approach on Students' Learning Achievement in Mathematics at Primary Level. GYAN- The Journal of Education, 7(1), pp.53-60. A peer Reviewed International Journal",
        "Nayak, R.K. (2010). Effect of 5E' Learning Strategy on Fifth Grade Students' Mathematics Achievement. Edusearch Journal of Educational Research, 1(2), pp.32-40.",
        "Nayak, R.K. & Senapaty, H.K. (2011). Active Instructional Design in Constructivist Environment. National Journal of Research in Education and Extension, 16(1), pp.49-57.",
        "Nayak, R.K. & Senapaty, H.K. (2011). Constructivist Pedagogy and its Subsequent Effect on Mathematics Achievement in Elementary Urban Schools of Odisha. BRIC Journal of Educational Research, 1(1), pp.23-30.",
        "Nayak, R.K. (2011). Effectiveness of Constructivist Problem Based Learning Strategy of Mathematics Achievement of Secondary School Learners. Journal of Educational Chronicle an international journal of education, 1(2), pp.28-35.",
        "Nayak, R.K. (2010). Effect of Co-operative Learning Strategy on Students' Achievement in Mathematics at Elementary Level. Journal of Teacher Education and Research, 6(1), pp.6-13.",
        "Nayak, R.K. (2012). Exploring Concept Mapping: An Instructional Activity for Science Teaching and Learning. VISION Research journal of Education. India. 2(2), pp. 105-111.",
        "Nayak, R.K. (2011). A Study on the Effect of Constructivist Approach on Fostering Creativity in Primary School Children. Journal of Indian Education. XXXVII (3), 85-93. NCERT. India.",
        "Nayak, R.K. (2012). A Framework for Planning ICT Integration in the Constructivist Classroom. In Pajankar, V.D & Kumar, H. (Eds), School Education in India: A Holistic View (pp. 193-213). New Delhi: Kunal Book Pubisher.",
        "Nayak, R.K. (2014). Alternative Assessment Practices in Open Schooling System. COMOSA Journal, NIOS. V (2), July-December, 2014.",
        "Nayak, R.K. (2013). Promoting Problem-posing and Problem-solving Skills through Vedic Mathematics. Open Learning Magazine, NIOS. January-June, 2013.",
        "Nayak, R.K. (2009). Module on \"ICT Integrated Learning Materials from Basic school subjects from Constructivist perspective. Bhubaneswar: Regional Institute of Education (NCERT), Bhubaneswar",
        "Nayak, R.K. (2010). ICT Integrated Constructivist Lesson Plan in Different School Subjects. Bhubaneswar: Regional Institute of Education (NCERT), Bhubaneswar.",
        "Nayak, R.K. (2011). Pedagogy-Content-Technology Integrated Learning at School Level. Bhubaneswar: Regional Institute of Education (NCERT), Bhubaneswar.",
        "Nayak, R.K. (2011). Training Module on Emerging Pedagogy with reference to NCF-2005. Bhubaneswar: Regional Institute of Education (NCERT), Bhubaneswar.",
        "Nayak, R.K. (2011). Training Module on Action Research for Improvement of Quality of Teaching Learning in different subject viz. Social Science, Science, Language and Mathematics. Bhubaneswar: Regional Institute of Education (NCERT), Bhubaneswar.",
        "Nayak, R.K. (2011). Computer Assisted Learning. Self-Learning Material for Diploma in Elementary Education (D.EL.Ed.) Programme. National Institute of Open Schooling (NIOS): MHRD, India.",
        "Nayak, R.K. (2011). ICT in Learning. Self-Learning Material for Diploma in Elementary Education (D.EL.Ed.) Programme. National Institute of Open Schooling (NIOS): MHRD, India.",
        "Nayak, R.K. (2011). Learner and learning-centred Methodologies at Elementary Level. Self-Learning Material for Diploma in Elementary Education (D.EL.Ed.) Programme. National Institute of Open Schooling (NIOS): MHRD, India"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Development of TMA in Mathematics at Senior Secondary and Secondary level. Enrichment of MOOC in Mathematics at Secondary level. Enrichment of MOOC in Mathematics at Senior Secondary level. Finalisation of Question papers in Academic Subjects for Public Examination Coordination of Question papers for D.El.Ed and PDPET examination Standardization of marking scheme in Maths at Sr. Secondary and Secondary level. Coordinate the moderation of Question papers for Vocational public examination Coordinate the moderation of question papers for Academic Subjects for Public Examination",
            "30 th April,2019 Throughout the year Throughout the year 10 th February and 15 th August for two different public examination One month before the scheduled date of examination October and April, Examination. One month before the scheduled date of examination One month before the scheduled date of examination"
          ]
        ]
      }
    ]
  },
  {
    "slug": "manish",
    "image": "/images/staff/manish.jpg",
    "name": "Dr. Manish Chugh",
    "role": "Assistant Director (Acad.)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/manish.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Professional Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Present Responsibility",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any:",
      "Dr.Manish Chugh",
      "Designation :Assistant Director (Acad.)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Room No : Office Phone : 0120-4626944 Residence Phone : E-mail : chughmanish2@rediffmail.com Personal Webpage :",
      "Comprehensive knowledge of ISO & related terminologies",
      "Corporate",
      "Worked withICS, Mumbai as Deputy Managerin various capacities like:",
      "Entire Regional centre Activities of Jaipur (till June 2018) and Kolkata including D.El.ED.+ Development of MOOCs in Economics",
      "D.El.ED",
      "MOOCs in Economics",
      "Ongoing",
      "June 2019"
    ],
    "lists": [
      [
        "B.COM, MA (ECONOMICS with Econometrics as specialization), PGDDE (Topper) from IGNOU, B.Ed. IGNOU"
      ],
      [
        "PhD. From MLSU , Udaipur in Sept., 2007",
        "MIB (MASTER IN INTERNATIONAL BUSINESS) MLSU, UDAIPUR (GOLD MEDALIST) 2002",
        "MBA (INTERNATIONAL) FROM NMIMS MUMBAI 2005",
        "ADVANCED DIPLOMA IN PUBLIC SPEAKING FROM MUMBAI",
        "ADVANCED DIPLOMA IN PUBLIC RELATIONS FROM MUMBAI",
        "ADVANCED DIPLOMA IN COMPUTERS (TULEC)",
        "CERTIFIED INTERNAL AUDITOR FROM ICS, MUMBAI",
        "Applying E-learning Opportunities FROM NEWZEALAND"
      ],
      [
        "Economics",
        "Managerial Economics",
        "Business Economics",
        "Business Environment",
        "International Business",
        "Business Statistics",
        "Strategic Management",
        "International Business & Marketing",
        "Acumen of designing Business Literature",
        "Comprehensive knowledge of ISO & related terminologies"
      ],
      [
        "Since October 2016, I am working as an Assistant Regional Director (Academic) with National Institute of Open Schooling."
      ],
      [
        "Worked as an Academic Officer (Economics) with NIOS, NOIDA for 5.5 years i.e. from January 2011 to Oct., 2016.",
        "Worked withAdvent Institute of Management Science & Technology asAsst. Professor and PGDBM Co-ordinator (2007-2010),looking after Academics, Administration Development, Soft Skills, Training & Placements, Brand Building & co-ordinating with Director.",
        "I am also associated with one reputed professional Institute for CA in Udaipur as their regular Faculty.",
        "I am also regular Faculty for Orientation and MDP (Compulsory training) for CA aspirants at Udaipur ICAI Bhavan.",
        "ALOK SANSTHAN, Udaipur as PGT ECONOMICS, BUSINESS STUDIES & ENTRPRENEURSHIP",
        "Associated with Company Secretary of India as an Examiner and Evaluator.",
        "Associated with AIMA, New Delhi as a Faculty and as an Evaluator."
      ],
      [
        "Administration",
        "Finance",
        "Training",
        "Development",
        "Marketing",
        "Developing Business Overseas"
      ],
      [
        "Entire Regional centre Activities of Jaipur (till June 2018) and Kolkata including D.El.ED.+ Development of MOOCs in Economics"
      ],
      [
        "Selected as a representative of the Interact Club, Udaipur while working with Alok Institution.",
        "Felicitated by Rotary Club, Udaipur for best board results and services in Academics in 2004.",
        "Felicitated by Rotary Club, Udaipur for best board results and services in Academics in 2005.",
        "Felicitated by IMPETUS SOCIETY \"MUKTAK BHANAWAT AWARAD\", Udaipur for outstanding performance in co-curricular activities in 1998.",
        "Awarded for Best Boy at school level in 1998.",
        "Felicitated by Dainik Bhaskar, Udaipur on Teacher Day for Valuable services in Management Education.",
        "Won many prizes in various Literary and Cultural Activities at school and college level."
      ],
      [
        "Participated in FDP conducted by ICFAI, Udaipur.",
        "Presented a paper titled \"How Marketer should target children\", at the National Seminar at Udaipur.",
        "Participated in International Conference of UCCMS, Udaipur.",
        "Participated and presented paper on \"IT -Outsourcing -Replicating the magic\" in seventh International Conference at advent Institute of Management & Sciences, Udaipur.",
        "Participated and presented paper on \"Dumping in India\" in Eighth International Conference at advent Institute of Management & Sciences, Udaipur.",
        "Published my paper in National registered Journal on \"Quality Management in Professional Education\",2008",
        "Published my paper in National registered Journal on \"Medical Tourism in India\",2009",
        "Presented and published paper on \"Support to rural drop- outs through and with efforts of NIOS\" at Asia Pacific, New Delhi (24 February , 2012)",
        "Published my paper on \"Academic Fraternity -Towards Vocationalisation\" in NIOS, Vocational deptt. International Conference.",
        "Presented my paper on \"IT -Outsourcing -India's Prospects\" in Lingaya's University , Delhi",
        "Presented my paper on \"Big Picture Thinking in Economics\" at NCERT , New Delhi"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "D.El.ED MOOCs in Economics",
            "Ongoing June 2019"
          ]
        ]
      }
    ]
  },
  {
    "slug": "soumya",
    "image": "/images/staff/soumya.jpg",
    "name": "Dr. Saumya Rajan",
    "role": "Assistant Director (Academic) & Regional Director",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/Soumya.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr Saumya Rajan",
      "Designation :Assistant Director (Academic) and Regional Director, Pune (Maharashtra, Goa and Daman & Diu regions)",
      "Department : Student Support Services"
    ],
    "paragraphs": [
      "Office Phone : 020-25444667 Residence Phone : - E-mail : rdpune@nios.ac.in,rajansaumyanios@gmail.com, Personal Webpage :www.saumyarajanspaces.blogspot.com",
      "Gender Concerns, Curriculum designing and its development, Advocacy of ODL and sensitization in field, Development of MOOCs, Content designing and editing, Creative Writing, Phonetics, English Literary Theories and language, Research, Contemporary Drama and Business, Corporate, Technical Communication"
    ],
    "lists": [
      [
        "Doctor of Philosophy in English Literature, University of Allahabad",
        "Master of Arts in English Literature, I Div., University of Allahabad",
        "Bachelor of Arts, I Div., Gold Medalist, J.T.G.D.C., University of Allahabad",
        "Certificate in Global Diplomacy, SOAS, University of London",
        "Certificate in Incorporating Gender Concerns in Public Policy, Indian Institute of Public Administration, New Delhi"
      ],
      [
        "Regional Director, National Institute of Open Schooling (NIOS) Regional Office, Pune (for Maharashtra, Goa and Daman & Diu regions), Ministry of Human Resource Development, Government of India. ( from 28 th June 2018 till present)",
        "Academic Officer, NIOS Hq. (5.4 years)",
        "Visiting Faculty- English, Motilal Nehru National Institute of Technology, Allahabad, Government of India (2 years)"
      ],
      [
        "Development of the Commonwealth of Learning (COL), Canada sponsored Bangladesh Open University-Open School Gender Policy in May 2018",
        "Designing of Massive Open Online Course for Secondary English with delivery of 35+ video programmes",
        "Designing of Massive Open Online Course for Senior Secondary English with delivery of 35+ video programmes",
        "Development and presentation 50+ English Massive Open Online Course Videos for SWAYAM (portal of India) and SWAYAM PRABHA (DTH channels of India)",
        "Development and delivery of 48 Web Radio programmes",
        "Visit to Washim for Aspirational Districts Programme of the Hon'ble PM",
        "Development of \"Gender and Language\" lesson for Gender Studies Senior Secondary course of NIOS",
        "Question bank for Evaluation and Assessment in the subject of English",
        "Development of English TMAs",
        "Standardisation of English Marking Schemes",
        "Development of Sindhi Language MoU",
        "Coordination of all Mass Communication subject work",
        "DevelopedEmployability Skills and Entrepreneurship Course Curriculum (English module)",
        "Review of Secondary English Question bank",
        "Editing of NIOS Annual Report 2017-18",
        "Editing of 50+ NIOS documents",
        "Monitoring and direction of the work of Regional Centre, Pune",
        "Initiation of the development of Secondary and Senior Secondary Sanskrit videos for MOOC at Pune",
        "Resolution of all Absent Cases of Maharashtra and Goa during July-December 2018",
        "Conduct of ASHA Exam as Centre Superintendent in Maharashtra",
        "Conduct of DElEd exam in Maharashtra, Goa and Daman & Diu",
        "Conduct of Secondary and Senior Secondary exam in Maharashtra, Goa and Daman & Diu",
        "Conduct of PCPs, WBA and SBA of DElEd and PDPET courses in Maharashtra, Goa and Daman & Diu",
        "Conduct of PCPs, WBA and SBA of PDPET course in Maharashtra and Goa",
        "Conduct of AVI Meeting for Maharashtra, Goa and Daman & Diu",
        "Identification of 8 institutions for accreditation",
        "Accreditation of Nagpur Weavers Service Centre as AVI",
        "Moderation of ASHA Papers",
        "Moderation of Secondary and Senior Secondary English Papers",
        "Coordination of DElEd exam for Goa State",
        "Coordination of DElEd and ASHA exams",
        "Advocacy of NIOS through media in Maharashtra, Goa and Daman & Diu with regular releases and articles in Marathi and English newspapers",
        "Conduct of Orientation programmes and celebration of all days of national importance"
      ],
      [
        "National Scholarship for the Session 1999-2000 and 2000-2001.",
        "Gold Medal in Bachelor of Arts.",
        "Central Research Scholarship during Session 2007-10.",
        "Nominated for the Aspirational Districts Programme of Hon'ble PM for Washim, Maharashtra",
        "\"Scum-bags\": one of the winning Entries to the British Council Inspired by Tagore International Poetry Competition 2011-12",
        "Paper presentation in the Modern Language Association Convention, USA",
        "Gold Medal awarded by Pratibhashali Plus Vidyarthi in 1999",
        "Merit Scholarship in Graduation by Bengali Social and Cultural Association, Allahabad",
        "Full Sponsorship by NIOSfor OUM International Conference, Malaysia, 2015",
        "Awarded by the All India Student Federation, U.P. in 1999",
        "Member, International Harold Pinter Society, USA",
        "Member, Modern Language Association, USA",
        "Member, Muse India, India"
      ],
      [
        "Book-New World Order Of Postmodernism In The Plays Of Harold Pinter(9781543702279), Partridge, UK, 2018",
        "Book-Common Shadows, (ISBN: 9781620300190),Guerilla Ignition, USA",
        "\"A Critique of the Future of Learning- MOOCs- in Reference to NIOS and World Practices\", AAOU Conference Proceedings, Malaysia, 2015",
        "\"Scum Bags\" published in theBritish Council Inspired by Tagore, Sampad Publication, U.K.",
        "\"Chum le Hum Aasman\",Shikshayan,Ministry of Human Resource and Development Magazine,Govt. of India, Number 4, 2012.",
        "\"A Sketch Of Our Global Condition: Mapping Assorted Postmodern Cultural Voices in Paulo Coelho's The Winner Stands Alone\",Lapis Lazuli -An International Literary Journal/ VOL. II / ISSUE I /SPRING 2012 (ISSN 2249-4529).",
        "\"Ontogeny of Postmodernism: Prospects and Concerns\",Ruminations: An International Journal for Analysis and Research in Humanities and Social Sciences, VOL. 2, NO.1, 2012 (ISSN 2229 - 6751)",
        "\"Ruth: Pinter's Voice of Postmodernist Politics\",The Criterion: An International Journal in English, VOL. III, ISSUE II. JUNE 2012 (ISSN 0976-8165)",
        "\"A Case Study of Learners Support Services in the NIOS\", International Journal of Scientific and Engineering Research (IJSER) - (ISSN 2229-5518), Volume 3, Issue 11, November 2012 .",
        "\"Novel Learners and Flexible Education Delivery: NIOS is the key\", Open and Distance Education, Shipra Publications, New Delhi",
        "Poem published inThe Poetic Lounge,Volume Three, TPL Publications, Bronx, New York, USA(ISBN: 1475045468).",
        "4 Poems published inMuse India, 37 Issue: May-June 2011 (ISSN: 0975-1815).",
        "'THE LINE' published inSolstice Initiative, Ireland 2013.",
        "Gender Workshops Report, COMOSA International Journal 2015.",
        "A poem published in e-magazineEstrade, British Council Ahmedabad,2013."
      ],
      [
        "Advocacy of NIOS",
        "Enrollment of learners on SWAYAM",
        "Planning of new assignments"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "All time-bound work of RC, Pune",
            "Round the year"
          ],
          [
            "Development of Secondary and Senior Secondary Sanskrit videos for MOOC at Pune",
            "February 2019"
          ],
          [
            "Completion of D.El.Ed course",
            "March 2019"
          ],
          [
            "Completion of PDPET course",
            "March 2019"
          ],
          [
            "Initiation of Community Health Workers Programme in Maharashtra",
            "January 2019"
          ],
          [
            "Initiation of Secondary and Senior Certification of ASHAs",
            "January 2019"
          ],
          [
            "Inspection of identified institutions for accreditation",
            "January- March 2019"
          ],
          [
            "Increase of NIOS access in Maharashtra, Goa and Daman & Diu",
            "Round the year"
          ],
          [
            "Advocacy of NIOS Enrollment of learners on SWAYAM Planning of new assignments",
            "Round the year"
          ]
        ]
      }
    ]
  },
  {
    "slug": "shoaib",
    "image": "/images/staff/shoaib.jpg",
    "name": "Dr. Shoaib Raza Khan",
    "role": "Assistant Director (Acad.)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/Shoaib.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "DR. Shoiab Raza Khan",
      "Designation : Assistant Director (Acad.)",
      "Department : M P D Unit"
    ],
    "paragraphs": [
      "Room No : Office Phone : 011-24270012 Residence Phone : E-mail : shoaib@nios.ac.in Personal Webpage :",
      "Block wise sending the study material to the NIOS learners round the year."
    ],
    "lists": [
      [
        "M.A., M.Phil, Ph.D (Urdu), JNU, Mass Media in Urdu (ADOP), JNU"
      ],
      [
        "Working for promoting all Educational programmes of NIOS in India through different ways including Media, Also working to bring all those educational institutions in main stream education which are working independently throughout India, Script writing, anchoring and Compering"
      ],
      [
        "Twenty One (21) years official experience in:",
        "Development of Curriculum and syllabus in Urdu, Arabic and Persian at OBE, Secondary and Sr. Secondary level.",
        "Co- ordinating Translation, Editing, language Editing and review workshops of all subjects in Urdu Medium at Secondary and Sr. Secondary level and Vocational Courses also.",
        "Administrative tasks like inspection, flying, squad and organizing seminars, workshops and cultural activities of NIOS.",
        "In charge of Regional Centre Bhopal (M.P.) from Oct. 2016 to Dec. 2017.",
        "Presented around 15000 (Fifteen Thousand) different TV/Radio programmes on different Govt. and Non Govt. channels.",
        "Attended many National and International Seminars and also presented the papers.",
        "Specifically presented ten papers on distance education through NIOS at different National and International Seminars."
      ],
      [
        "Wrote script of twelve programmes in Urdu language at Secondary and Senior Secondary levels and presented them for live PCP on Mukt Vidya Vaani.",
        "Preparation of TMA in Urdu, Arabic, Persian languages at Secondary and Senior Secondary level.",
        "Translation of TMA in all subject in Urdu medium at Secondary and Senior Secondary level.",
        "Supervised around ten times the examination duties for April-May and Oct-Nov year 2018-19.",
        "Participated all the seminars and cultural programmes at NIOS.",
        "In charge of Material Distribution Unit from July 2018 to till date.",
        "Supervision of all MPD Works like receiving of Paper from paper Mills, receiving the Books, Answer Sheet of Practical and Vocational Examination, issue of books to the NIOS learners etc."
      ],
      [
        "Awarded scholarship from 1992 to 1995 from Delhi Urdu Academy, Govt. of Delhi.",
        "Representing NIOS won the first prize at 'Aashu Bhashan' competition conducted by MHRD in 2004.",
        "Won best book award 1998 from Uttar Pradesh Urdu Academy. Govt. of U.P. Title \"Critical study of Urdu Literary Magazines in Delhi after independence\""
      ],
      [
        "Critical study of Urdu Literary Magazines in Delhi after independence, published in 1997 by Urdu academy Delhi Govt.",
        "Stylistic analysis of first fiction in Urdu (Bago-Bahar), published in 2013 by NCPUL (MHRD) Govt. of India",
        "Wrote around fifty articles on Urdu fiction and Journalism in different reputed national magazines and journal"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Receiving the study material (Block wise) from printer for NIOS learners",
            "Block wise sending the study material to the NIOS learners round the year."
          ]
        ]
      }
    ]
  },
  {
    "slug": "chunnu",
    "image": "/images/staff/chunnu.jpg",
    "name": "Dr. Chunnu Prasad",
    "role": "Academic Officer (Pol. Science)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/chunnu.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Awards and Honors",
      "Contribution to NIOS in last one year:",
      "Publication, if any",
      "Books",
      "Articles",
      "National /International Seminars:",
      "Other Activities:",
      "Dr. Chunnu Prasad",
      "Designation : ASSIATANT DIRECTOR",
      "Department: ACADEMIC"
    ],
    "paragraphs": [
      "Room No.: Regional Centre-Patna",
      "Office Phone : 0612-2545051 E-mail : chunnuprasad@nios.ac.in Personal Webpage :",
      "BA (RGU), MA, M.Phil, PhD (JNU) PGDDE (IGNOU)",
      "2019",
      "2019",
      "2019"
    ],
    "lists": [
      [
        "BA (RGU), MA, M.Phil, PhD (JNU) PGDDE (IGNOU)"
      ],
      [
        "Open and Distance Learning, Caste, Tribes, Indian Diaspora, North-east Politics"
      ],
      [
        "Assistant Director (Academic) since 2016 at the National Institute of Open Schooling, MHRD, Government of India, NOIDA.",
        "Academic Officer (Political Science) since 2011 to 2016 at the National Institute of Open Schooling, MHRD, Government of India, NOIDA.",
        "Project Fellow on the project \"Political Institutions in India\" at the Centre for Political Studies, School of Social Science, Jawaharlal Nehru University, New Delhi, 2007.",
        "Research Fellow on the project \"Caste Based Exclusion in South Asia and South East Asia\" at the Indian Institute of Dalit Studies (IIDS), New Delhi, 2007.",
        "Research Fellow on the Project \"Apatani's Tribals of Zero, Subansiri District of Arunachal Pradesh\" at the Institute of Social Studies, Indian Council for Social Science Research (ICSSR), funded by Ministry of Human Resource Development, Government of India 2005-2006.",
        "Field Investigator/Research Fellow on the project \"Social Security of Rikshw Pullers in Delhi\" at the National Academy for Training and Research in Social Security (NATRSS) funded by Ministry of Labour, Government of India, 2005."
      ],
      [
        "Awarded JRF/SRF by University Grant Commission in the subject of Political Science for Doctoral programme- 2005-2010.",
        "Received participation award from International Development Research Centre (IDRC) and Indian Social Science Research (ISSR) on the area related to Social Inclusion in India's North East, December, 2009.",
        "Selected for International Workshop on \"Historicizing Citizenship\", by the South-South Exchange Programme for Research on the History of Development and Council for the Development of Social Science Research in Africa (CODSRIA) Dakar, Senegal (Africa), 2009.",
        "Selected for Young Scholars Programme by Indira Gandhi Institute of Development Research (IGIDR, Reserve Bank of India), Goregao, Mumbai, Maharastra (Under UNDP Programme), 2008.",
        "Advisory Committee Member of the Journal \"The Voice\", Banaras Hindu University, Varanasi, Uttar Pradesh, India.",
        "Life Membership of the Council for the Development of Social Science Research in Africa (CODSRIA), Dakar, Senegal.",
        "Academic Advisor for \"The Opinion: An International Multidisciplinary Research Journal\", ISSN: 2277-9124, Kushinagar, Uttar Pradesh, India.",
        "Life member of \"Ankur Bal Book Club\", Diamond Books (P) Ltd., New Delhi, (28146).",
        "Membership of Indian Social Science Congress, Allahabad, Uttar Pradesh, India.",
        "Member Curriculum Committee, \"Introduction to Law\", Senior Secondary Level, NIOS.",
        "Member Curriculum Committee, \"Political Science\", Senior Secondary Level, NIOS."
      ],
      [
        "Handled (De.El.Ed.) Project for untrained teachers at Regional Centre Patna;",
        "Handled (Community Health Programme) Project for untrained health workers at Regional Centre Patna;",
        "Handled all types of the conduct of examination and evaluation at Regional Centre Patna;",
        "Handled all types of advocacy for Academic and Vocational Courses at Regional Centre Patna."
      ],
      [
        "DURABLE INEQUALITIES: Contextualizing Caste-Exclusion, Marginalization and Reservation in India's North- East, Gyan Books (P) Ltd., New Delhi, 2015. (ISBN: 978-81-2121-309-7)",
        "India's Refugee Regime and Resettlement Policy: Chakmas between Nation and Nationality, Kalpaz Publication Pvt. Ltd. New Delhi, 2013. (ISBN: 978-81-7835-952-6)"
      ],
      [
        "The Philosophy of Buddhism: Basis of its Existence, in an edited book by P. Chenna Reddy, E. Shiva Nagi Reddy in Bodhisiri, Research India Press, New Delhi, 2014, Pp. 152-161. (ISBN 9788189131753)",
        "Conceptualizing Migration in the Era of Globalization: A Brief Overview of the problems and Challenges in an edited book by Hokip in Indian Politics: Problems, Issues and Challenges, New wave, New Delhi, 2012, Pp. 1.16.",
        "Exclusion of Excluded Dalits in Nepal: A Case of Hill, Madhesi and Terai Region, in an edited book by B.C. Upreti and Uddhab Pd. Pyakurel in Contemporary Nepal: Reflections on Emerging Political and Social Issues and Trends, Kalinga Publications, New Delhi, 2012, Pp. 81-90.",
        "Ecology and Tribal Society in Arunachal Pradesh, in an edited book by George T. Haokip in Human Rights and Social Security in Northeast India, Mittal Publication, New Delhi, 2012, Pp. 160-174.",
        "Karl Popper: Critical Rationalism, Falsification and Open Society, in an edited book by Pradeep Basu in Modern Social Thinkers, Setu Prakasan, New Delhi, 2012, Pp. 302-318. (ISBN 93-80677-26-2)",
        "India's Refugee Regime and the Chakma's of Arunachal Pradesh Reclaiming Lost Identity, in an edited book by A.K. Agarwal and Bhartendu Singh in Understanding India's North East, DAV Publishers, Guwahati, 2011, Pp. 203-216. (ISBN 978-81- 86307-42-7)",
        "Tourism in Arunachal Pradesh: Changes and Challenges, in an edited book by Y.Venkata Rao and G. Anjaneya Swamy in Tourism Entrepreneurship, Excel Books Publication, Department of Tourism, Pondicherry University, 2011, Pp. 185-190. (ISBN 978-81-7446-945-8)",
        "Democracy, Dalits and Exclusive Policies: A Case of Scheduled Castes in Arunachal Pradesh, in an edited book by Yagati Chinna Rao and Karakoti Sudhakara in Exclusion and Discrimination; Concepts, Perspectives and Challenges, Kanishka Publishes and Distributors, New Delhi, 2010, Pp. 120-144. (ISBN 978-81-8457-225-4)",
        "Refugees and Human Rights: Comparative Studies between Chakmas in India and Biharis in Bangladesh, in an edited book by M. R. Biju in Development Issues in Contemporary India, Concept Publishing Company Pvt. Ltd., New Delhi 2010, Pp. 238-262. (ISBN 13-978-81-8069-714-2)",
        "Naxalism Fighting for what: Question of Exclusion, Dignity and Livelihood, in an edited book by Pradeep Basu in Discourse on Naxalite Movement (1967-2009); Insights into Radical Left Politics, Setu Prakasan, Kolkatta, 2010, Pp. 238-251. (ISBN 978-93-80677-00-2)",
        "Dalits Struggle for Democratic Space: Bahujan Samaj Party and the Democratization of Indian Politics, in an edited book by Vivek Kumar, G. Stanley, Jaya Kumar and Tenepali Hari in The Dynamics of Change and Community in the Era of Globalization: Voices of the Margins, Sunrise Publication, New Delhi, 2009, Pp. 336- 367. (ISBN 81-87365-88-9)",
        "Refugees and Human Rights Violation in Arunachal Pradesh, in an edited book by M.R.Biju in The Dynamics of Modern Democracy: The Indian Experience, Concept Publishing Company Pvt. Ltd., New Delhi 2009, Pp. 255-270. (ISBN 13-978-81-8069- 714-2)",
        "Crossing Historical Barricades: Socio-Educational Empowerment through Open and Distance Learning, Indian Journal of Open Learning, Indira Gandhi National Open University, New Delhi, India, 17th June, 2014.(ISSN:0971-2690)(http://journal.ignouonline.ac.in/iojp/index.php/IJOL/author/submission/964)",
        "Understanding Census of India in Reference to the Scheduled Caste Populations of North East India Region, The Voice: An International Multidisciplinary Refereed Research Journal, Gautam Buddha Kalyan Sansthan, Deoria, India, Vol. I, No. I, January 2014 - March 2014, Pp. 20-34. ( ISSN2348-6708)",
        "Conceptualizing migration in the era of globalization : A brief overview of the problems in India, International journal of economics and management science, A biannual journal of School of Management; the journal of Society of Economics and Management Research (SEMAR), School of Management, Pondicherry University, 2012, Vol. 1.2012, 2, p. 27-35 (ISSN 2229-4430, ZDB-ID 26449146)",
        "Banasura: The King of North East and the Legacy of Agnihara, The Opinion: An International Multidisciplinary Research Journal, Kushinagar, Uttar Pradesh, December, 2012. (ISSN: 2277-9124)",
        "Between two Nations, Dialogue Quarterly, Volume-13, No. 3, January-March 2012, New Delhi, Pp. 167-182.",
        "Exile and Belongingness: Embattled Chakma Refugees in Arunachal Pradesh, Journal of Humanities and Social Sciences, Contemporary, No.8, July, 2011, Scottish Church College, University of Calcutta, Pp. 22-34. (ISSN 0973-8738)",
        "Ecology and Tribal Society in Arunachal Pradesh, The India Economic Review, Volume VIII, Quarterly, Indian Institute of Public Management, February-May, 2011, Pp. 154-161. (ISSN 2229-2004)",
        "Social Security of Social Groups in Assam, The India Economic Review, Volume VII, Quarterly, Indian Institute of Public Management, January, 2011, Pp. 130-139. (ISSN 2229-2004)",
        "Looking for Whose Identity; A Critical Overview of the Concept Dalit and Social Justice, Third World Impact, January-March, 2010, Pp. 29-32. (RNI NO 50703/90)",
        "Understanding the Political Economy of Arunachal Pradesh, Political Economy Journal of India, Vol. 18, Issue 3 and 4, July-December 2009, Pp. 86-93. ((ISSN 51582-92)",
        "Dr. B.R.Ambedkar and the Revival of Buddhism in India After 1956, Journal of Humanities and Social Sciences, Contemporary Issue-2, No.5, September, 2009, Scottish Church College, University of Calcutta, Pp. 28-39. (ISSN 0973-8738)",
        "Political Economy and Social Exclusion: A Case of Scheduled Castes in Arunachal Pradesh, South India Journal of Social Sciences, Vol. vi, No. 2, December, 2008, Pp. 47-58. (ISSN 0972-8945)",
        "Sexuality versus Equality: Issue of Human Rights and Identity, Journal of Humanities and Social Sciences, Contemporary Issue-1, No.5, September, 2008, Scottish Church College, University of Calcutta, Pp. 53-69. (ISSN 0973-8738)",
        "Natural Resource Management and Sustainable Development: A Study in Arunachal Pradesh, Social Action, Vol. 58, April-June, 2008, Pp. 200-207. (ISSN 0037-7627)",
        "India Pakistan: Man who Divided, Third World Impact, April-June, Vol. XIX, No. 178, 2008, Pp. 23-29. (RNI NO 50703/90)",
        "Chakma Refugees in Arunachal Pradesh: Question of Identity and Citizenship, Eastern Anthropologist, Vol. 61, No.1, January-March, 2008, Pp. 95-104.",
        "Student Movement in Arunachal Pradesh: A Case of Chakma-Hajong Refugee Problem, Economic and Political Weekly, Vol. XLII, No.15, April 14-20, 2007, Pp.1373-1379. (RNI NO 14089/66)",
        "Dial Marx for Murder, Frontier, Vol. 39, No. 43, May 13-19, 2007.",
        "Arunachal Pradesh and the Inner-Outer Line Regulation of 1873-1874 of North East Frontier Agency, Third World Impact, Vol. XVIII, No.173, January-March, 2007, Pp.15-19. (RNI NO 50703/90)",
        "Migration and the Question of Citizenship: People of Chittagong Hill Tract in Arunachal Pradesh\", Indian Journal of Political Science, Vol. LXVII, No. 3, JulySeptember, 2006, Pp. 471-490. (ISSN 0019-5510)",
        "Victims of Partition: A Case of Chakma and Hajong Refugees of Arunachal Pradesh, Think India, Vol. 9, No.4, October-December, 2006, Pp. 59-71. (ISSN 0971-1260) (ISSN 0971-1260)",
        "Citizenship Rights in North East: The Case of Chakmas and Hajongs in Arunachal Pradesh, Journal of Peace Studies, Vol. 13, Issue 4, October-December 2006, Pp. 49-55. (ISSN 0972-5563)",
        "Arunachal Pradesh Denies the Rights to Scheduled Caste in the State, Radical Humanist, Vol. 433, April 2006, Pp. 33-34.",
        "Issue of Reservation and Quota: A Critical Perspective, Social Action, Vol. 42:3 July-September, 2007, Pp. 242-258. (ISSN 0037-7627)",
        "Chakma-Hajong Refugee Problem and Politics of their Settlement in Arunachal Pradesh (1947 to 2004), South Asia Politics, Vol.5, No.1, May 2006, Pp. 46-50. (RNI NO DELENG/2002/6815)",
        "Buddhism and its Relevance Today, Third Concept, January 2006, Vol.227, Pp.51- 55. (ISSN 0770-7247)",
        "The Nagas in North-East India: Historical Perspectives, Third Concept, March 2006, Vol. 229, Pp. 51-57. (ISSN 0770-7247)",
        "Arunachal Pradesh as the Factor in Indo-China Relation, Third Concept, April 2006, Vol. 331, Pp. 51-55. (ISSN 0770-7247)",
        "Political Structure of Apatanis: Buliang System in Arunachal Pradesh, Third Concept, November 2005, Vol. 225, Pp. 30-33. (ISSN 0770-7247)",
        "Sustainable Development in Zero (Arunachal Pradesh), Third Concept, No. 234, August 2006, Pp. 55-58. (ISSN 0770-7247)",
        "Apatani Tribal Culture, Habitus, Vol. 3, No.3, Issue. 10, July-September 2006, Pp.23-25.",
        "Pakistani Dalit Auur Unke Halat, Ham Dalit, No. 8, August 2006, Pp. 17-19.",
        "Ithihas Kea Dabe Panno Mea Jalkari Bai, Hasieo Kee Awaaj, No. 9, March 2008, Pp. 2-4.",
        "Illegal Immigration in North-East, Published in the editorial page of Daily Excelsior, Jammu and Kashmir, 2007 (http://www.dailyexcelsior.com).",
        "Integrated Learning, Ken Gnanakan, Oxford University Press, New Delhi, 2011 in COMOSA Journal of Open Learning, Volume-III, Number. 1, January-June 2012, Pp. 67-71. (ISSN 0976-0407).",
        "Stateless in South Asia: The Chakmas Between Bangladesh and India, Deepak K. Singh, Sage Publication, New Delhi, 2010 in The Book Review, Volume XXXIV Number- 4, April 2010, P. 26.",
        "Socio-Economic & Political Dimensions of the Excluded Chakmas of India's northeast: A Case of Arunachal Pradesh, The Social Movements, 2011, (http://www.thesocialmovements.com/chunu.html).",
        "Refugees and Human Rights, Global Politician, 2nd April, 2007, (http://www.globalpolitician.com/22578-rights-refugees).",
        "Chakma-Hajong Refugees and Their Rights, Global Politician, 19th April, 2007, (http://www.globalpolitician.com/22651-refugees).",
        "The National Common Minimum Programme in India, Global Politician, 22nd April, 2007, (http://www.globalpolitician.com/22669-india)."
      ],
      [
        "\"Understanding Census of India in Reference to the Scheduled Caste Populations of North East India Region\", National Seminar on Dalit Studies: Continuities and Change on 20th and 21st March, 2014 by Dr. Ambedkar Chair, Centre for the Study of Social Systems, Jawaharlal Nehru University, New Delhi ™",
        "\"Contextualizing Marginalization and Reservation: An Overview of India's Northeast\", National Conference on Movements for Equity in Reservations on 21st to 22nd February, 2010 by Centre for the Study of Social Systems, Jawaharlal Nehru University, New Delhi and Dalit Information and Education Trust, Hyderabad. ™",
        "\"Between two Nations: Arunachal Pradesh and the Politics of Nationality in India's North East\", International Seminar on Sitting Law (Second law and Social Science Research Network) Conference on 27th to 30th December, 2010 by FLAME, Pune, Maharastra. ™",
        "\"Mapping Caste, Social Exclusion and the Question of Livelihood in Manipur\", National Seminar on Public Action and Inclusive Policy: Taking Stock of the Reality and Exploring the Road Ahead on 22nd to 24th March, 2010 by Centre for Study of Social Exclusion and Inclusive Policy, Pondicherry University, Puducherry. ™",
        "\"Possibility and Challenges of Tourism in Arunachal Pradesh\", National Seminar on Creativity and Innovation in Indian Entrepreneurship: Contemporary Trends on 19th to 20th March, 2010, by Department of Tourism Studies, Pondicherry University, Poducherry. ™",
        "\"Buddhism and Buddhist Heritage of India's North East: A Study in Arunachal Pradesh\", International Seminar on Buddhism and Buddhist Heritage of Gujarat and India on 15th and 16th January, 2010 by Maharaja Sayajirao University of Baroda, Vadodra, Gujarat. ™",
        "\"Caste, Exclusion and the Question of Livelihood in Sikkim: An Overview\", National Seminar on Democratic Governance and Human Development: Stocking and Future Strategies on 28th and 29th January, 2010 by Madhya Pradesh Institute of Social Science research, Ujjain, Madhya Pradesh. ™",
        "\"Comparative Context of Discrimination, Social Exclusion and Religion: A Study of Dalit Muslims in India\", National Seminar on Socio-Economic and Educational Status of Muslims in Maharastra on 21st to 23rd December, 2009 by Tata Institute of Social Sciences, Mumbai, Maharastra.",
        "\"Question of Equity and Social Justice in India's Northeast: A Case of Excluded Chakmas in Arunachal Pradesh\", National Conference on Indigenous technology, Livelihood Option and habitat Utilization: Concepts and Perspectives of Development, on 23rd to 22nd November, 2009 by Northeast Centre for Research and Development (NECRD), Guwahati, Assam. ™",
        "\"Social Exclusion and Caste Based Discrimination on Dalit Christians in South India\", National Conference, Social Mobility in South India, on 24th and 25th September, 2009 by Department of Sociology, Pondicherry University, Puducherry. ™",
        "\"Caste and the Question of Dignity in Tripura\", National Conference on Socially Excluded People in India: Towards an inclusive SocioEconomic Policy on 20th and 21st February, 2009 by Gokhale Institute of Politics and Economics, Pune, Maharastra. ™",
        "\"Traditional Knowledge and Sustainable Agriculture: A Study of Apatani Tribes in Arunachal Pradesh\", National Conference on 26th to 28th December, 2008 by Head Department of Anthropology, University of Delhi, Delhi. ™",
        "\"India's Refugee Problem and Acceptability: A Case of Chakmas in Arunachal Pradesh\", National Conference, by Indian Social Science Congress on 17th to 22nd December, 2008, Jamia Milia Islamia, New Delhi. ™",
        "\"Caste, Social Exclusion and the Question of Livelihood: A Case of Scheduled Castes of Assam and Arunachal Pradesh\", National Conference on Economic Reforms in India: Social Exclusion and Social Justice, on 27th to 29th November, 2008, Dr. B.R. Ambedkar Open University, Hyderabad, Andhra Pradesh. ™",
        "\"Exclusion and the Question of Livelihood: A Case of SC's in Arunachal Pradesh\", Young Scholar Programme on Human Development under UNDP, on 10th to 22nd November, 2008, Indira Gandhi Institute of Development Research (Reserve Bank of India), Goregao, Mumbai, Maharastra. ™",
        "\"Rights and the Question of Livelihood: A Case of Scheduled Castes of Arunachal Pradesh\", National Seminar on Social Exclusion, Poverty and Livelihood of Marginalized Groups in India-need for effective Inclusive Strategies, on 24th and 25th September, 2008, Centre for Study of Social Exclusion and Inclusive Policy Mangalore University, Karnataka."
      ],
      [
        "Organised Training Workshop for ASHA Workers at Gangtok, Sikkim in the month of February 2017 National Institute of Open Schooling Regional Centre-Gangtok, Sikkim.",
        "Organised Training Workshop for Tutors of NIOS on the topic \"Drug Abuse: Measures and Preventions at Gangtok, Sikkim in the month of February 2017 National Institute of Open Schooling Regional Centre-Gangtok, Sikkim. ™",
        "Organized National Symposium on Human Rights Day on 10th December, 2011 at Hotel Ashoka Kalinga, Bhubaneswar, Odisha on the title Role of Education in Ensuring Human Rights, National Institute of Open Schooling, Noida, Uttar Pradesh. ™",
        "In-charge of Research and Development Cell from 2011-2012 at the National Institute of Open Schooling, Noida, Uttar Pradesh. ™ Nodal officer for Annual Report' 2011 at the National Institute of Open Schooling, Noida, Uttar Pradesh. ™",
        "Developed Course on Introduction to Law for NIOS learners at Senior Secondary Level. ™",
        "Developed Course on Social Science for NIOS learners at Secondary Level. ™",
        "Developed Learner Guide Social Science for NIOS learners at Secondary Level. ™",
        "Coordinator for the development of the text book in the subject of Social Science at the secondary level, National Institute of Open Schooling, Noida, Uttar Pradesh.",
        "Coordinator for the development of the text book in the subject of political science at ™ Senior Secondary level, National Institute of Open Schooling, Noida, Uttar Pradesh. ™",
        "Coordinator for the development of the text book in the subject of Law at the Senior Secondary level, National Institute of Open Schooling, Noida, Uttar Pradesh. ™",
        "Coordinator for the development of the text book in the subject of Tourism at the Senior Secondary level, National Institute of Open Schooling, Noida, Uttar Pradesh. ™",
        "Nodal Officer for Regional Centre Guwahati for monitoring PCP, TMA and other Academic activities. ™",
        "Developed two lessons for MOOC online course for NCERT 9th and 10th level students. ™ Coordinating Virtual Open Schooling (VOS) for Social Science subject at Secondary online learners of NIOS with the collaboration of CEMCA (http://yngmedia.com/moodle/mod/book/view.php?id=6&chapterid=15"
      ],
      [
        "D.EL.Ed Project",
        "PDPET",
        "Community Health Programme",
        "Academic and Vocational admission, examination and evaluation"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "D.EL.Ed Project PDPET Community Health Programme Academic and Vocational admission, examination and evaluation",
            "2019 2019 2019 Throughout the year"
          ]
        ]
      }
    ]
  },
  {
    "slug": "manoj",
    "image": "/images/staff/manoj.jpg",
    "name": "Dr. Manoj Kumar Thakur",
    "role": "Research and Evaluation Officer",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/manoj.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. Manoj Kumar Thakur",
      "Designation : Research and Evaluation Officer",
      "Department : Academic"
    ],
    "paragraphs": [
      "Room No. : 308-309",
      "Office Phone : 0120-4626929 E-mail : manojthakur@nios.ac.in Personal Webpage :",
      "Ph.D (Education)",
      "Completion of two research projects undertaken by research and development cell",
      "March 19"
    ],
    "lists": [
      [
        "Ph.D (Education)"
      ],
      [
        "Research in open and distance education",
        "Guidance and career counseling",
        "Educational Technology"
      ],
      [
        "Eight years of teaching experience B.Ed. and BA. B.Ed.(Four years integrated course) at college and university level.",
        "Six years of research experience at National Institute of Open Schooling (NIOS)."
      ],
      [
        "Completed four research projects, findings of these studies will help in strengthening the existing system of NIOS.",
        "Course coordinator of one D.El.Ed. course and facilitated training for coordinators and resource persons.",
        "Coordinated survey and training programme for coordinators of Jammu and Kashmir .",
        "Coordinated in providing information/replies of parliamentary questions/grievances/communication with different members of organization.",
        "Coordinated and prepared internal and external report on Peer-to Peer Quality Assurance Audit Framework.",
        "Monitored and evaluated research projects which has been sanctioned by NIOS under Scheme of Grant in Aid for Research Projects in Open Schooling(GRPOS) successfully."
      ],
      [
        "-"
      ],
      [
        "-"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Completion of two research projects undertaken by research and development cell",
            "March 19"
          ]
        ]
      }
    ]
  },
  {
    "slug": "piyush",
    "image": "/images/staff/piyush.jpg",
    "name": "Dr. Piyush Prasad",
    "role": "Academic Officer (Accounts)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/piyush.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. PIYUSH PRASAD",
      "Designation : Academic Officer (Accountancy)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Office Phone : 0204626931 E-mail : alkaranipiyush@rediffmail.com Personal Webpage :"
    ],
    "lists": [
      [
        "B. Com., M.COM, MA (Eco), B.Ed, PGDBA, MBA (Finance), MFM, Ph.D, PG Diploma in Distance Education"
      ],
      [
        "Finance,Accounting And Business Management."
      ],
      [
        "8 years as PGT Commerce in Reputed Schools of Meerut, 10 years in Kendriya Vidyalaya as PGT Commerce and Approx 4 years in NIOS as Academic Officer."
      ],
      [
        "Conducted advocacy workshops at various Platforms, Introduced Punjabi Language at Sr Sec level, Prepare the course of VOS in Business Studies at Sec level, Introduced the new SLM of Accountancy and Business Studies at Sr Sec level as per COBSE"
      ],
      [
        "-"
      ],
      [
        "-"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Looking after all the activities of RC Guwahati.",
            "NA"
          ]
        ]
      }
    ]
  },
  {
    "slug": "sanghmitra",
    "image": "/images/staff/sanghmitra.jpg",
    "name": "Dr. Sanghmitra Suryapani",
    "role": "Academic Officer (Biology)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/Sanghmitra.aspx",
    "headings": [
      "Brief Profile",
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Dr. Sanghmitra Suryapani",
      "Designation : Academic Officer(Biology)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Room No : 309 Office Phone :0120-4626948 Residence Phone : - E-mail : drsanghmitra.nios@gmail.com Personal Webpage :",
      "Feb, 2019",
      "June, 2019",
      "As per Schedule"
    ],
    "lists": [
      [
        "B.Sc (Environmental Science) : Maitreyi College, Delhi University",
        "M.Sc (Environmental Botany) : Jamia Hamdard University, New Delhi",
        "Ph.D (Botany) : Jamia Hamdard University, New Delhi",
        "Post Graduate Diploma in Environmental Law and Management: Indian Law Institute, New Delhi, India",
        "Comprehensive Disaster Risk Management Framework : National Institute of Disaster Management-GFDRR"
      ],
      [
        "Plant Ecology, Plant physiology, Plant Biotechnology, Environmental Biology and Open and Distance Learning"
      ],
      [
        "Working as Academic Officer (Biology) since July, 2012-till date.",
        "Two Years Experience of Guest Faculty for \"Environmental studies\" undergraduate classes (BCA & B. Pharm.) at Jamia Hamdard, New Delhi",
        "One year experience as a Senior Technical Assistant Under the plan of \"Bringing Green Revolution in Eastern India\" and \"National Food Security Mission\", Krishi Bhawan, Ministry of Agriculture, New Delhi.",
        "Delivered Science Talk Shows and discussions regarding Environmental Issues, broadcasted from Yuvvani,Vividh Bharti Division and Indraprastha Channel since 2001."
      ],
      [
        "Coordination and Development of e-content for Science and technology (212) at Secondary level at MOOCs platform.",
        "Coordination and Development of e- content for Biology (314) at Senior Secondary level at MOOCs platform (in progress)",
        "Developed videos for Science and Technology at Secondary level and Biology at Sr. Secondary level for Swayam Prabha channel.",
        "TMAs and Standardized Marking Schemes for secondary Science and Technology and Senior Secondary Biology.",
        "Developed Audio programmes for Science and Technology (212), Biology (314) and Mass communication (335) through Muktavidyavani.",
        "State Coordinator, Mizoram for Diploma in Elementary Education (D. El. Ed) programme for in-service untrained teachers launched by NIOS an initiative of Ministry of Human Resource Development",
        "Conducted Orientation programme at Mizoram for the stakeholders for the smooth implementation of D. El. Ed programme at state level.",
        "Compilation, editing and finalization of Annual Report 2016-17.",
        "Member of Core Committee for parliamentary answers and replies to letters from MHRD Govt. of India.",
        "Performed Examination duty for public examination."
      ],
      [
        "Represented NIOS as a Member of the Nomination Jury in 8th National Science Film Festival India (NSFFI), 2018 held at Vigyan Prasar Ministry of Science and Technology, NOIDA",
        "Recipient of Junior (JRF) and Senior Research Fellowship (SRF) from University Grants Commission (UGC), Government of India.",
        "Member of Evaluation committee titled \"Research for harnessing the potential and experience of S & T Councils in Eco WaSH Science & Technology Communication for meeting Emerging Needs\" , Ministry of Science and technology."
      ],
      [
        "Afaq Ahmad Malik,Sanghmitra Suryapani, Javed Ahmad and Shahid Umar (2016) Growth Behaviour of Safflower under Different Potassium Levels. American-Eurasian J. Agric. & Environ. Sci., 16 (3): 550-557",
        "Sanghmitra Suryapani, Afaq Ahmad Malik, Ovais Sareer, Shahid Umar (2014) Potassium and Rhizobium application to improve quantitative and qualitative traits of lentil (Lens culinaris Medik.) International Journal of Agronomy and Agricultural Research (IJAAR) Vol. 5, No. 3, p. 7-16",
        "Afaq Ahmad Malik, Sanghmitra Suryapani , Javed Ahmad , Shahid Umar , M.Z. Abdin , S. R. Mir (2013) . An Attempt to Enhance Select Secondary Metabolite of Artemisia annua L. Journal of Biological Sciences 07/; 13(6):499-506",
        "Afaq A. Malik,Sanghmitra Suryapani, Javed Ahmad (2011). Chemical Vs Organic Cultivation of Medicinal and Aromatic Plants: the choice is clear. International Journal of Medicinal and Aromatic Plants 1(1): 5-13.",
        "Sanghmitra Suryapani, Shahid Umar, Afaq Ahmad Malik, Altaf Ahmad (2012). Symbiotic nitrogen fixation by lentil improves biochemical characteristics and yield of intercropped wheat under low fertilizer input. Journal of Crop Improvement (27) 53-66.",
        "Afaq Ahmad Malik, Javed Ahmad,Sanghmitra Suryapani, M.Z. Abdin, S. R. Mir, Mohammed Ali (2012). Volatiles ofArtemisia annua L. as influenced by soil application of organic residues. Research Journal of Medicinal Plant 6(6): 433-440.",
        "Afaq Ahmad Malik,Sanghmitra Suryapani, Javed Ahmad, M.Z. Abdin, Mohammed Ali (2012). Effect of inorganic and biological fertilizer treatments on essential oil composition ofRuta graveolens L. Journal of Herbs, Spices and Medicinal Plants 18: 191-202.",
        "Sumeet Gairola, Shahid Umar andSanghmitra Suryapani (2009). Nitrate accumulation, growth and leaf quality of Spinach Beet (Beta vulgaris Linn.) as affected by NPK fertilization with special reference to Potassium. Indian Journal of Science and Technology 2(2): 35-40."
      ],
      [
        "Bifurcation of syllabus at Senior Secondary level for Biology and Mass Communication",
        "Development of Learners Guide for Biology and Mass Communication at Senior Secondary level.",
        "Web Radio programmes, Tutor Marked Assignments (TMA), Standardization of Marking Scheme and Examination duty for the conduction of Public examination."
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Bifurcation of syllabus at Senior Secondary level for Biology and Mass Communication Development of Learners Guide for Biology and Mass Communication at Senior Secondary level. Web Radio programmes, Tutor Marked Assignments (TMA), Standardization of Marking Scheme and Examination duty for the conduction of Public examination.",
            "Feb, 2019 June, 2019 As per Schedule"
          ]
        ]
      }
    ]
  },
  {
    "slug": "madhur",
    "image": "/images/staff/madhur.jpg",
    "name": "Ms. Madhur Bhatia",
    "role": "Academic Officer (Teacher Education)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/madhur.aspx",
    "headings": [
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Awards and Honors",
      "Publication, if any",
      "Ms. Madhur Bhatia",
      "Designation : Academic Officer (Teacher Education)",
      "Department : Academic"
    ],
    "paragraphs": [
      "Brief Profile",
      "Office Phone : 0120-4626943 E-mail : madhurbhatia@nios.ac.in,",
      "Personal Webpage :",
      "Development of Self Learning Material of 'Education' as a subject at senior secondary level",
      "March, 2019",
      "Development of Learner Guide in Education",
      "June, 2019",
      "Course Coordinator of Course 'Assessment and Evaluation' of Diploma in Open Schooling programme",
      "March, 2020",
      "Web radio and community radio programmes, Standardization of marking scheme, examination duty",
      "As per the schedule"
    ],
    "lists": [
      [
        "M. Sc (Botany), M. Ed, Ph.D. (Education)",
        "Advanced Diploma in Computer Applications and System Management (DCA)",
        "Online Certificate in Designing and Facilitating E-Learning, Open Polytechnic, New Zealand"
      ],
      [
        "Teacher education, Educational Technology, Early Childhood Care and Education, Emotional Intelligence, Curriculum Development, gender issues"
      ],
      [
        "Academic Officer (Teacher Education), Academic Department, National Institute of Open Schooling since October, 2013-till date.",
        "Assistant Professor, Department of Education, Shyama Prasad Mukherji College for Women, University of Delhi from March, 2011-May, 2012.",
        "Visiting Faculty (Education) for B.A. (Prog.) in School of Open Learning (SOL), University of Delhi.",
        "TGT (Biology) in C.B Ganj Inter College, Bareilly, Govt. of U.P. from December, 2005- January, 2011."
      ],
      [
        "Course coordinator for development of 'Education' as an academic subject at senior secondary level. Review and editing of the material is under progress.",
        "Course faculty for Course-501-Elementary Education in India: A Socio-Cultural Perspective of Diploma in Elementary Education (D.El.Ed) programme on MOOCs, SWAYAM, Govt. of India.",
        "State coordinator of the State of Tripura for smooth conduct of D.El.Ed programme.",
        "Conducted A-View orientation of resource persons and tutors of D.El.Ed programme for Courses- 501 and 505.",
        "Conducted orientation programme of stakeholders for smooth conduct of D.El.Ed programme at Agartala, Tripura.",
        "Prepared orientation video for resource persons for course 501 of D.El.Ed programme.",
        "Developed and edited videos on growth and development and milestones of development to be broadcast on SWAYAMPRABHA DTH channel.",
        "Conducted live web radio programmes of one year certificate course in Early Childhood Care and Education and D.El.Ed.",
        "Conducted live Community Radio Programmes (91.2 MHz) for community orientation.",
        "Schedule preparation and coordination of standardization of marking scheme of October-November, 2018 examination.",
        "Member of the Core Committee for Parliamentary questions and replies to letters from MHRD, Govt. of India.",
        "Core Team Member-Gender Green Teacher (GGT) Programmeto be developed in collaboration with COL, Canada. Participated in three days need analysis workshop held on 18 th -20 th September, 2018 at NIOS Headquarters NOIDA and submitted report of the session.",
        "Coordinator at NIOS for Course on Child Rights developed by National Commission for Protection of Child Rights, Govt. of India.",
        "Participated and reportteuring of the session in two days 'National Seminar on RTE Act-Review' on 22 nd and 23 rd October,2018 held at NIOS Headquarters NOIDA.",
        "Member-Moderation Committee in respect of March-April, 2018 Secondary and Senior Secondary examination.",
        "Coordination for award nomination of UNESCO King Hamad Bin Isa Al-Khalifa Prize for the Use of Information and Communication Technologies (ICT) in Education.",
        "Prepared content for academic part for ALMANAC, 2019.",
        "Prepared minutes of the 19 th Meeting of the Academic Council held at NIOS HQs NOIDA."
      ],
      [
        "'Essential Training Skills: Skills for work' awarded by Scottish Qualifications Authority (SQA) and National Accreditation Board for Education and Training (NABET).",
        "Awarded UGC-NET, JRF (Education) in June, 2010, University Grant Commission, New Delhi.",
        "Awarded 'Pratibha Samman' by Akhil Bhartiye Vidhyarthi Parishad."
      ],
      [
        "Presented a paper on'Designing and Facilitating E-learning: Enhancing Emotional Intelligence of Teachers', International Conference on 'Digital Technologies in Education', February 3, 2017,Institute of Vocational Studies, GGSIP University, New Delhi.",
        "Presented a poster on 'Designing Useful Contexts, Meaningful Activities and Assessment in an Online Course: Enhancing EI Skills of Teachers',International Seminar on Skill Training Development through ODeL: Innovations, Entrepreneurship, Employment for Inclusive and Sustainable Livelihoods, March 09-11, 2017,STRIDE, Indira Gandhi National Open University,New Delhi.",
        "'Trained teachers in early childhood education: Need of the hour',Navtika Journal of Early Childhood Care and Education,Vol. VII, No. 1, April 2016, ISSN 2348-8824.",
        "Report of the seminar cum workshop on 'Values for Universal Well Being and Happiness' in Comosa Journal of Open Schooling, Vol. V, No.2, July-December, 2014. ISSN.0976-0407.",
        "'Resilience and Emotional Intelligence in Teacher Education Curriculum' in edited book 'Recent Researches in Education', KSK Publishers, Daryaganj, New Delhi, ISBN: 978-81-89983-93-2.",
        "'Emotional Intelligence: A Key construct in Positive Teacher Student relationship' Ideal Journal of Education, Vol. III (II), August, 2013, pp: 67-73.ISSN. 2277-8497.",
        "'Emotional Intelligence: A Concern in Pedagogy' CENBOSEC, CBSE Quarterly Bulletin, Vol.51, No.3, July-September, 2012."
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Development of Self Learning Material of 'Education' as a subject at senior secondary level",
            "March, 2019"
          ],
          [
            "Development of Learner Guide in Education",
            "June, 2019"
          ],
          [
            "Course Coordinator of Course 'Assessment and Evaluation' of Diploma in Open Schooling programme",
            "March, 2020"
          ],
          [
            "Web radio and community radio programmes, Standardization of marking scheme, examination duty",
            "As per the schedule"
          ]
        ]
      }
    ]
  },
  {
    "slug": "monikakadiyan",
    "image": "/images/staff/monikakadiyan.jpg",
    "name": "Dr. Monika Kadiyan",
    "role": "Academic Officer (Hindi)",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/monikakadiyan.aspx",
    "headings": [
      "पदनाम/Designation : शैक्षिक अधिकारी (हिन्दी)"
    ],
    "paragraphs": [
      "Brief Profile",
      "डॉ.मोनिका कादयान",
      "विभाग/Department : शैक्षिक विभाग",
      "फोन(कार्यालय)Off. Phone :0120-4089825",
      "ई-मेल/Email:monikakadiyan@rediffmail.com",
      "व्यक्तिगत वेबपृष्ठ/Personal Webpage :",
      "शैक्षिक योग्यता/ Qualification",
      "रुचि/विशेषज्ञता के क्षेत्र/Areas of Interest/Specialization :",
      "हिन्दी साहित्य, अनुवाद और शिक्षण",
      "अनुभव/Experience :",
      "पिछले एक वर्ष में एनआईओएस में योगदान/Contribution to NIOS in last one year:",
      "राजभाषा अनुभाग संबंधी कार्य",
      "(一) अनुवाद",
      "- विभिन् ‍ न प्रतियोगिताओं का आयोजन।",
      "- हिंदी दिवस समारोह का आयोजन",
      "- पुरस् ‍ कार वितरण समारोह का आयोजन ,",
      "- पुरस् ‍ कारों का प्रबंध।",
      "- विशेषज्ञों को आमंत्रण एवं संबंधित प्रबंध आदि।",
      "- अध् ‍ यक्ष महोदय के संदेश , प्रशस्ति पत्रों का मुद्रण।",
      "नगर राजभाषा कार्यान्वयन समिति(नराकास), नोएडा(नरकास)संबंधी कार्य",
      "(一) मानव संसाधन विकास मंत्रालय के साथ समन्वयन",
      "अगस् ‍ त, 2018 में आयोजित विश् ‍ व हिंदी सम् ‍ मेलन में एनआईओएस प्रतिनिधिमंडल के साथ हिस् ‍ सा लिया और मॉरिशस में एनआईओएस कार्यक्रमों, विज़न और मिशन का हर संभव प्रसार किया।",
      "विश् ‍ व हिंदी सम् ‍ मेलन में सहभागिता के लिए एनआईओएस की पूर्व तैयारियों में पूर्ण सहयोग दिया एवं समन् ‍ वयन किया।",
      "किए जा रहे कार्य/Assignments in Hand",
      "पूर्ण होने की तिथि/ Expected date of Completion",
      "वार्षिक रिपोर्ट 2017-18 का हिन्दी रूपांतर",
      "जनवरी 2019",
      "वार्षिक लेखा एवं लेखा परीक्षा रिपोर्ट 2017-18 का अनुवाद।",
      "अनुवाद पूर्ण। प्रूफ जांच लंबित, जनवरी 2019",
      "शैक्षिक विवरणिका का अनुवाद",
      "प्राप्ति लंबित",
      "व्यावसायिक विवरणिका का अनुवाद",
      "प्राप्ति लंबित",
      "विभिन्न समाचार पत्रों में प्रकाशित होने वाले विज्ञापनों, निविदाओं, सार्वजनिक सूचनाओं का अनुवाद",
      "तत्काल आधार पर",
      "एनआईओएस की कार्यालयी वेबसाइट",
      "निरंतर चलने वाला कार्य",
      "कार्यालय के विभिन्न आदेश, परिपत्र, भर्ती संबंधी अधिसूचनाओं का अनुवाद",
      "तत्काल आधार पर",
      "विभिन्न विभागों से प्राप्त विविध प्रकार का अनुवाद कार्य",
      "निरंतर चलने वाला कार्य",
      "अनुवादक द्वारा किए गए सारे अनुवाद कार्य की वैटिंग",
      "निरंतर चलने वाला कार्य",
      "हिन्दी तिमाही प्रगति रिपोर्ट संकलन, समेकन और मंत्रालय को प्रेषण",
      "फरवरी 2019",
      "मुख्यालय के अनुभागों/विभागों का राजभाषा निरीक्षण",
      "फरवरी, 2019",
      "प्रत् ‍ येक तिमाही में हिंदी कार्यशाला का आयोजन",
      "फरवरी, मई, अगस् ‍ त, अक् ‍ तूबर, 2019",
      "प्रत् ‍ येक तिमाही में प्राप् ‍ त हिन्दी तिमाही प्रगति रिपोर्टों की समीक्षा करके संबन्धित अनुभाग/विभाग/क्षेत्रीय केंद्र को प्रेषण",
      "फरवरी, मई, अगस् ‍ त, अक् ‍ तूबर, 2019",
      "पिछली राजभाषा कार्यान् ‍ वयन समिति (27.12.2018) के निर्णयों पर कार्रवाई",
      "मार्च, 2019",
      "वर्ष 2019 के लिए हिंदी तिमाही प्रगति रिपोर्ट राजभाषा अनुभाग में प्रेषित करने के लिए कैलेंडर जारी करना",
      "मार्च, 2019",
      "प्रत् ‍ येक तिमाही में राजभाषा कार्यान् ‍ वयन समिति की बैठक आयोजित करना",
      "मार्च, जून, सितंबर, दिसंबर, 2019",
      "प्रोत् ‍ साहन योजना 2018-19 के लिए प्रविष्टियां मंगाने हेतु कार्रवाई करना",
      "मार्च, 2019",
      "प्रोत् ‍ साहन योजना 2019-20 के लिए प्रस् ‍ ताव",
      "अप्रैल, 2019",
      "हिंदी पखवाड़ा समारोह, 2019",
      "सितंबर, 2019",
      "वार्षिक रिपोर्ट 2018-19",
      "नवंबर, 2019",
      "वार्षिक लेखा और लेखा परीक्षा रिपोर्ट",
      "दिसंबर, 2019",
      "शैक्षिक कार्य",
      "शैक्षिक विभाग की मानक कार्य प्रणाली (एसओपी)",
      "जनवरी, 2019",
      "पाठ्यक्रम के वर्गीकरण के दिशा निर्देशों में शामिल करने के लिए माध् ‍ यमिक और उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय संबंधी कार्य",
      "फरवरी, 2019",
      "माध् ‍ यमिक और उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय के लिए अनुशिक्षक अंकित मूल् ‍ यांकन कार्य",
      "अप्रैल, 2019",
      "अप्रैल-मई, 2019 और अक् ‍ तूबर-नवंबर, 2019 के लिए माध् ‍ यमिक और उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय की अंक योजनाओं का मानकीकरण",
      "मई, 2019 और अक् ‍ तूबर, 2019",
      "शिक्षार्थी पुस्तिका",
      "उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय (301) संबंधी सामग्री तैयार करना",
      "जुलाई, 2019",
      "मुक् ‍ त विद्या वाणी पर कार्यक्रम",
      "निरंतर चलने वाला कार्य"
    ],
    "lists": [
      [
        "दिल्ली विश्वविद्यालय से हिन्दी साहित्य में स्नाकोत्तर",
        "दिल् ‍ ली विश् ‍ वविद्यालय से अंग्रेजी से हिंदी और हिंदी से अंग्रेजी अनुवाद संबंधी एक वर्षिक डिप् ‍ लोमा",
        "दिल्ली विश्वविद्यालय से बी.एड.",
        "दिल्ली विश्वविद्यालय से एम.एड.",
        "दिल्ली विश्वविद्यालय से हिन्दी साहित्य में एम.फ़िल",
        "जामिया मिल्लिया इस्लामिया से \" भगवतीचरण वर्मा के उपन्यासों के स्त्री पात्रों का तुलनात्मक अध्ययन \" विषय पर पीएच.डी"
      ],
      [
        "हिन्दी साहित्य, अनुवाद और शिक्षण"
      ],
      [
        "अनुवादक के रूप में 11 वर्ष",
        "हिन्दी अधिकारी के रूप में 51/2 वर्ष",
        "शैक्षिक अधिकारी (हिन्दी)के रूप में 2 वर्ष"
      ],
      [
        "वार्षिक लेखा एवं लेखा परीक्षा रिपोर्ट 2016-17 का अनुवाद।",
        "वार्षिक रिपोर्ट 2016-17 का अनुवाद।",
        "शैक्षिक विवरणिका का अनुवाद एवं प्रूफ शोधन।",
        "व्यावसायिक विवरणिका का अनुवाद एवं प्रूफ शोधन।",
        "कार्यालय द्वारा आयोजित आयोजित संगोष्ठियों के निमंत्रण पत्र एवं प्रेस विज्ञप्तियों का अनुवाद।",
        "विभिन्न समाचार पत्रों में प्रकाशित होने वाले विज्ञापनों, सार्वजनिक सूचनाओं का अनुवाद।",
        "एनआईओएस की कार्यालयी वेबसाइट।",
        "कार्यालय के विभिन्न आदेश, परिपत्र, भर्ती संबंधी अधिसूचनाओं का अनुवाद।",
        "विभिन्न विभागों से प्राप्त विविध प्रकार का अनुवाद कार्य।",
        "अनुवादक द्वारा किए गए सारे अनुवाद कार्य की वैटिंग।"
      ],
      [
        "प्रत्येक तिमाही में राजभाषा कार्यान्वयन समिति की बैठक का आयोजन।",
        "प्रत्येक तिमाही के अंत में मुख् ‍ यालय/क्षेत्रीय केंद्रों से प्राप्त हिंदी तिमाही प्रगति रिपोर्टों को समेकित करके अध्यक्ष महोदय के अनुमोदन से मंत्रालय को प्रेषण।",
        "हर तिमाही में प्राप् ‍ त तिमाही रिपोर्टों की समीक्षा कीं ।",
        "हिंदी कार्यशालाओं का आयोजन।",
        "हिन्दी पखवाड़ा समारोह 2017 का आयोजन।"
      ],
      [
        "मुख्यालय के विभिन्न अनुभागों का निरीक्षण।",
        "हिन्दी टंकण, आशुलिपि के प्रशिक्षण संस्थान के पाठ्यक्रमों में नामांकन हेतु प्रस्ताव बनाया एवं 02 कार्मिकों को नामित कराया । इस संबंध में समस्त समन्वयन कार्य किया।"
      ],
      [
        "नगर राजभाषा कार्यान्वयन समिति (नराकास), नोएडा की बैठकों में सहभागिता की ।",
        "नराकास द्वारा आयोजित प्रतियोगिताओं में एनआईओएस से प्रतिभागियों का नामांकन, हिन्दी प्रतिभा पुरस्कार के लिए प्रविष्टियाँ भेजीं।",
        "नराकास की विभिन्न गतिविधियों के लिए अंशदान राशि भेजी ।"
      ],
      [
        "मानव संसाधन विकास मंत्रालय द्वारा अपेक्षित छ:माही रिपोर्ट का प्रेषण।",
        "मानव संसाधन विकास मंत्रालय से प्राप्त पत्रों के उत्तर देना।",
        "मंत्रालय से प्राप्त वार्षिक कार्यक्रम को कार्रवाई हेतु मुख् ‍ यालय के सभी विभागों/क्षेत्रीय कार्यालयों में अग्रेषित करना।",
        "मानव संसाधन विकास मंत्रालय की हिन्दी सलाहकार समिति की बैठकों में अध् ‍ यक्ष महोदय के साथ भाग लेना। मानव संसाधन विकास मंत्रालय , द्वारा मुख्यालय के राजभाषा निरीक्षण के समय समस्त समन्वयन किया ।",
        "मानव संसाधन विकास मंत्रालय द्वारा फरवरी 2018 में तिरुवन्तपुरम में आयोजित राजभाषा संगोष्ठी में हिस्सा लिया।",
        "क्षेत्रीय केन्द्रों में राजभाषा कार्यान्वयन समितियों के गठन के आदेश जारी करना।",
        "हिन्दी के प्रगामी प्रयोग के लिए जांच बिन्दु आदेश जारी करना।",
        "सहायक सामग्री की व्यवस्था करना।",
        "मंत्रालय, नराकास नोएडा द्वारा आयोजित कार्यशालाओं एवं प्रशिक्षण कार्यक्रमों में भाग लेना।"
      ],
      [
        "राजभाषा के प्रसार हेतु समय-समय पर कार्यालय आदेश, परिपत्र, अधिसूचनाएं आदि जारी करना।",
        "हिंदी में कामकाज को बढ़ावा देने के लिए प्रोत् ‍ साहन योजना 2018-19 प्रस् ‍ तावित की, इस बारे में परिपत्र जारी किए।",
        "पुरस्कार योजना 2017-18 के लिए पुरस् ‍ कारों के निर्धारण हेतु समिति गठित की , बैठक आयोजित कराई, पुरस्कार की सूचना एवं प्रशस्ति पत्रों का वितरण एवं अपेक्षित समन् ‍ वयन कार्य किया।",
        "डी.एल.एड. कार्यक्रम में योगदान :"
      ],
      [
        "एनआईओएस के डी.एल.एड. कार्यक्रम कें नागालैंड के राज् ‍ य समन् ‍ वयक के रूप में उत् ‍ तरदायित् ‍ व निभाया।",
        "प्रवेश, परीक्षा संबंधी विषयों पर शिक्षार्थियों के प्रश् ‍ नों के उत् ‍ तर दिए।",
        "नागालैंड राज् ‍ य के अधिकारियों के साथ समन् ‍ वयन किया।",
        "डी.एल.एड. संबं ‍ धी विभिन् ‍ न सूचनाओं, अधिसूचनाओं, पत्रों, एसएमएस के प्रारूपों, प्रेस विज्ञप्तियों का अनुवाद किया।",
        "डी.एल.एड. पाठ्यक्रम के लिए मुक् ‍ त विद्या वाणी पर प्रसारित होने वाले पीसीपी कार्यक्रमों में पाठ्यक्रम सं. 503 के लिए कार्यक्रम किए।",
        "डी.एल.एड. पाठ्यक्रम में पाठ्यक्रम सं. 503 के लिए ए-व् ‍ यू द्वारा शिक्षक प्रशिक्षकों के अभिविन् ‍ यास के लिए सहयोग दिया।",
        "डी.एल.एड. पाठ्यक्रम में पाठ्यक्रम सं. 503 के लिए एक वीडियो तैयार किया।"
      ],
      [
        "विभिन्न सम्मेलनों, समारोहों में दिये गए अतिरिक्त कार्य जैसे मंच संचालन किया।",
        "एनआईओएस उच् ‍ चाधिकारियों द्वारा सौंपे जाने वाले अन्य कार्य निष् ‍ पादित किए।"
      ]
    ],
    "tables": [
      {
        "headers": [],
        "rows": [
          [
            "किए जा रहे कार्य/Assignments in Hand",
            "पूर्ण होने की तिथि/ Expected date of Completion"
          ],
          [
            "वार्षिक रिपोर्ट 2017-18 का हिन्दी रूपांतर",
            "जनवरी 2019"
          ],
          [
            "वार्षिक लेखा एवं लेखा परीक्षा रिपोर्ट 2017-18 का अनुवाद।",
            "अनुवाद पूर्ण। प्रूफ जांच लंबित, जनवरी 2019"
          ],
          [
            "शैक्षिक विवरणिका का अनुवाद",
            "प्राप्ति लंबित"
          ],
          [
            "व्यावसायिक विवरणिका का अनुवाद",
            "प्राप्ति लंबित"
          ],
          [
            "विभिन्न समाचार पत्रों में प्रकाशित होने वाले विज्ञापनों, निविदाओं, सार्वजनिक सूचनाओं का अनुवाद",
            "तत्काल आधार पर"
          ],
          [
            "एनआईओएस की कार्यालयी वेबसाइट",
            "निरंतर चलने वाला कार्य"
          ],
          [
            "कार्यालय के विभिन्न आदेश, परिपत्र, भर्ती संबंधी अधिसूचनाओं का अनुवाद",
            "तत्काल आधार पर"
          ],
          [
            "विभिन्न विभागों से प्राप्त विविध प्रकार का अनुवाद कार्य",
            "निरंतर चलने वाला कार्य"
          ],
          [
            "अनुवादक द्वारा किए गए सारे अनुवाद कार्य की वैटिंग",
            "निरंतर चलने वाला कार्य"
          ],
          [
            "हिन्दी तिमाही प्रगति रिपोर्ट संकलन, समेकन और मंत्रालय को प्रेषण",
            "फरवरी 2019"
          ],
          [
            "मुख्यालय के अनुभागों/विभागों का राजभाषा निरीक्षण",
            "फरवरी, 2019"
          ],
          [
            "प्रत् ‍ येक तिमाही में हिंदी कार्यशाला का आयोजन",
            "फरवरी, मई, अगस् ‍ त, अक् ‍ तूबर, 2019"
          ],
          [
            "प्रत् ‍ येक तिमाही में प्राप् ‍ त हिन्दी तिमाही प्रगति रिपोर्टों की समीक्षा करके संबन्धित अनुभाग/विभाग/क्षेत्रीय केंद्र को प्रेषण",
            "फरवरी, मई, अगस् ‍ त, अक् ‍ तूबर, 2019"
          ],
          [
            "पिछली राजभाषा कार्यान् ‍ वयन समिति (27.12.2018) के निर्णयों पर कार्रवाई",
            "मार्च, 2019"
          ],
          [
            "वर्ष 2019 के लिए हिंदी तिमाही प्रगति रिपोर्ट राजभाषा अनुभाग में प्रेषित करने के लिए कैलेंडर जारी करना",
            "मार्च, 2019"
          ],
          [
            "प्रत् ‍ येक तिमाही में राजभाषा कार्यान् ‍ वयन समिति की बैठक आयोजित करना",
            "मार्च, जून, सितंबर, दिसंबर, 2019"
          ],
          [
            "प्रोत् ‍ साहन योजना 2018-19 के लिए प्रविष्टियां मंगाने हेतु कार्रवाई करना",
            "मार्च, 2019"
          ],
          [
            "प्रोत् ‍ साहन योजना 2019-20 के लिए प्रस् ‍ ताव",
            "अप्रैल, 2019"
          ],
          [
            "हिंदी पखवाड़ा समारोह, 2019",
            "सितंबर, 2019"
          ],
          [
            "वार्षिक रिपोर्ट 2018-19",
            "नवंबर, 2019"
          ],
          [
            "वार्षिक लेखा और लेखा परीक्षा रिपोर्ट",
            "दिसंबर, 2019"
          ],
          [
            "शैक्षिक कार्य"
          ],
          [
            "शैक्षिक विभाग की मानक कार्य प्रणाली (एसओपी)",
            "जनवरी, 2019"
          ],
          [
            "पाठ्यक्रम के वर्गीकरण के दिशा निर्देशों में शामिल करने के लिए माध् ‍ यमिक और उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय संबंधी कार्य",
            "फरवरी, 2019"
          ],
          [
            "माध् ‍ यमिक और उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय के लिए अनुशिक्षक अंकित मूल् ‍ यांकन कार्य",
            "अप्रैल, 2019"
          ],
          [
            "अप्रैल-मई, 2019 और अक् ‍ तूबर-नवंबर, 2019 के लिए माध् ‍ यमिक और उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय की अंक योजनाओं का मानकीकरण",
            "मई, 2019 और अक् ‍ तूबर, 2019"
          ],
          [
            "शिक्षार्थी पुस्तिका उच् ‍ चतर माध् ‍ यमिक स् ‍ तर पर हिंदी विषय (301) संबंधी सामग्री तैयार करना",
            "जुलाई, 2019"
          ],
          [
            "मुक् ‍ त विद्या वाणी पर कार्यक्रम",
            "निरंतर चलने वाला कार्य"
          ]
        ]
      }
    ]
  },
  {
    "slug": "anshulkharbanda",
    "image": "/images/staff/anshulkharbanda.jpg",
    "name": "Anshul Kharbanda",
    "role": "Academic Officer (Accountancy) & Coordinator External Relations",
    "department": "Academic Department",
    "sourceUrl": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic/anshulkharbanda.aspx",
    "headings": [
      "Qualification",
      "Areas of Interest/Specialization",
      "Experience",
      "Contribution to NIOS in last one year",
      "Ms. Anshul Kharbanda",
      "Designation : Academic Officer (Accountancy) & Coordinator External Relations",
      "Department : Academic"
    ],
    "paragraphs": [
      "Brief Profile",
      "Office Phone : 0120-4626944",
      "E-mail : aonios17acc@gmail.com,",
      "Personal Webpage : https://comosaconnect.org/chapter-chair-asia/",
      "Conducted three day workshop on Need analysis, critical analysis/cost-benefit analysis and preparing the project proposal for Gender Green Teacher (GGT) Programme 18 th to 20 th September, 2018",
      "Development of TMA, Standardisation of Marking Scheme, Web Radio, Flying Squad duty etc",
      "As per the schedule",
      "Development of Question Bank in Accountancy at Secondary level for On Demand Examination",
      "January 2019",
      "Bifurcation of syllabus in Accountancy and Business Studies at Senior Secondary level to reduce the curriculum load of learners",
      "February 2019",
      "Development of e-content (all four quadrants) for MOOCs at SWAYAM platform in Accountancy and Business Studies at Senior Secondary level",
      "March 2019",
      "Development of Leaner guide for Accountancy and Business Studies at Secondary and Senior Secondary level",
      "June 2019",
      "Development of a new course on Entrepreneurship at Secondary level",
      "August 2019",
      "Coordinator for Peer-to-peer Quality Assurance Audit between NIOS and Open School, Bangladesh Open University (BOU).",
      "June 2019",
      "Coordinating for Open Schooling Conference prior to PCF-9",
      "December 2019",
      "Gender Mainstreaming workshop and development of gender policy for Sri Lanka Open School",
      "July 2019",
      "Gender Green Teacher Project",
      "January 2020",
      "COMOSA Chair: Asia",
      "March 2020",
      "Diploma in Open Schooling Programme",
      "December 2020",
      "Gender Sensitisation Project followed by a Gender Audit",
      "March 2020"
    ],
    "lists": [
      [
        "M.Com, B.Ed."
      ],
      [
        "Ms. Anshul Kharbanda works as an Academic Officer and External Relations Coordinator in National Institute of Open Schooling. She is a Post Graduate in Commerce and a trained teacher.",
        "She holds the Chair of the Asian Region of COMOSA.",
        "She is the team leader for Gender-Green Teacher (GGT) Programme, training teachers on issues relating to gender and environment.",
        "She is coordinating for Gender Sensitization Project at NIOS and Peer-to Peer Quality Assurance Audit between NIOS and BOU-OS."
      ],
      [
        "Ms. Anshul has worked in various C.B.S.E and I.C.S.E. Schools in different parts of the country and has 10 years of work experience as a teacher.",
        "During her recent visit to Commonwealth of Learning from January-March, 2018 for a study tour she learnt about Open Innovative Schooling model, Theory of Change, Research Based Management, Technology Enabled Learning, Teacher Education, Girls Inspire and Gender Mainstreaming. She also completed a Gender Mainstreaming course at COL. She was exposed to the development of ODL Policy in Vanuatu and surveys for skills video impact assessment developed by Emilu Digital Media with the support of COL.",
        "She is trained in applying the Institutional Gender Scorecard for Gender mainstreaming developed by COL.",
        "She has also led the team for the British Council International School Award (ISA) for fostering team building, innovation and project management.",
        "She served the Commonwealth Educational Media Centre for Asia (CEMCA) as an Intern from 27 March 2017 to 1 April 2017. During the period of her internship, she was given complete exposure to the working environment of CEMCA, which is regional unit of Commonwealth of Learning, Canada.",
        "She participated in Refresher Programme on ICT in ODL for the Teachers and Academics in IGNOU organised by STRIDE from April 6 th 28 th April, 2017.",
        "She participated in 27 th Orientation Programme from 22 nd May-19 th June 2017 organised by UGC-HRDC, Bhagat Phool Singh Mahila Vishvidyalaya, Khanpur Kalan, Sonipat, Haryana."
      ],
      [
        "Enhanced membership on the COMOSA website, providing news from the regions stimulating participation of members on COMOSA-Connect and further improving the COMOSA -Connect website www.comosaconnect.org as a COMOSA Chapter Chair for Asia.",
        "Provided insight and expertise and conducted the workshop from 27 th to 29 th May 2018 on Gender Mainstreaming and development of Gender policy for Open School, Bangladesh Open University (OS-BOU).",
        "Participated as the core member of the NIOS External Quality Review Team at OS-BOU and conducted External quality Review of OS-BOU from 1 st to 5 th August, 2018.",
        "Attended World Hindi Conference at Pailles, Mauritius from 18 th - 20 th August, 2018. Represented NIOS in exhibiting NIOS study material and other documents at and explored the possibility of opening a Study Centre in Mauritius.",
        "Represented NIOS at Invitation Programme for teachers from India 2018 in Japan from 7 th to 14 th October, 2018 organised by Asia-Pacific Cultural Centre for UNESCO (ACCU) in close cooperation with MHRD, Centre for Environment Education (CEE) and Ministry of Education, Culture, Sports, Science and Technology of Japan (MEXT). She explored the potential for promotion of open schooling to provide courses on Yoga, Vedic Mathematics and Elderly Care in Japan.",
        "Conducted three day workshop on Need analysis, critical analysis/cost-benefit analysis and preparing the project proposal for Gender Green Teacher (GGT) Programme 18 th to 20 th September, 2018",
        "Coordinate for Foreign visits to NIOS",
        "Delegation from Finland visited NIOS Headquarters on 8 th May, 2018 to learn about the ICT interventions of NIOS. Presentation by Mr. Santeri Koivisto, TeacherGaming co-founder and CEO about how TeacherGaming Desk works on 28th August, 2018. Heads of Muslim Minority Managed Senior Secondary Schools as a part of their training in NIEPA visited for a Study visit on August 30, 2018 to gain firsthand experience of the innovative programmes at NIOS. Interactive session on online pedagogy with Ms. Deborah Brown on 26 th September, 2018. Visit of Dr. Balasubramanian, Vice-President, Commonwealth of Learning (COL) on 7 th December, 2018 for a discussion on Gender Green Teacher (GGT) Programme and an interactive session with the Academic and Vocational faculty.",
        "Preparation of Question Bank for Accountancy (224) at Secondary level",
        "Conduct Mukta Vidya Vani Programmes for -",
        "Accountancy at Secondary (224) and Senior Secondary (320) levels Business Studies at Secondary (215) and Senior Secondary (319) levels Diploma in Elementary Education (D.El.Ed.)",
        "Development and translation of TMA for",
        "Accountancy at Secondary (224) and Senior Secondary (320) levels Business Studies at Secondary (215) and Senior Secondary (319) levels",
        "Standardization of Marking Scheme for",
        "Accountancy at Secondary (224) and Senior Secondary (320) level Business Studies at Secondary (215) and Senior Secondary (319) level",
        "Development of Video programmes for SWAYAM Prabha Channel in Accountancy (320) & Business Studies (319) at Sr. Sec. Level",
        "Development of e-content for MOOCs Accountancy (320) & B. Studies (319) at Senior Secondary level",
        "Member of 'Gender Sensitisation and Internal Complaints Committee' as per the provisions of Section 4 of Gazette Notification regarding Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 dated 21st September 2013",
        "Member of the Academic Council Meeting held on 2nd November, 2018",
        "Member of the Core Committee for Parliamentary questions to MHRD, Government of India to ensure prompt, complete and timely information",
        "Coordinator for Tejaswini Project: A project of World Bank Government of Jharkhand for Socioeconomic Empowerment of Adolescent Girls and Young Women (AGYW)",
        "Coordinator for Diploma in Elementary Education (D.El.Ed) Programme for Andaman & Nicobar Islands",
        "Coordination for award nominations such as Skoch Award, Naari Shakti Puruskar etc.",
        "Coordination and Schedule preparation of Video development for MOOCs at Senior Secondary Level",
        "Participated in National Seminar on Right to Education, Act 2009-Review on 22nd = 23 October 2018 at NIOS Hq, Noida and report presented",
        "Deputed on Flying Squad Duty to monitor the conduct of Secondary, Senior Secondary and D.El.Ed. Examination",
        "Development of advocacy materials for different initiatives of NIOS at national and international levels",
        "Coordinated for Academic Council Meeting held on 2nd November, 2018",
        "Coordination and Compilation of the Work Status of the Academic faculty"
      ],
      [
        "Delegation from Finland visited NIOS Headquarters on 8 th May, 2018 to learn about the ICT interventions of NIOS.",
        "Presentation by Mr. Santeri Koivisto, TeacherGaming co-founder and CEO about how TeacherGaming Desk works on 28th August, 2018.",
        "Heads of Muslim Minority Managed Senior Secondary Schools as a part of their training in NIEPA visited for a Study visit on August 30, 2018 to gain firsthand experience of the innovative programmes at NIOS.",
        "Interactive session on online pedagogy with Ms. Deborah Brown on 26 th September, 2018.",
        "Visit of Dr. Balasubramanian, Vice-President, Commonwealth of Learning (COL) on 7 th December, 2018 for a discussion on Gender Green Teacher (GGT) Programme and an interactive session with the Academic and Vocational faculty."
      ],
      [
        "Accountancy at Secondary (224) and Senior Secondary (320) levels",
        "Business Studies at Secondary (215) and Senior Secondary (319) levels",
        "Diploma in Elementary Education (D.El.Ed.)"
      ],
      [
        "Accountancy at Secondary (224) and Senior Secondary (320) levels",
        "Business Studies at Secondary (215) and Senior Secondary (319) levels"
      ],
      [
        "Accountancy at Secondary (224) and Senior Secondary (320) level",
        "Business Studies at Secondary (215) and Senior Secondary (319) level"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Assignments in Hand",
          "Expected date of Completion"
        ],
        "rows": [
          [
            "Development of TMA, Standardisation of Marking Scheme, Web Radio, Flying Squad duty etc",
            "As per the schedule"
          ],
          [
            "Development of Question Bank in Accountancy at Secondary level for On Demand Examination",
            "January 2019"
          ],
          [
            "Bifurcation of syllabus in Accountancy and Business Studies at Senior Secondary level to reduce the curriculum load of learners",
            "February 2019"
          ],
          [
            "Development of e-content (all four quadrants) for MOOCs at SWAYAM platform in Accountancy and Business Studies at Senior Secondary level",
            "March 2019"
          ],
          [
            "Development of Leaner guide for Accountancy and Business Studies at Secondary and Senior Secondary level",
            "June 2019"
          ],
          [
            "Development of a new course on Entrepreneurship at Secondary level",
            "August 2019"
          ],
          [
            "Coordinator for Peer-to-peer Quality Assurance Audit between NIOS and Open School, Bangladesh Open University (BOU).",
            "June 2019"
          ],
          [
            "Coordinating for Open Schooling Conference prior to PCF-9",
            "December 2019"
          ],
          [
            "Gender Mainstreaming workshop and development of gender policy for Sri Lanka Open School",
            "July 2019"
          ],
          [
            "Gender Green Teacher Project",
            "January 2020"
          ],
          [
            "COMOSA Chair: Asia",
            "March 2020"
          ],
          [
            "Diploma in Open Schooling Programme",
            "December 2020"
          ],
          [
            "Gender Sensitisation Project followed by a Gender Audit",
            "March 2020"
          ]
        ]
      }
    ]
  }
];
