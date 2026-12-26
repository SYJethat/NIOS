export interface AboutTable {
  headers: string[];
  rows: string[][];
}

export interface AboutLink {
  label: string;
  href: string;
  isLocalPdf: boolean;
}

export interface AboutSubPageData {
  slug: string;
  title: string;
  headings: string[];
  paragraphs: string[];
  lists: string[][];
  tables: AboutTable[];
  links: AboutLink[];
}

export const ABOUT_SUBPAGES: AboutSubPageData[] = [
  {
    "slug": "committees",
    "title": "Committees",
    "headings": [
      "Committees",
      "Notification",
      "Archive"
    ],
    "paragraphs": [],
    "lists": [
      [
        "The Members of the Executive Board of NOS Society",
        "Re-constitute of Finance Committee of NOS Society",
        "Members of the Media Advisory Committee of the NOSS (7 KB) (Updated on 08.11.2018)",
        "List of Members of the Academic Council of the National Open School Society (65 KB)",
        "Constitution of Evaluation Committee",
        "Departmental Advisory Committee",
        "The Building and Works Committee of NIOS",
        "Notification 42/2021 dt. Nov,2021 regarding Sexual Harassment of Women at Workplace (Prevention, Prohibition and redressal) Act, 2013 and formation of a c ommittee for \" Gender Sensitization and Internal Complaint\".",
        "Notification-52/2022 dt. 24/11/2022 regarding reconstituition of Acreditation Advisory Committee (AAC).",
        "Notification 13/2024 dt. 27/11/2024 regarding constituition of a committee for redressal of internal complaints of sexual harrassment of women at workplace."
      ],
      [
        "Notification 42/2021 dt. Nov,2021 regarding Sexual Harassment of Women at Workplace (Prevention, Prohibition and redressal) Act, 2013 and formation of a c ommittee for \" Gender Sensitization and Internal Complaint\".",
        "Notification 25/2018 dt 26.09.2018 regarding Sexual Harassment of Women at Workplace (Prevention, Prohibition and redressal)Act, 2013"
      ],
      [
        "Re-constituted of Accreditation Advisory Committee"
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "The Members of the Executive Board of NOS Society",
        "href": "/documents/about/eb_members_litst_31_05_2021.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Re-constitute of Finance Committee of NOS Society",
        "href": "/documents/about/financ_committee_07042022.pdf",
        "isLocalPdf": true
      },
      {
        "label": "The Members of the General Body of NOS Society",
        "href": "https://www.nios.ac.in/media/documents/committee/List_of_General_Body_31_05_2021.pdf",
        "isLocalPdf": false
      },
      {
        "label": "The Members of the Finance Committee of NOS Society",
        "href": "https://www.nios.ac.in/media/documents/committee/FC_member_list_31_05_2021.pdf",
        "isLocalPdf": false
      },
      {
        "label": "Members of the Media Advisory Committee of the NOSS (7 KB) (Updated on 08.11.2018)",
        "href": "/documents/about/mediaadvisorycommittee_08112018.pdf",
        "isLocalPdf": true
      },
      {
        "label": "List of Members of the Academic Council of the National Open School Society (65 KB)",
        "href": "https://www.nios.ac.in/media/documents/acadcouncil18032010.pdf",
        "isLocalPdf": false
      },
      {
        "label": "Constitution of Evaluation Committee",
        "href": "/documents/about/evaluation_committee.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Departmental Advisory Committee",
        "href": "https://www.nios.ac.in/departmentsunits/vocational-education/departmental-advisory-committee.aspx",
        "isLocalPdf": false
      },
      {
        "label": "The Building and Works Committee of NIOS",
        "href": "/documents/about/the_building_work_committee.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Notification 42/2021 dt. Nov,2021 regarding Sexual Harassment of Women at Workplace (Prevention, Prohibition and redressal) Act, 2013 and formation of a c ommittee for \" Gender Sensitization and Internal Complaint\".",
        "href": "/documents/about/notification-16-2023.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Notification-52/2022 dt. 24/11/2022 regarding reconstituition of Acreditation Advisory Committee (AAC).",
        "href": "/documents/about/notification-52_24112022.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Notification 13/2024 dt. 27/11/2024 regarding constituition of a committee for redressal of internal complaints of sexual harrassment of women at workplace.",
        "href": "/documents/about/notification-13-2024.pdf",
        "isLocalPdf": true
      },
      {
        "label": "The Members of the Executive Board of NOS Society",
        "href": "https://www.nios.ac.in/media/documents/committee/EB_NOSSociety.pdf",
        "isLocalPdf": false
      },
      {
        "label": "The Members of the General Body of NOS Society",
        "href": "https://www.nios.ac.in/media/documents/committee/GB_NOSSociety.pdf",
        "isLocalPdf": false
      },
      {
        "label": "Members of the Finance Committee of the NOSS (33 KB) (Updated on 20.02.2019)",
        "href": "/documents/about/notification_15_2019.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Members of the General Body of the NOSS (17 KB) (Updated on 19.03.2018)",
        "href": "/documents/about/gb_19_03_2019.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Members of the Executive Board of the NOSS (13 KB) (Updated on 29.10.2018)",
        "href": "https://www.nios.ac.in/media/documents/committee/EB_List_(updated_29_10_2018).pdf",
        "isLocalPdf": false
      },
      {
        "label": "Members of the General Body of the NOSS (17 KB) (Updated on 29.10.2018)",
        "href": "https://www.nios.ac.in/media/documents/committee/GB_Members_List_(29_10_2018).pdf",
        "isLocalPdf": false
      },
      {
        "label": "Members of the Finance Committee of the NOSS (33 KB) (Updated on 29.10.2018)",
        "href": "https://www.nios.ac.in/media/documents/committee/FC%20_List_(updated_29_10_2018).pdf",
        "isLocalPdf": false
      },
      {
        "label": "Notification 37/2019 dt. 04 November 2019 regarding Reconstitution of the General Body of the National Open School Society (NOSS)",
        "href": "https://www.nios.ac.in/media/documents/committee/GB_Members_list_updated_05112019.pdf",
        "isLocalPdf": false
      },
      {
        "label": "Notification 18/2019 dt 14 March 2019 regarding the re-constitute General Body of NOS Society",
        "href": "/documents/about/gb_19_03_2019.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Notification 25/2018 dt 26.09.2018 regarding Sexual Harassment of Women at Workplace (Prevention, Prohibition and redressal)Act, 2013",
        "href": "/documents/about/notification_25_2018_gender_committee_1.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Re-constituted of Accreditation Advisory Committee",
        "href": "/documents/about/accreditation_advisory_committee.pdf",
        "isLocalPdf": true
      }
    ]
  },
  {
    "slug": "ex-chairpersons",
    "title": "List of Chairpersons (Latest First)",
    "headings": [
      "NATIONAL INSTITUTE OF OPEN SCHOOLING",
      "Chairpersons of NIOS"
    ],
    "paragraphs": [
      "An Autonomous Institution under the Department of School Education & Literacy, Ministry of Education (MoE), Government of India."
    ],
    "lists": [],
    "tables": [
      {
        "headers": [
          "S.No",
          "Name",
          "From",
          "To"
        ],
        "rows": [
          [
            "1",
            "Prof. Akhilesh Mishra",
            "22-07-2025",
            "Till date"
          ],
          [
            "2",
            "Prof. Pankaj Arora",
            "25-10-2024",
            "To be updated"
          ],
          [
            "3",
            "Prof. Saroj Sharma",
            "22-12-2020",
            "23-10-2024"
          ],
          [
            "4",
            "Prof. C.B. Sharma",
            "29-04-2015",
            "28-04-2020"
          ],
          [
            "5",
            "Dr. Sitansu S. Jena",
            "04-09-2009",
            "03-09-2014"
          ],
          [
            "6",
            "Shri M.C. Pant",
            "17-05-2004",
            "27-03-2009"
          ],
          [
            "7",
            "Prof. N.K. Ambasht",
            "24-05-1999",
            "31-07-2003"
          ],
          [
            "8",
            "Prof. Mohan B. Menon",
            "23-05-1996",
            "23-05-1999"
          ],
          [
            "9",
            "Prof. M. Mukhopadhyay",
            "29-01-1993",
            "28-01-1996"
          ],
          [
            "10",
            "Fr. T.V. Kunnunkal",
            "24-11-1989",
            "23-11-1992"
          ]
        ]
      }
    ],
    "links": []
  },
  {
    "slug": "staff-list",
    "title": "Staff List",
    "headings": [
      "Staff List"
    ],
    "paragraphs": [],
    "lists": [
      [
        "NIOS Staff List (Last updated- 01/12/2026).",
        "Brief Profile of Academic Staff",
        "NIOS Staff Contact Details with Telephone and email ID"
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "NIOS Staff List (Last updated- 01/12/2026).",
        "href": "https://www.nios.ac.in/media/documents/notification/nios_staff_list.html",
        "isLocalPdf": false
      },
      {
        "label": "Staff List (62.00 KB)",
        "href": "https://www.nios.ac.in/media/documents/Staff_list_May_20191.pdf",
        "isLocalPdf": false
      },
      {
        "label": "Brief Profile of Academic Staff",
        "href": "https://www.nios.ac.in/about-us/staff-list/brief-profile-academic.aspx",
        "isLocalPdf": false
      }
    ]
  },
  {
    "slug": "publication",
    "title": "Publications",
    "headings": [
      "Publications",
      "Related with Academic",
      "Related with Administration/Accounts",
      "Related with Student support Services",
      "General",
      "Annual Reports",
      "Annual Accounts and Audit Report"
    ],
    "paragraphs": [],
    "lists": [
      [
        "Open Learning January-June - 2013 - An Awareness Magazine for the NIOS Learners (7.89 MB)",
        "Open Learning July-December - 2012 - An Awareness Magazine for the NIOS Learners (7.14 MB)",
        "Open Learning Jan-June - 2012 - An Awareness Magazine for the NIOS Learners (19.14 MB)",
        "Open Learning July-December - 2011 - An Awareness Magazine for the NIOS Learners (14.08 MB)",
        "Open Learning Jan-June -2011 - An Awareness Magazine for the NIOS Learners (16.13 MB)",
        "Open Learning July-December -2010 - An Awareness Magazine for the NIOS Learners (12.8 MB)",
        "Open Learning Jan-June -2010 - An Awareness Magazine for the NIOS Learners (12.7 MB)"
      ],
      [
        "Prospectus (Academic and Vocational)"
      ],
      [
        "NIOS Profile 2022 in English (47.8 MB)",
        "NIOS Profile 2017 in English (62.26 MB)",
        "NIOS Profile 2017 in Hindi (62.56 MB)",
        "NIOS - A Profile 2014(17.76 MB)",
        "COMOSA Journal of Open Schooling - Vol IV, No 1, January-June 2013 (588 KB)",
        "NIOS - A Profile 2013(16.2 MB)",
        "COMOSA Journal of Open Schooling - Vol III, No 2, July-December 2012 (1.07 MB)",
        "NIOS - A Profile 2012(16.9 MB)",
        "COMOSA Journal of Open Schooling - Vol III, No 1, January-June 2012 (261 KB)",
        "COMOSA Journal of Open Schooling - Vol II, No 2, July-December 2011 (3.58 MB)",
        "COMOSA Journal of Open Schooling - Vol II, No 1, Jan-June 2011 (260 KB)",
        "NIOS - A Profile 2011(7.96 MB)",
        "COMOSA Journal of Open Schooling - Vol I, No 1, July-December 2010 (470 KB)",
        "NIOS : The Way Forward (238 KB)",
        "News Bulletin"
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "Open Learning January-June - 2013 - An Awareness Magazine for the NIOS Learners (7.89 MB)",
        "href": "/documents/about/open_learning_magazine_jan-june_2013.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Open Learning July-December - 2012 - An Awareness Magazine for the NIOS Learners (7.14 MB)",
        "href": "/documents/about/open_learning_july-dec_2012.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Open Learning Jan-June - 2012 - An Awareness Magazine for the NIOS Learners (19.14 MB)",
        "href": "/documents/about/open_learning_jan-jun_2012.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Open Learning July-December - 2011 - An Awareness Magazine for the NIOS Learners (14.08 MB)",
        "href": "/documents/about/open_learning_jul-dec_2011.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Open Learning Jan-June -2011 - An Awareness Magazine for the NIOS Learners (16.13 MB)",
        "href": "/documents/about/open_learning_january-june_2011_final_pages.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Open Learning July-December -2010 - An Awareness Magazine for the NIOS Learners (12.8 MB)",
        "href": "/documents/about/open_learning_july-december2010_final.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Open Learning Jan-June -2010 - An Awareness Magazine for the NIOS Learners (12.7 MB)",
        "href": "/documents/about/open_learningjan2010.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Annual Reports",
        "href": "https://www.nios.ac.in/departmentsunits/administration.aspx#a1",
        "isLocalPdf": false
      },
      {
        "label": "2017-18",
        "href": "https://www.nios.ac.in/media/documents/annual_reports/FINAL_ANNUAL_REPORT-2017-18_website-min.pdf",
        "isLocalPdf": false
      },
      {
        "label": "2016-17",
        "href": "https://www.nios.ac.in/media/documents/annual_reports/FINAL_ANNUAL_REPORT-2016-17_Website.pdf",
        "isLocalPdf": false
      },
      {
        "label": "2015-16",
        "href": "https://www.nios.ac.in/media/documents/annual_reports/FINAL_ANNUAL_REPORT-2015-16_Website.pdf",
        "isLocalPdf": false
      },
      {
        "label": "2014-15 (22.8 MB)",
        "href": "/documents/about/annualreport201415.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2013-14 (22.8 MB)",
        "href": "/documents/about/annualreport201314.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2012-13 (39.8 MB)",
        "href": "/documents/about/ar201213.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2011-12 (20.2 MB)",
        "href": "/documents/about/ar201112.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2010-11 (4.93 MB)",
        "href": "/documents/about/ar201011.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2009-10 (16.6 MB)",
        "href": "/documents/about/ar200910.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2008-09 (1.76 MB)",
        "href": "/documents/about/ar200809.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2007-08 (1.40 MB)",
        "href": "/documents/about/ar200708.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Annual Reports of 2006-07 2006-07",
        "href": "https://www.nios.ac.in/departmentsunits/administration/annual-report-2006-07.aspx",
        "isLocalPdf": false
      },
      {
        "label": "Annual Reports of 2005-06 2005-06",
        "href": "https://www.nios.ac.in/departmentsunits/administration/annual-report-2005-06.aspx",
        "isLocalPdf": false
      },
      {
        "label": "Annual Accounts and Audit Report",
        "href": "https://www.nios.ac.in/departmentsunits/administration.aspx#a2",
        "isLocalPdf": false
      },
      {
        "label": "2014-15 (282 KB)",
        "href": "/documents/about/annualaccount201415.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2013-14 (252 KB)",
        "href": "/documents/about/annualaccount201314.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2012-13 (236 KB)",
        "href": "/documents/about/annualaccount201213.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2011-12 (232 KB)",
        "href": "/documents/about/annualaccount201112.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2009-10 (207 KB)",
        "href": "https://www.nios.ac.in/media/documents/Annual%20Account%202009-10.pdf",
        "isLocalPdf": false
      },
      {
        "label": "2008-09 (170 KB)",
        "href": "/documents/about/an-ac-h-08-09.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2007-08 (158 KB)",
        "href": "/documents/about/an-ac-h-07-08.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2006-07 (160 KB)",
        "href": "/documents/about/an-ac-h-06-07.pdf",
        "isLocalPdf": true
      },
      {
        "label": "2005-06 (133 KB)",
        "href": "/documents/about/an-ac-h-05-06.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Prospectus (Academic and Vocational)",
        "href": "https://www.nios.ac.in/student-information-section/prospectus.aspx",
        "isLocalPdf": false
      },
      {
        "label": "NIOS Profile 2022 in English (47.8 MB)",
        "href": "/documents/about/nios_profile_final_eng_2022.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS Profile 2017 in English (62.26 MB)",
        "href": "https://www.nios.ac.in/media/documents/NIOS PROFILE FINAL_Curve_English.pdf",
        "isLocalPdf": false
      },
      {
        "label": "NIOS Profile 2017 in Hindi (62.56 MB)",
        "href": "/documents/about/nios_profile_fina_-_hindi__20-03-2017__curve.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS - A Profile 2014(17.76 MB)",
        "href": "/documents/about/profile_2014_website.pdf",
        "isLocalPdf": true
      },
      {
        "label": "COMOSA Journal of Open Schooling - Vol IV, No 1, January-June 2013 (588 KB)",
        "href": "/documents/about/jan_-june_2013.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS - A Profile 2013(16.2 MB)",
        "href": "/documents/about/profile_2013.pdf",
        "isLocalPdf": true
      },
      {
        "label": "COMOSA Journal of Open Schooling - Vol III, No 2, July-December 2012 (1.07 MB)",
        "href": "/documents/about/july-dec_2012.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS - A Profile 2012(16.9 MB)",
        "href": "/documents/about/nios-a-profile-2012.pdf",
        "isLocalPdf": true
      },
      {
        "label": "COMOSA Journal of Open Schooling - Vol III, No 1, January-June 2012 (261 KB)",
        "href": "/documents/about/jan-june2012.pdf",
        "isLocalPdf": true
      },
      {
        "label": "COMOSA Journal of Open Schooling - Vol II, No 2, July-December 2011 (3.58 MB)",
        "href": "/documents/about/july-dec2011.pdf",
        "isLocalPdf": true
      },
      {
        "label": "COMOSA Journal of Open Schooling - Vol II, No 1, Jan-June 2011 (260 KB)",
        "href": "/documents/about/jan_june2011.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS - A Profile 2011(7.96 MB)",
        "href": "/documents/about/nios-a-profile-2011.pdf",
        "isLocalPdf": true
      },
      {
        "label": "COMOSA Journal of Open Schooling - Vol I, No 1, July-December 2010 (470 KB)",
        "href": "/documents/about/july_dec2010.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS : The Way Forward (238 KB)",
        "href": "/documents/about/nioswayforeward.pdf",
        "isLocalPdf": true
      },
      {
        "label": "News Bulletin",
        "href": "https://www.nios.ac.in/news-and-events/latest-news.aspx#a4",
        "isLocalPdf": false
      }
    ]
  },
  {
    "slug": "at-a-glance",
    "title": "National Institute of Open Schooling (NIOS): Precise Information",
    "headings": [
      "National Institute of Open Schooling (NIOS): Precise Information",
      "Setting up of NIOS",
      "Regional Centres",
      "Number of Study Centres",
      "Contact us",
      "Enrolment",
      "Courses Offered",
      "Highlights and flexibilities",
      "Study Materials",
      "Mediums of Instruction",
      "Sanctioned Staff strength: 394",
      "Budget (2013-2014)",
      "Certification",
      "National Consortium for Open Schooling",
      "Commonwealth Open Schooling Association (COMOSA)"
    ],
    "paragraphs": [
      "Allahabad, Bhopal, Chandigarh, Delhi, Guwahati, Hyderabad, Jaipur, Kolkata, Kochi, Patna, Pune, Dehradun, Bhubaneswar, Bengaluru, Gandhinagar, Raipur, Chennai, Ranchi, Dhramshala, Vishakapatnam, Sikkim (Gangtok), Amethi (Sub Regional Centre as Darbhanga,Kota)",
      "The Study Centres are known as Accredited Institutions (AIs) for Academic Courses, Accredited Vocational Institutions (AVIs) for Vocational Education Courses and Accredited Agencies (AAs) for Open Basic Education (OBE) courses.",
      "Total No. of learners certified since 1991(Sec.+ Sr.Sec. +Voc)= 3324797",
      "Total No. of learners certified under OBE = 487717",
      "Click here to know more about NCOS",
      "Website: www.nios.ac.in Learner Support Centre: All Information at one call - User friendly Learner Support Centre JUST DIAL 1800 180 9393 (Toll Free) for the following:"
    ],
    "lists": [
      [
        "Started as a project on \"Open Schooling\" under the Central Board of Secondary Education (CBSE) in 1979.",
        "Established in 1989 as the National Open School (NOS) by the Govt. of India, Ministry of Education (MOE) . In 1990, the Govt. of India through a Gazette notification vested NOS with the authority to examine and certify learners registered with it up to Pre-Degree level Courses.",
        "Re-christened as the National Institute of Open Schooling (NIOS) in July 2002."
      ],
      [
        "Academic (AIs) : 3530 including 26 AI in U.A.E, Nepal, Kuwait, Qatar,Muscat and Kingdom of Bahrain",
        "Vocational (AVIs) : 1379",
        "Open Basic Education (OBE) (AAs) : 1313"
      ],
      [
        "Secondary - 46% Senior Seconadry - 49% Vocational - 5%",
        "NIOS is the largest Open Schooling System in the world.",
        "Admission in NIOS is 100% Online for Sec. (10th), Sr.Sec. (12th), Round the year with cut off Dates"
      ],
      [
        "Open Basic Education (OBE) (A level, B level, C level equivalent to Class III, V, VIII respectively of formal Education) courses are offered through Accredited Agencies (AAs).",
        "Secondary - leading to Secondary School Certificate.",
        "Sr. Secondary - leading to Senior Secondary School Certificate.",
        "Open Vocational Education.",
        "Life Enrichment Programmes."
      ],
      [
        "Freedom to choose subjects; continuous assessment through Tutor Marked Assignments (TMA).",
        "Facility of On Line Registration for Admission and Examination Credit accumulation facility;",
        "9 chances in 5 Years to complete a course;",
        "Provision of Re-admission after 5 years.",
        "Learning support through Personal Contact Programme (PCP);",
        "Transfer of credits (up to 2 subject) from some other Boards.",
        "Media Programmes are telecast and broadcast."
      ],
      [
        "Printed Self Instructional study materials supported by Audio- Video programmes. A half yearly Magazine \"Open Learning\" is also provided to the learners."
      ],
      [
        "Hindi, English, Urdu, Marathi, Telugu, Gujarati and Malayalam mediums at Secondary stage.",
        "Hindi, English, Urdu mediums at Sr. Secondary stage.",
        "Freedom to write reply in any schedule language."
      ],
      [
        "Plan NIL",
        "Non-Plan Rs. 135.14 Crore"
      ],
      [
        "Conducts examination twice a year in Apr-May and Oct-Nov.",
        "On-Demand Examination at Secondary & Sr. Secondary level at the NIOS, Headquarter and its Regional Centre"
      ],
      [
        "NIOS provides Professional support to States to set up and develop State Open Schools particularly with Regional Mediums. The secretariat of NCOS in located in NIOS.",
        "State Open Schools (SOSs) have been set up in 17 states viz., Rajasthan, Andhra Pradesh, Madhya Pradesh, Punjab, Tamil Nadu, West Bengal, Haryana, Karnataka, Kerala,Jammu &Kashmir, Uttar Pradesh, Assam, Chhattisgarh, Delhi, Himachal Pradesh, Gujarat and Bihar."
      ],
      [
        "From 9:30 AM to 5:30 PM - Supported by Executives",
        "From 05:30 PM to 9:30 AM - Supported by IVRS"
      ]
    ],
    "tables": [
      {
        "headers": [
          "Year",
          "Secondary (Class X)",
          "Sr. Secondary (Class XII)",
          "Vocational",
          "OBE"
        ],
        "rows": [
          [
            "2008-09",
            "103410",
            "95213",
            "13784",
            "30547"
          ],
          [
            "2009-10",
            "120739",
            "114893",
            "13438",
            "52414"
          ],
          [
            "2010-11",
            "137993",
            "137129",
            "14210",
            "32784"
          ],
          [
            "2011-12",
            "127023",
            "133316",
            "12154",
            "20623"
          ],
          [
            "2012-13",
            "139647",
            "155647",
            "16981",
            "16792"
          ],
          [
            "2013-14",
            "164192",
            "160309",
            "16090",
            "15289"
          ]
        ]
      }
    ],
    "links": [
      {
        "label": "Click here to know more about NCOS",
        "href": "/about/ncos",
        "isLocalPdf": false
      },
      {
        "label": "Commonwealth Open Schooling Association (COMOSA)",
        "href": "https://www.nios.ac.in/about-us/comosa.aspx",
        "isLocalPdf": false
      },
      {
        "label": "www.nios.ac.in",
        "href": "http://www.nios.ac.in",
        "isLocalPdf": false
      }
    ]
  },
  {
    "slug": "international-activities",
    "title": "International Activities",
    "headings": [
      "International Activities"
    ],
    "paragraphs": [],
    "lists": [
      [
        "Norm and Procedure for Accreditation",
        "NIOS Global Brochure"
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "Norm and Procedure for Accreditation",
        "href": "/documents/about/norms_and_procedure_for_abroad.pdf",
        "isLocalPdf": true
      },
      {
        "label": "NIOS Global Brochure",
        "href": "/documents/about/nios_global_final_9aug.pdf",
        "isLocalPdf": true
      }
    ]
  },
  {
    "slug": "research-development",
    "title": "Research & Development Cell",
    "headings": [
      "Research & Development Cell",
      "Invitation for Research Proposals",
      "Role and Functions of the R & D Cell"
    ],
    "paragraphs": [],
    "lists": [
      [
        "Scheme of Grant-in-Aid for Research Projects in Open Schooling (GRPOS) (199 KB)",
        "Promotion of Open Schooling Programme in India Preparation and Operationalisation of the Centrally Sponsored Scheme for Promotion of Open Schooling Advocacy, consultancy and Resource Support to States for Upscaling of existing State Open Schools (SOSs) and setting up of SOSs in remaining States. Coordinating and clearing house functions in the context of promotion of Open Schooling programme in the States and networking among Open Schools in India. Reformulation of constitution of the National Consortium of Open Schooling (NCOS); organization of the Meetings of NCOS; and follow up action on recommendations of NCOS. Capacity Building of the Open Schooling functionaries in the State Open Schools. Preparation of Profiles of NIOS and SOSs. Providing forums for NIOS and SOSs to meet and exchange information and ideas (Conferences, Meetings, Workshops etc.) Organisation of the Meetings of the General Body, Executive Board and Sub-Committees of NCOS.",
        "Research and Evaluation Programmes Preparation of thrust areas of research in NIOS Formulation and Operationalisation of the Scheme of Grant-in-Aid for Research Projects in Open Schooling (GRPOS). Research at NIOS level Research Projects to be farmed out to other Organisation/Institutions. Monitoring of implementation of research programme sanctioned by NIOS. Evaluation of outcomes of the research projects submitted by NIOS.",
        "Planning Monitoring and Evaluation of NIOS Programmes Preparation of Guidelines for Planning, Monitoring and Evaluation of NIOS Programmes Preparation of Schedule of the Programme Processing Committees of NIOS. Academic Council (AC) Advisory Board of Departments of NIOS (DABs) Advisory Committees of the Regional Centres of NIOS (RCACs) Research Advisory Committee (RAC) Open Schooling State Coordination Committee (OSSCCs) Monitoring of Implementation of the Programmes of the Constituents of NIOS. Assisting the Chairman, NIOS in Monitoring the Programmes of the Constituents: Through visits Through taking feedback from the Departments Advising the Departments/Units to take corrective measures whenever and wherever needed in case of delay or gaps on implementation of the approved programmes. Preparation and Updation of the History of NIOS Evaluation of Outcomes of the NIOS programmes. Dissemination of the outcomes of the NIOS programmes into the education system through Journal, Magazine, News Bulletin, Meetings, Conferences etc. Miscellaneous Programmes and Activities related to Planning, Monitoring and Evaluation.",
        "Journal, Magazine, News Bulletin COMOSA Journal of Open Schooling (Half Yearly) Open Learning Magazine (Half Yearly) Open Schooling News Bulletin",
        "Public Relations Interaction with the general public/prospective client groups regarding queries about NIOS policies and programmes. Liaison with the print and electronic media and ensure dissemination of information on NIOS. Preparation of press releases on activities and programmes of NIOS and dissemination of the same to the media. Co-ordinating the release of advertisements on NIOS. Preparation of the monthly NIOS News Bulletin. Co-ordination of the Mass Communication Course introduced at the Senior Secondary level.",
        "International Relations Organisation of the Programmes and Activities of the COMOSA by NIOS in its capacity as the Secretariat of COMOSA. Liaison with the Commonwealth of Learning (COL) for Promotion of Open Schooling at international level. Liaison with other International Agencies (UNESCO, UNICEF, World Bank, UNDP) in the context of promotion of Open Schooling. Coordination and Clearing House Functions in the area of Open Schooling at international level."
      ],
      [
        "Preparation and Operationalisation of the Centrally Sponsored Scheme for Promotion of Open Schooling",
        "Advocacy, consultancy and Resource Support to States for Upscaling of existing State Open Schools (SOSs) and setting up of SOSs in remaining States.",
        "Coordinating and clearing house functions in the context of promotion of Open Schooling programme in the States and networking among Open Schools in India.",
        "Reformulation of constitution of the National Consortium of Open Schooling (NCOS); organization of the Meetings of NCOS; and follow up action on recommendations of NCOS.",
        "Capacity Building of the Open Schooling functionaries in the State Open Schools.",
        "Preparation of Profiles of NIOS and SOSs.",
        "Providing forums for NIOS and SOSs to meet and exchange information and ideas (Conferences, Meetings, Workshops etc.)",
        "Organisation of the Meetings of the General Body, Executive Board and Sub-Committees of NCOS."
      ],
      [
        "Preparation of thrust areas of research in NIOS",
        "Formulation and Operationalisation of the Scheme of Grant-in-Aid for Research Projects in Open Schooling (GRPOS). Research at NIOS level Research Projects to be farmed out to other Organisation/Institutions. Monitoring of implementation of research programme sanctioned by NIOS. Evaluation of outcomes of the research projects submitted by NIOS."
      ],
      [
        "Research at NIOS level",
        "Research Projects to be farmed out to other Organisation/Institutions.",
        "Monitoring of implementation of research programme sanctioned by NIOS.",
        "Evaluation of outcomes of the research projects submitted by NIOS."
      ],
      [
        "Preparation of Guidelines for Planning, Monitoring and Evaluation of NIOS Programmes",
        "Preparation of Schedule of the Programme Processing Committees of NIOS. Academic Council (AC) Advisory Board of Departments of NIOS (DABs) Advisory Committees of the Regional Centres of NIOS (RCACs) Research Advisory Committee (RAC) Open Schooling State Coordination Committee (OSSCCs)",
        "Monitoring of Implementation of the Programmes of the Constituents of NIOS. Assisting the Chairman, NIOS in Monitoring the Programmes of the Constituents: Through visits Through taking feedback from the Departments Advising the Departments/Units to take corrective measures whenever and wherever needed in case of delay or gaps on implementation of the approved programmes.",
        "Preparation and Updation of the History of NIOS",
        "Evaluation of Outcomes of the NIOS programmes. Dissemination of the outcomes of the NIOS programmes into the education system through Journal, Magazine, News Bulletin, Meetings, Conferences etc.",
        "Miscellaneous Programmes and Activities related to Planning, Monitoring and Evaluation."
      ],
      [
        "Academic Council (AC)",
        "Advisory Board of Departments of NIOS (DABs)",
        "Advisory Committees of the Regional Centres of NIOS (RCACs)",
        "Research Advisory Committee (RAC)",
        "Open Schooling State Coordination Committee (OSSCCs)"
      ],
      [
        "Assisting the Chairman, NIOS in Monitoring the Programmes of the Constituents: Through visits Through taking feedback from the Departments",
        "Advising the Departments/Units to take corrective measures whenever and wherever needed in case of delay or gaps on implementation of the approved programmes."
      ],
      [
        "Through visits",
        "Through taking feedback from the Departments"
      ],
      [
        "Dissemination of the outcomes of the NIOS programmes into the education system through Journal, Magazine, News Bulletin, Meetings, Conferences etc."
      ],
      [
        "COMOSA Journal of Open Schooling (Half Yearly)",
        "Open Learning Magazine (Half Yearly)",
        "Open Schooling News Bulletin"
      ],
      [
        "Interaction with the general public/prospective client groups regarding queries about NIOS policies and programmes.",
        "Liaison with the print and electronic media and ensure dissemination of information on NIOS.",
        "Preparation of press releases on activities and programmes of NIOS and dissemination of the same to the media.",
        "Co-ordinating the release of advertisements on NIOS.",
        "Preparation of the monthly NIOS News Bulletin.",
        "Co-ordination of the Mass Communication Course introduced at the Senior Secondary level."
      ],
      [
        "Organisation of the Programmes and Activities of the COMOSA by NIOS in its capacity as the Secretariat of COMOSA.",
        "Liaison with the Commonwealth of Learning (COL) for Promotion of Open Schooling at international level.",
        "Liaison with other International Agencies (UNESCO, UNICEF, World Bank, UNDP) in the context of promotion of Open Schooling.",
        "Coordination and Clearing House Functions in the area of Open Schooling at international level."
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "Invitation for Research Proposals",
        "href": "/documents/about/redesigned_invitation_for_research_proposals.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Scheme of Grant-in-Aid for Research Projects in Open Schooling (GRPOS) (199 KB)",
        "href": "https://www.nios.ac.in/media/documents/grpos.doc",
        "isLocalPdf": false
      }
    ]
  },
  {
    "slug": "ncos",
    "title": "National Consortium For Open Schooling (NCOS)",
    "headings": [
      "National Consortium For Open Schooling (NCOS)",
      "The Framework",
      "The major objectives of NCOS are:",
      "Vision of NCOS",
      "Mission of NCOS",
      "Meetings of NCOS",
      "General Body of NCOS",
      "Executive Board of NCOS",
      "Functioning of the NCOS",
      "Aims and Objectives of NCOS"
    ],
    "paragraphs": [
      "The National Institute of Open Schooling (NIOS), which has emerged as the largest Open Schooling system in the world, has a pivotal role to play in the promotion and development of Open Schooling in the country. However, it is not possible for NIOS alone to cater to the needs of all regions of our multi lingual and multicultural country (India). The Open Schooling system is required to be promoted and strengthened in all the States of the country to \"reach the unreached\". NIOS has, therefore, been pursuing the State Education Departments to set up State Open Schools (SOSs).The NIOS has been providing professional and technical support services to States to set up State Open Schools to cater to the educational requirements of the clientele/students.",
      "With a view to systematise interaction and mutual consultation among the Open Schools at national level (NIOS) and at State level (SOSs), it was considered appropriate to establish a Consortium of Open Schools.",
      "The National Consortium for Open Schooling (NCOS) was launched in September, 1997, with a view to facilitate better cooperation, coordination, collaboration and determining standards in Open and Distance Learning (ODL) system at school education level in the country. The Secretariat of NCOS is located in NIOS. In order to meet the educational challenges, the Framework of NCOS has been modified by including its Vision, Mission, Constitution and Perspective.",
      "The main objectives of the NCOS are as follows:",
      "The National Consortium for Open Schooling (NCOS) shall strive to facilitate coordination among Open Schools in India and sharing of resources through collaborative networking for access to sustainable school education, skill upgradation and training to all through Open and Distance Learning (ODL) mode of education.",
      "To strive for coordinated development of learner-centric open schooling (OS) system and to ensure high quality of school education, meet challenges of access and equity to reach the un-reached, the National Consortium for Open Schooling (NCOS) shall:",
      "The Convener shall issue notices for convening meetings of the Executive Board and the General Body of NCOS.",
      "The Convener shall be responsible for ensuring that a clear and accurate record of the official business of NCOS is prepared and maintained, including minutes of meetings of the General Body and Executive Board.",
      "Additionally, the Convener shall be responsible for overseeing the preservation of all records of the NCOS.",
      "The General Body of NCOS comprises of the Chairpersons of all Open Schools in India",
      "The General Body of NCOS will suggest the lines on which cooperation, coordination and networking among Open Schools may take place for promotion and up scaling of Open Schooling programme in the country.",
      "The NCOS Secretariat may request the SOSs to suggest Agenda Items for discussion in the forum of NCOS. The NCOS Secretariat is to prepare the Agenda Papers for NCOS Meetings by taking into consideration the needs of the States as also of goal of Universalisation of School Education.",
      "The NCOS Secretariat shall ensure follow up action on the recommendations of the Meetings, Conferences, Seminars etc., of NCOS. The NCOS Secretariat shall pursue the Government of India, Ministry of Human Resource Development (MHRD) to make provision of funds for Promotion and Upscaling of the Open Schooling programme at national level and at State level, particularly to meet the goal of Rashtriya Madhyamik Shiksha Abhiyan (RMSA)."
    ],
    "lists": [
      [
        "The Framework",
        "Objectives of NCOS",
        "Vision of NCOS",
        "Mission of NCOS",
        "Office Order dated 29.05.2013 Regarding the General body and Executive committee of NCOS(669 KB)",
        "General Body of NCOS",
        "Executive Board of NCOS",
        "Meetings of NCOS",
        "Functioning of the NCOS",
        "Aims and Objectives of NCOS",
        "Report of Technical Workshop for Virtual Open Schooling - February 11-13, 2013(17.37 MB)",
        "Report of Annual Meet of NCOS organised at Raipur on 4th and 5th February, 2013(19.37 MB)"
      ],
      [
        "To promote setting up of State Open Schools (SOSs) in the States by providing professional, technical and academic support services to the State Education Departments.",
        "To promote advocacy for Open and Distance Learning (ODL) and upscaling of the Open Schooling Programme in India.",
        "To facilitate networking and establish collaboration among Open Schools in India by sharing of resources, expertise and experiences in Open and Distance Learning (ODL) at school level.",
        "To determine standards of the Open and Distance Learning system at school stage to ensure pace setting in programmes and activities of Open Schools.",
        "To assist the State Open Schools (SOSs) in designing need based specific curriculum and self instructional material in the regional languages.",
        "To maintain database of the Open Schooling Programme.",
        "To promote research in Open Schooling in India.",
        "To assist in capacity building of personnel working in Open Schools.",
        "To coordinate with international agencies."
      ],
      [
        "Promote setting up of State Open Schools by providing resource support (advocacy, consultancy etc.) to the State Education Departments.",
        "Establish smooth coordination and collaboration among Open Schools by sharing of expertise, ideas, information and experience in Open Schooling.",
        "Provide financial support and academic guidelines to the State Open Schools (SOSs).",
        "Determine standards of Open and Distance Learning system at school level and a mechanism for pace setting in the country.",
        "Encourage use of Information and Communication Technology (ICT) in Open Schooling programmes and provide opportunities for sharing technological resources and competencies through inter-Open Schools partnership/consortia.",
        "Promote research and innovations in Open Schooling.",
        "Facilitate capacity building of Open Schooling functionaries.",
        "Creating databases of the State Open Schools and functionaries associated with the Open Schooling system."
      ],
      [
        "Chairman NCOS : Chairman NIOS",
        "Members : As per the Constitution of NCOS, the Chairpersons of SOSs are the members of the General Body of NCOS"
      ],
      [
        "Chairperson : Chairman, NIOS",
        "Member Secretary : Secretary, NIOS",
        "Vice-Chairperson",
        "Secretary",
        "Joint Secretary",
        "Treasurer",
        "Other members"
      ],
      [
        "Upscaling of Open Schooling Programme at National and State level through advocacy, consultancy and research support. The steps include: To promote the concept of open schooling and highlight its potential to local, state and national governments; To work towards popularising this form of education among potential participants in the states; To advocate and lobby for increased participation by open schools practitioners in policy-making for education at national level; To highlight the need for National Qualifications Frameworks and examination systems that can accommodate the particular requirements of open schooling; To promote mechanisms for the Recognition of Prior Learning and for the accumulation and transfer of credits that will enable those who take part in open schooling to move freely into other forms of education and training or vice-versa.",
        "Quality Assurance in Open Schooling. The steps include: To develop acceptable standards for the delivery of ODL programmes; To promote the provision of quality support services (e.g. administrative, tutorials, guidance and counselling, etc.); To support the monitoring of these standards by making arrangements for peer reviews, formal audits and State's evaluation missions; and To take advocacy initiatives to implement these standards in NIOS and SOSs.",
        "Capacity Building of Open Schooling functionaries. The steps include: To provide opportunities for continuing professional development and skills upgrading for open schooling practitioners (for example, through workshops, study tours, staff exchanges and/or discussion forums for specialised staff); To build consensus among open schooling professionals on ethics, performance standards and elements of best practices; To build and strengthen the internal capacity of member institutions by providing technical assistance, consultancies, training and other support services; and To provide advice and technical support for new open schools, as well as for existing open schools undergoing a process of restructuring or transformation.",
        "Evolving strategies related to Coordination and Clearing House Functions and their operationalisation. The steps include: To visualise and operatioanlise strategies for sharing of information, ideas and experience among NCOS member organisations; To facilitate the formation of consortia to pursue joint projects; and To coordinate, administer and/or manage the activities of such consortia.",
        "Evolving strategies for sharing of resources among Open Schools in India (NIOS and SOSs). The steps include: To facilitate the formation of consortia for acquisition and/or development of shared learning materials and/or programmes; To establish and promote other initiatives for sharing materials, resources and expertise among the NCOS members; To identify and exploit cost-efficient technologies for sharing information.",
        "Evolving effective Networking System for smooth channels of communication among NIOS and SOSs. The steps include: To provide opportunities for managers and staff from open schools to communicate, meet and interact with one another to raise and discuss issues of mutual concern; To facilitate the exchange of information on current developments in open schooling; To encourage and support mutual learning from experience; To strengthen collaboration between open schools within the country.",
        "Organising/facilitating Study Visits of NIOS and SOSs Faculty to Open Schools and other concerned Organisations.",
        "Preparation of Profiles of NIOS and SOSs.",
        "Documentation of significant achievements of NIOS and SOSs and their dissemination.",
        "Bringing out Quarterly Newsletter of NCOS Secretariat highlighting significant activities of NIOS and SOSs.",
        "Bringing out an Indian Journal of Open Schooling by NCOS in which NIOS and the SOSs and others will contribute Articles.",
        "Organising periodic Conferences, Seminars, Meetings of NCOS and taking follow up action on the recommendations of such Meets with the help of NIOS, SOSs and other concerned Organisations.",
        "Evolving strategies for promoting research and innovations in Open Schooling and documentation of the same. The steps include: To collect basic data and maintain a database of open schools, including (but not limited to): level(s) at which education is provided, details of programmes/courses offered, technologies used and key statistics (e.g., enrolments, number of local study centres, staff complement, assessments/measurements of impact, etc.); To facilitate the standardisation of definitions and measures (for example, of student numbers, Full-Time Equivalent students, drop-out rates, examination pass rates, etc.) to assist open schools in determining what data they should collect and to allow for meaningful comparisons between open schools; To design studies for researching aspects of open schooling, including (but not limited to): tracer studies to identify the benefits and/or limitations of participation in OS; To build internal capacity within member institutions by facilitating the involvement and participation of their staff in national research projects; To disseminate the findings of research.",
        "For the purpose of achieving the aims and objectives, NCOS may: Establish such internal structures as the Executive Board of NCOS may deem necessary; Enter into agreements with any person, organisation, government or other body upon such conditions as may be mutually agreed; Compile, publish and distribute research and other educational materials, and to assert copyright over such materials; Perform any tasks and do all other things that may be required, incidental or conducive to the attainment of the aims and objectives of the Consortium.",
        "NCOS, through its Executive Board, may pursue global partnerships with other institutions and bodies toward the advancement of open schooling."
      ],
      [
        "To promote the concept of open schooling and highlight its potential to local, state and national governments;",
        "To work towards popularising this form of education among potential participants in the states;",
        "To advocate and lobby for increased participation by open schools practitioners in policy-making for education at national level;",
        "To highlight the need for National Qualifications Frameworks and examination systems that can accommodate the particular requirements of open schooling;",
        "To promote mechanisms for the Recognition of Prior Learning and for the accumulation and transfer of credits that will enable those who take part in open schooling to move freely into other forms of education and training or vice-versa."
      ],
      [
        "To develop acceptable standards for the delivery of ODL programmes;",
        "To promote the provision of quality support services (e.g. administrative, tutorials, guidance and counselling, etc.);",
        "To support the monitoring of these standards by making arrangements for peer reviews, formal audits and State's evaluation missions; and",
        "To take advocacy initiatives to implement these standards in NIOS and SOSs."
      ],
      [
        "To provide opportunities for continuing professional development and skills upgrading for open schooling practitioners (for example, through workshops, study tours, staff exchanges and/or discussion forums for specialised staff);",
        "To build consensus among open schooling professionals on ethics, performance standards and elements of best practices;",
        "To build and strengthen the internal capacity of member institutions by providing technical assistance, consultancies, training and other support services; and",
        "To provide advice and technical support for new open schools, as well as for existing open schools undergoing a process of restructuring or transformation."
      ],
      [
        "To visualise and operatioanlise strategies for sharing of information, ideas and experience among NCOS member organisations;",
        "To facilitate the formation of consortia to pursue joint projects; and",
        "To coordinate, administer and/or manage the activities of such consortia."
      ],
      [
        "To facilitate the formation of consortia for acquisition and/or development of shared learning materials and/or programmes;",
        "To establish and promote other initiatives for sharing materials, resources and expertise among the NCOS members;",
        "To identify and exploit cost-efficient technologies for sharing information."
      ],
      [
        "To provide opportunities for managers and staff from open schools to communicate, meet and interact with one another to raise and discuss issues of mutual concern;",
        "To facilitate the exchange of information on current developments in open schooling;",
        "To encourage and support mutual learning from experience;",
        "To strengthen collaboration between open schools within the country."
      ],
      [
        "To collect basic data and maintain a database of open schools, including (but not limited to): level(s) at which education is provided, details of programmes/courses offered, technologies used and key statistics (e.g., enrolments, number of local study centres, staff complement, assessments/measurements of impact, etc.);",
        "To facilitate the standardisation of definitions and measures (for example, of student numbers, Full-Time Equivalent students, drop-out rates, examination pass rates, etc.) to assist open schools in determining what data they should collect and to allow for meaningful comparisons between open schools;",
        "To design studies for researching aspects of open schooling, including (but not limited to): tracer studies to identify the benefits and/or limitations of participation in OS;",
        "To build internal capacity within member institutions by facilitating the involvement and participation of their staff in national research projects;",
        "To disseminate the findings of research."
      ],
      [
        "Establish such internal structures as the Executive Board of NCOS may deem necessary;",
        "Enter into agreements with any person, organisation, government or other body upon such conditions as may be mutually agreed;",
        "Compile, publish and distribute research and other educational materials, and to assert copyright over such materials;",
        "Perform any tasks and do all other things that may be required, incidental or conducive to the attainment of the aims and objectives of the Consortium."
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "Office Order dated 29.05.2013 Regarding the General body and Executive committee of NCOS(669 KB)",
        "href": "/documents/about/office_order_ncos_-1.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Report of Technical Workshop for Virtual Open Schooling - February 11-13, 2013(17.37 MB)",
        "href": "/documents/about/twvosfinal_report.pdf",
        "isLocalPdf": true
      },
      {
        "label": "Report of Annual Meet of NCOS organised at Raipur on 4th and 5th February, 2013(19.37 MB)",
        "href": "/documents/about/ncos_final.pdf",
        "isLocalPdf": true
      }
    ]
  },
  {
    "slug": "citizens-charter",
    "title": "Citizen's Charter",
    "headings": [
      "Citizen's Charter",
      "Services Provided",
      "List of Responsibility Centres",
      "Indicative Expectations from Service Recipients/Stakeholders",
      "Preface",
      "Vision",
      "Mission",
      "E-Accreditation",
      "Integration of Academic and Vocational Courses",
      "Open Basic Education (OBE) Programme",
      "Secondary and Senior Secondary Courses",
      "Vocational Courses",
      "Enhancing Inclusion of Persons with Disabilities",
      "Learning Strategies",
      "E-Accreditation",
      "Recognition",
      "Evaluation System",
      "Public Examination",
      "On Demand Examination System (ODES)",
      "Credit Accumulation",
      "Grievances Redressal Mechanism",
      "Access to Information",
      "Academic Courses Admission in Academic Courses",
      "Programmes and Activities"
    ],
    "paragraphs": [
      "The National Institute of Open Schooling (NIOS) was set up an autonomous organization in November 1989 under the Ministry of Human Resource Development, Govt. of India. The NIOS is the largest open schooling system in the world is mandated to provide easy access to varied clientele for continuation of education up to pre-degree level through open and distance learning. It has pioneered in offering sustainable inclusive learning with universal and flexible access to quality school education and skill development through the Open Basic Education, the Secondary Education, the Senior Secondary Education, and the Open Vocational Education and Training (OVET) programs. The NIOS operates through a network of Twenty Three Regional Centres, two Sub-Regional Centres, Two NIOS Cell and more than Seven thousand four hundred Accredited Institutions (Als) and Accredited Vocational Institutions (AVIs) popularity known as Study Centres. NIOS is an autonomous organization registered under the Societies' Registration Act (1860). The Headquarters of NIOS is located at A- 24/25, Institutional Area, Sector-62 NOIDA (U.P.). Chairman, NIOS is the executive head of the organization. NIOS functions through various departments-Academic, Vocational Education, Student Support Services, Evaluation, Capacity Building Cell and Administration.",
      "To cater to the needs of diverse group of learners, NIOS offers online admissions throughout the year in four streams. The admissions to these four streams are mutually exclusive i.e., learner can opt for one of them only.",
      "Details of syllabi in different subjects are available in the prospectus.",
      "NIOS carries out six major sets of activities. These are:",
      "NIOS provides the facility to combine academic and vocational courses thus equipping learners for work and life. A list of the vocational courses that can be offered in combination with academic courses is included in the Academic prospectus.",
      "This is an alternative educational programme, equivalent to the elementary education programme of the formal education system providing elementary education at three levels viz...A, B and C which are equivalent to grade III, V and VIII respectively.",
      "The target groups identified for OBE programme are:",
      "At all the three levels of Open Basic Education programme, NIOS has developed Self Learning Material in 14 Subjects in Hindi and English mediums. To familiarize with UT and achieve the vision of Digital India, a subject on Basic Computer Skills has been introduced as a Pre-Vocational Subject.",
      "The Secondary level subjects are available in 9 mediums, viz., Hindi, English, Urdu, Marathi, Telugu, Gujarati, Malayalam, Tamil and Odia. At Secondary level 18 language subjects and 17 non-language subjects are offered.",
      "The Senior Secondary level subjects are available in 6 mediums, viz., Hindi, English, Urdu, Bengali, Gujarati, and Otlia. At Senior Secondary level l2language subjects and 28 non-language subjects are offered.",
      "Persons with Disabilities are one of the prioritized groups for NIOS. Proactive steps towards facilitating their education resulted in introducing DAIST enabled Talking Books. To facilitate education of Divyangs, NIOS has developed an Indian Sign Language (ISL) Dictionary. The contents of six subjects viz. English, Hindi, Social Science, Home Science, Painting, Data Entry Operations and Indian Culture and Heritage at the Secondary level have been developed' in sign language. NIOS is the first national board to provide educational content in Indian Sign Language in the country. The sign language Videos are being broadcast through Swayam Prabha DTH Channel No. 30 (Gyanamrit) and NIOS YouTube channel.",
      "In NIOS, a learner has to learn on his/ her own i.e., he/ she is a self-learner. He/she can learn at his/ leer own pace and convenience. The instructional process comprises studying self-instructional print materials, listening to and viewing audio and 'video 'programmes, attending Personal Contact Programmes (PCPs) at the Study Centre, and doing Tutor Marked Assignments that are evaluated. All learning materials designed and developed by the Headquarters and sent to the learners directly.",
      "The specially designed printed self instructional material for different subjects along with other support materials are provided to the learner by post at his/her given address.",
      "There is a provision in NIOS that one induction session and 30 PCP sessions will be organized per subject for theory and 5 additional sessions for subjects having practical on face to face basis, generally on weekends and holidays, in the first year of admission, by the Accredited Institutions (Als).",
      "The NIOS has produced several audio and video programmes in the context of academic and vocational education courses to supplement learning. At Secondary level 21 subjects and at Senior Secondary level 32 subjects audio and video programmes being .produced by NIOS. Some audio and video programmes are of general nature social context have also been developed by NIOS.",
      "In order to develop effective Personal Contact Programmes on Mukta Vidya Vani, various modes like discussion, role playing, interview, storytelling and drama were adopted to make the programmes interesting and useful to learners. In 45 minutes programme, hard spots of the lessons, how to write the assignments, activities for learners, sample question papers and previous years Examination papers, theory and practical discussion on tables/ graphics/maps, expected questions with their solutions, mistakes generally committed by learners in examinations, tips for examinations etc., are being discussed both in academic and vocational subjects. During the programme,live questions from learners on toll free numbers are taken up and immediate solutions were provided by the subject experts.",
      "The NIOS has linked its Community Radio with its Mukt Vidya Vani web based audio steaming for its learners. The Community Radio programme of NIOS, aired live from 11 am to J2 noon. involves people from community, on topics such as Environment and Pollution, Education and its Policies, National Literacy Mission, Drug Abuse programmes for special children apart from celebrating important days.",
      "'Study Webs of Active Learning for Young Aspiring Minds'(SWAYAM) is a programme initiated by the Ministry of HRD, Govt. of India and designed to achieve the three cardinal principles of Education Policy viz., access, equip and quality. The objective of this effort is to take the best teaching learning resources to all, including the most disadvantaged. Massive Open Online Courses (MO s) courses in 14 subjects at the Secondary, 25 subjects at Senior Secondary and 6 subjects at the Vocational level being delivered through SWAYAM for learners.",
      "The National Institute of Open Schooling has certain significant features in its evaluation system. One such feature is freedom to answer the questions in Public Examinations in any one of the scheduled regional languages, although the Question Papers supplied would generally be in English and Hindi/ available Regional mediums only. NIOS has been doing innovations in the evaluation system to maintain its credibility and standards. The On Demand Examination System (ODES) at the Secondary and the Senior Secondary levels for the registered candidates is one such innovation.",
      "The public-examinations are held twice a year in the month April-May and October- November on the dates fixed by the NIOS. A candidate is eligible to appear through On Demand Examination in those subjects only in which he has taken admission in NIOS, except vocational programmes.",
      "Besides two public examinations in a year, NIOS conducts On Demand Examinations at Secondary and Senior Secondary level from NIOS Head quarters, concerned Kendriya Vidyalaya and all Regional Centres. A learner can register online and seek a date to appear in the examination in the registered subject. On Demand Examinations take the stress off the learners as they can appear whenever they are ready and get unlimited chances to appear and clear a subject.",
      "The scheme of examinations being conducted by NIOS is flexible to the extent that a student, after registration, gets nine chances within a period of five years from the time of registration. A student can choose to appear in one or more subjects in an examination and earn credits till he/she completes all five subjects for final certification within a stipulated period of five years.",
      "NIOS provides to the students transfer of credit (TOC) facility in two subjects from recognized Boards of School Education.",
      "National Institute of Open Schooling has grievance redressal mechanism in place headed by an officer of the level of Joint Director in Headquarter designated as Chief Grievance Officer and Regional Head as Grievance Officer in the Regional Centre. Stakeholders may contact the designated officer for redressal of grievance by providing full details of the grievance. Stakeholders can also meet the Chief Grievance Officer / Grievance Officer for redressing their grievances on Monday Wednesday and Friday between l600hrs to 1700 hrs. All efforts shall be made to redress the grievance within thirty days. However, if the grievance petition is anticipated to take longer than thirty days, an interim reply would invariably be sent.",
      "The contact details or the Chief Grievance Officer is:",
      "Ms. Priya Gupta, Deputy Director (Administration.) • Room No. 105 NIOS Headquarter A-24/25 Sector 62 Noida Gautam Budh Nagar-Distt. Uttar Pradesh-201309 PhoneNo. 0120-4089830, 0120-4626918",
      "NIOS has endeavored to redress grievances and queries related to the entire functioning of HIOS on-line by Learner-Support Centre (LSC). The UC functions on the pattern of a call centre. LSC is user friendly, simple, convenient and efficient just with a toll free call at 1800-180-9393 by learner.",
      "NIOS is covered under the Right To Information Act, 2005 and has allowed access to information under provision of the said Act The details of P.I.O. and Appellate Authorities at NIOS Headquarter are given here below:",
      "List of Stakeholders"
    ],
    "lists": [
      [
        "To provide \"Sustainable inclusive learning with universal and flexible access to quality school education and skill development.\""
      ],
      [
        "Providing relevant, continuing and holistic education up to pre-degree level through Open and Distance Learning System.",
        "Contributing to the Universalisation of School Education.",
        "Catering to the educational needs of the prioritized target groups for equity and social justice."
      ],
      [
        "To reach out to learners in different parts of India, NIOS accredits recognized schools, colleges and registered societies as well as technical institutes and NGOs.",
        "These Accredited Institutions provide human interface for the learners. The AIs are also called study centres.",
        "These Institutions can apply online for Accreditation and can also track the status of their application forms from the NIOS website.",
        "The accreditation can be granted to run academic courses of Secondary and Senior Secondary level, Vocational Education and Open Basic Education.",
        "The Study Centres are known as Accredited Institution (AIs) for Academic Courses, Accredited Vocational Institutions (AVIs) for Vocational Education Courses and Accredited Agencies (AAs) for Open Basic Education (OBE) courses."
      ],
      [
        "Admission in Stream-1 is open for all learners on-line (24 x 7) throughout the year. First Block : 16th March to 15th September Second Block : 16th September to 15th March The learners of Block-I are eligible to appear in the examination in April next year and learners of Block-II are eligible for examination in October next year.",
        "Admission in Stream-2 is for learners who had appeared but could not clear the Public Examination of Secondary/Senior Secondary level from any recognized Board. This stream is offered between May and June and the eligible learners are allowed to appear in October-November examination of the same year.",
        "Admission in Stream 3 is open throughout the year for those learners who has appeared but could not clear the Public Examination of Secondary level from any recognized Board and want to appear through the On Demand Examination System (ODES) of NIOS for the Secondary level only.",
        "Admission in Stream-4 is open for those learners who has appeared but could not clear the Public Examination of the Senior Secondary level from any recognized Board or for those learners who have already passed the Senior Secondary or above examinations from recognized Boards/ Universities and want to take part admission in one subject or up to four subjects for updating their qualifications and want to appear through the On Demand Examination System of NIOS for Senior Secondary level only."
      ],
      [
        "Providing academic education at the Open Basic Education level.",
        "Providing academic education at the Secondary and the Senior Secondary levels.",
        "Teacher Education (D.El.ED. Programme for training of untrained elementary teachers as mandated by RTE Act, 2009)/ Other Diploma/ Degree Courses",
        "Vocational Education.",
        "Research and Training.",
        "Learner support services."
      ],
      [
        "Children (6-14 years) - School dropouts and left-outs from SSA; out-of-school children; children, in particular girls, of marginalized groups and children with special needs.",
        "Adolescents and Adults (Above 14 years) - Dropouts; neo-liberates; the adults, in particular women, of marginalized groups and first generation learners and qualified candidates of Basic Education Literacy Assessment of NLMA."
      ],
      [
        "Vocational Education is a national concern and the National Vocational Education Qualifications Framework (NVEQF) reiterates the need for vocational education and training.",
        "Case studies show that distance education is a valuable means of delivering vocational education. It can provide learners with both transferable and highly specific knowledge and skills. NIOS vocational courses are not correspondence courses. The courses have essential contact hours component to be covered at the study centres.",
        "The NIOS is committed to a well planned and rigorously implemented vocational education programme through the open channel. But the success of these programmes depends on its capability to anticipate the potential demand and to respond to the emerging needs and markets."
      ],
      [
        "Self Learning Material (SLM)"
      ],
      [
        "Personal Contact Programme (PCP)"
      ],
      [
        "Audio and Video Programmes"
      ],
      [
        "Mukt Vidya Vani (Web Audio Streaming)"
      ],
      [
        "Community Radio"
      ],
      [
        "SWAYAM and SWAYAM PRABHA"
      ],
      [
        "The SWAYAM PRABHAis a group of 32 DTH Channels devoted to telecast high- quality educational programmes on 24X7 basis using the GSAT-I5 Satellite. Every day, programme with new content for four hours which is repeated five times in a day is being telecast, allowing learners to choose the time of their convenience to watch the programme."
      ],
      [
        "Five Educational Channels have been assigned to NIOS. These are:"
      ],
      [
        "Channel No. 27 \"Panini\" for the Secondary;",
        "Channel No. 28 \"Sharda\" for the Senior Secondary",
        "Channel No. 30 \" Gyanamrit\" for the Sign Language (Divyang Learners)",
        "Channel No. 32 \"Vagda\" for the D.El.Ed. programme",
        "Channel No. 25 for Regional Mediums- Assamese, Bangla, Telugu and Odia"
      ],
      [
        "To reach out to learners in different parts of India, NIOS accredits recognized schools, registered societies, technical institutes and NGOs through online provision for E- accreditation.",
        "These Accredited Institutions provide human interface for the learners. The Als are also called study centres.",
        "These Institutions can apply online for Accreditation and can also track the status of their application forms from the NIOS website.",
        "The accreditation can be granted to run academic courses of Secondary and Senior Secondary level, Vocational Education and Open Basic Education.",
        "The Study Centres are known as Accredited Institution (Als) for Academic Courses› Accredited Vocational Institutions (AVIs) for Vocational Education Courses and Accredited Agencies (AAs) for Open Basic Education (OBE) courses."
      ],
      [
        "The Senior Secondary Certificate of NIOS is recognized for admission to higher studies by the Association of Indian Universities and various Universities.",
        "The NIOS Certificate is recognized by employers; both Govt. and Private. for purposes of employment.",
        "Pharmacy Council of India has given permission to NIOS learners for admission to Pharmacy courses."
      ],
      [
        "Public Examination"
      ],
      [
        "On Demand Examination System (ODES)"
      ],
      [
        "Credit Accumulation"
      ],
      [
        "T ransfer of Credits (TOC)"
      ],
      [
        "Officers designated as Appellate Authorities / CPIO/ Asstt. Public Information Officers (1.31 MB)"
      ],
      [
        "Learners at large.",
        "Accrediated Institutions viz. A.I.s, AVI's, A.As, SAIEDs",
        "Examination Centres",
        "State Open Schools."
      ],
      [
        "Study Centres (AIs, AVIs, AAs and SAIEDs) The study centres provide the human interface for the learners. The accrediated institutions are responsible for ensuring quality, credibility and substance in conducting the learning programmes.",
        "Examination Centres Mostly the study centres are fixed as venues of examination. However, NIOS has to fix examination centres in some other institutions also. All the schools fixed as examination centres are fully responsible for ensuring the credibility of examination with all fairness decorum.",
        "Regional Centres The Regional Centres and Sub-Regional Centres of NIOS are located in different parts of the country. These centres are responsible for operationalising the Vision and Mission of NIOS. The programmes and activities of research, training of ODL functionaries and monitoring of implementation of the open schooling programmes in the study centres are within the purview of responsibilities of Regional Centres."
      ],
      [
        "Submit the grievance application duly completed in all respect.",
        "NIOS rules and regulations to be followed as per norms.",
        "Please show courtesy to the grievance officer's office and any office superior to CGO/GO office.",
        "Always keep proper records of your communication with NIOS.",
        "If you have an appointment with CGO/GO, please arrive 15 minutes prior to appointment.",
        "If you want to cancel an appointment, please give a written notice via fax or e-mail one day in advance."
      ]
    ],
    "tables": [],
    "links": [
      {
        "label": "Officers designated as Appellate Authorities / CPIO/ Asstt. Public Information Officers (1.31 MB)",
        "href": "/documents/about/rti_ff_cpio_30082019.pdf",
        "isLocalPdf": true
      }
    ]
  }
];
