export interface ExamResultLink {
  title: string;
  href: string;
  category: "Result" | "Result Verification" | "Date Sheet (Academic)" | "Date Sheet (Vocational)" | "Notification / Guideline";
}

export const RESULT_LINKS: ExamResultLink[] = [
  {
    title: "Result of June 2021 Public Examination (Secondary and Sr.Secondary)",
    href: "https://results.nios.ac.in/",
    category: "Result",
  },
  {
    title: "Result of Oct/Nov 2019 Vocational Examination",
    href: "https://projects.nios.ac.in/result/programme/search-all",
    category: "Result",
  },
  {
    title: "Result of April/May 2019 Public Examination (Secondary and Sr.Secondary)",
    href: "https://results.nios.ac.in/",
    category: "Result",
  },
  {
    title: "Apply Rechecking / Re-evaluation for April/May 2019 Secondary / Sr. Secondary Results",
    href: "https://results.nios.ac.in/",
    category: "Result",
  },
  {
    title: "Result of Community Health Training Programme Bihar January 2019",
    href: "https://voc.nios.ac.in/result/programme/search",
    category: "Result",
  },
  {
    title: "Result of Result Withheld (RW) October 2018 Public Examination (Secondary and Sr. Secondary)",
    href: "https://results.nios.ac.in/",
    category: "Result",
  },
  {
    title: "Result for Diploma in Elementary Education (D.El.ED) - Oct-Nov 2018 Exam (Offline Admission)",
    href: "https://voc.nios.ac.in/result",
    category: "Result",
  },
  {
    title: "Result for Secondary and Sr. Secondary Examination",
    href: "https://results.nios.ac.in/",
    category: "Result Verification",
  },
  {
    title: "Results for On Demand Examination - From June 2018 onwards",
    href: "https://results.nios.ac.in/",
    category: "Result Verification",
  },
  {
    title: "Result for Vocational Education Examination (Previous Examination)",
    href: "https://voc.nios.ac.in/",
    category: "Result Verification",
  },
  {
    title: "Result for October-November 2017 Vocational Education Examination",
    href: "http://old.nios.ac.in/nosresults/nos/oldmasvoc.htm",
    category: "Result Verification",
  },
  {
    title: "Results of ASHA Certificate",
    href: "https://voc.nios.ac.in/",
    category: "Result Verification",
  },
  {
    title: "Results of ASHA Trainers Certification",
    href: "https://voc.nios.ac.in/",
    category: "Result Verification",
  },
  {
    title: "Result for Diploma in Elementary Education (D.El.ED)",
    href: "http://old.nios.ac.in/nosresults/nos/dled.htm",
    category: "Result Verification",
  },
  {
    title: "Result for ITI Learners",
    href: "http://old.nios.ac.in/nosresults/nos/iti.htm",
    category: "Result Verification",
  },
];

export const EXAM_DATESHEETS: ExamResultLink[] = [
  {
    title: "Date Sheet For Secondary (Class-X) / Sr.Secondary (Class-XII) Examinations, April, 2022 (For All India Exam. Centres)",
    href: "https://www.nios.ac.in/media/documents/datesheet/yr2022/DateSheet_for_All_India_Exam_Centre_April_2022.pdf",
    category: "Date Sheet (Academic)",
  },
  {
    title: "Date Sheet For Secondary (Class-X) / Sr.Secondary (Class-XII) Examinations, April, 2022 (For Overseas Exam. Centre)",
    href: "https://www.nios.ac.in/media/documents/datesheet/yr2022/DateSheet_for_Overseas_Exam_Centre_April_2022.pdf",
    category: "Date Sheet (Academic)",
  },
  {
    title: "Date Sheet for Vocational Courses & D.El.Ed (J&K) (Offline) Public (Theory) Examinations (May, 2022)",
    href: "https://www.nios.ac.in/media/documents/notification/yr2022/exam_2022/Vocational_Date_sheet_vocational_exam_2022.pdf",
    category: "Date Sheet (Vocational)",
  },
];

export const EXAM_NOTIFICATIONS_ORDERS: ExamResultLink[] = [
  {
    title: "Arrangement of Post offices for Booking of Sensitive Confidential Material beyond working hours - NIOS Vocational Examination May 2022",
    href: "https://www.nios.ac.in/media/documents/notification/yr2022/exam_2022/Vocational_post_officeApproval_Voc_May_2022_PO.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification-11/2022 dt.24/04/2022 regarding Special Examination for Painting (332)",
    href: "https://www.nios.ac.in/media/documents/notification/yr2022/exam_2022/Noti_11_for_Spl_Exam_Painting_04052022.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 06/2022 dt.28.02.2022 regarding Date Sheet of Public Examination (Theory) of NIOS for April-2022 for Secondary and Senior Secondary Course (All India & Overseas)",
    href: "https://www.nios.ac.in/media/documents/notification/yr2022/exam_2022/Notification_06-2022_DateSheet_academic_Theory_Exam_April-2022.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 48/2021 dt. 21.12.2021 regarding Examination Fee for Secondary and Sr.Secondary to be conducted in April/May 2022",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/exam_2021/Exam_Fee_Notification_48_Exam_2022_21122021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 47/2021 dt. 21th Dec, 2021 regarding the Date Sheet of Theory Examination for January 2022 for Vocational Courses and D.El.Ed (Offline J & K) scheduled from 03rd January 2022 to 12th January 2022",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/exam_2021/Notification_472021_datesheet_vocation_Jan2022.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 46/2021 dt.10.12.2021 regarding Marks statement-cum-Certificate as a Single Result Document",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Single_Result_Marks_Statement-cum-Certificate.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 41/2021 dt. 27/10/2021 regarding the Examination Fee for Vocational Courses & D.El.Ed. (offline) for Oct-Nov.2021",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/exam_2021/Notification_voc_exam_fee_412021_27102021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No. 49/2021 dt. 12-10-2021 regarding the date sheet of Public Examination (Theory) of NIOS for Oct-Nov 2021 for Secondary and Senior Secondary Courses",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/exam_2021/Date_sheet_Oct_Nov_2021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Booking of Sensitive Confidential Examination material pertaining to the On Demand Examinations of NIOS All Over India",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/exam_2021/Updated_Lette_Post_Office_16082021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 37/2021 dt 30.07.2021 regarding On Demand Examination (ODE) 2021 for Secondary and Sr. Secondary from 17 August 2021 onwards",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Notification_37_20210001.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 35/2021 dt.06 July, 2021 regarding the Vocational Examination in June-July 2021",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/notification_352021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 34/2021 dt.05/07/2021 regarding Assessment of NIOS student for June, 2021 examination",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Notification_34_2021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification-2/2021 dt 28th June, 2021 regarding ODE Examination (Theory and Practical) from 19th April 2021 till 31st May 2021 cancelled due to Covid-19",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/ode_notification_cancelled_exam_19042021_31052021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 32/2021 dt.04 June, 2021 regarding the Public Examinations of Sr.Secondary Courses scheduled in June 2021 Cancelled",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Noti32_2021_sr_secondary_exam_cancelled.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification-30/2021 dt.19th May 2021 regarding Public Examination June 2021 of Secondary, Sr.Secondary and Vocational Courses",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Exams_Notification_302021_19052021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No. 1174/28/2021 dt 13.04.2021 regarding Examination fee for May-June 2021 Public Examination extended till 18th April 2021",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/Notification_1174_extend_examination_fee_18042021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 25/2021 dt.22.02.2021 regarding On Demand Examination (ODE) 2021 at NIOS HQ, Reg. Centres and Kendriya Vidyalayas from 15th March 2021",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/ODE_notification_Feb_2021.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notifications 22/2021 dt.18/02/2021 regarding Payment of Examination Fee of March-April 2021 Public Examination conducted during June 2021",
    href: "https://www.nios.ac.in/media/documents/notification/yr2021/March_April_exam20210001.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 1153/2020 dt. 23/11/2020 regarding NIOS Oct-2020 Public Examination conducted during January-February, 2021",
    href: "https://www.nios.ac.in/media/documents/notification/notification_exam_fee_oct2020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No. 21/2020 dt. 29.07.2020 regarding On-Demand Examinations scheduled from 19.03.2020 to 31.03.2020",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_21_29072020.jpg",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No. 20/2020 dt. 29.07.2020 regarding Examination of Vocational Course of April-May 2020 postponed till further orders",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_20_29072020.jpg",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No. 19/2020 dt. 10/08/2020 regarding NIOS Public Examination (March-April 2020) for Secondary and Senior Secondary Course Cancelled",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_Exams_Cancelled_Final_10082020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 18/2020 dt. 30.06.2020 regarding Public Examination of Secondary and Senior Secondary (Theory) March/April 2020 postponed",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_no_18_exam_postpond_02072020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 29/2020 dt.01.07.2020 regarding online Admission of Stream-2 for academic session 2020-21 extended up to 31st July 2020",
    href: "https://www.nios.ac.in/media/documents/notification/notification_extend_stream2_admission_31072020.jpg",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 17/2020 dt.30.06.2020 regarding Divyang learners examined by way of project work / Question Answer Based Assessment (QABA)",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_17_divyang_30062020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 16/2020 dt. 26.06.2020 regarding NIOS Practical Examinations rescheduled from 2nd July upto 10th July 2020 postponed",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_for_April_2020_Examination_26062020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No.14/2020 dt. 01.06.2020 regarding NIOS Public Examination of Secondary and Sr.Secondary March/April 2020 rescheduled",
    href: "https://www.nios.ac.in/media/documents/notification/Exam_Notification-142020_reschuled_exam.jpg",
    category: "Notification / Guideline",
  },
  {
    title: "Notification dt.28.05.2020 regarding Submission of Examination fee for October 2020 Public Examinations",
    href: "https://www.nios.ac.in/media/documents/notification/notification_date_extent_exam_fee_28052020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification No. 12/2020 dt. 30.03.2020 regarding All Examinations (Theory and Practical) across India and Overseas postponed",
    href: "https://www.nios.ac.in/media/114190/exam_notification_30mar2020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 25/2020 dt 19.03.2020 regarding Preventive measures against spread of COVID-19",
    href: "https://www.nios.ac.in/media/documents/notification/Notification-25-2020.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "All Ongoing Examination Scheduled between 19.03.2020 to 31.03.2020 stands postponed",
    href: "https://www.nios.ac.in/media/documents/notification/Notification_on_postponed_of_March_April_2020_Examination.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Advisory regarding Preventive measures against spread of COVID-19 at Examination Centres",
    href: "https://www.nios.ac.in/media/documents/notification/Covid_19.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 01/2020 dt. 08/01/2020 regarding examination fees for April-May 2020 for Vocational Courses extended to 31st January 2020",
    href: "https://www.nios.ac.in/media/documents/notification/vocational_exam_fee_date_extend.jpg",
    category: "Notification / Guideline",
  },
  {
    title: "Notification 021/2019 Vocational Education Department regarding admission of Vocational Programmes for Block-II 2019 extended up to 31st January 2020",
    href: "https://www.nios.ac.in/media/documents/notification/extendent_admission_date_vocational.JPEG",
    category: "Notification / Guideline",
  },
  {
    title: "Arrangement of Post Offices for Booking of Sensitive Material beyond working hours for Last Supplementary D.El.Ed NIOS Examination (04–18 Jan 2020)",
    href: "https://www.nios.ac.in/media/documents/arrangement_post_offices/All_centre_superintendent_D_El_Ed.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification /2019 dt. 15 Nov 2019 regarding Examination fee for Secondary & Sr.Secondary March - April 2020 examination",
    href: "https://www.nios.ac.in/media/documents/notification/Fee_Notification_for_April_2020_examination.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Arrangement of PostOffices for Booking of Sensitive Material Beyond Working Hours - NIOS Vocational Exams (November 2019)",
    href: "https://www.nios.ac.in/media/documents/arrangement_post_offices/arrangement_post_office_Vocational_Nov_2019_exam.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Notification dt.04-Oct-2019 regarding Re-Scheduling of Examination dates due to State Assembly Elections",
    href: "https://www.nios.ac.in/media/documents/notification/Re-scheduling_of_examination_dates_due_to_State_Assembly_Elections.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Arrangement of PostOffices for Booking of Sensitive Material Beyond Working Hours - NIOS Public Exams (Oct-Nov 2019)",
    href: "https://www.nios.ac.in/media/documents/arrangement_post_offices/arrangement_post_office_Oct_Nov_2019_exam.pdf",
    category: "Notification / Guideline",
  },
  {
    title: "Vocational Courses - Guidelines for Practical Examination (Bye-Laws Governing Examination & Certificate 2012)",
    href: "https://www.nios.ac.in/media/documents/guideline_exam/Vocational_Guideline_Practical_Final.pdf",
    category: "Notification / Guideline",
  },
];
