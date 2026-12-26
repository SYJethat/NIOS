export interface StaffMember {
  id: number;
  name: string;
  designation: string;
  posting: string;
  department: string;
}

export interface AcademicStaffBrief {
  name: string;
  role: string;
  department: string;
}

export const STAFF_LIST_UPDATED = "01/12/2026";

export const STAFF_DEPARTMENTS: string[] = [
  "Chairman Office",
  "Administration",
  "Academic",
  "Vocational Education",
  "Student Support Services",
  "Regional Centres",
  "On Deputation",
  "Media",
  "Computer Unit",
  "Evaluation",
  "Capacity Building Cell"
];

export const NIOS_STAFF_LIST: StaffMember[] = [
  {
    "id": 1,
    "name": "Prof Akhilesh Mishra",
    "designation": "Chairman",
    "posting": "Chairman Office",
    "department": "Chairman Office"
  },
  {
    "id": 2,
    "name": "Colonel Shakeel Ahmad",
    "designation": "Secretary",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 3,
    "name": "Dr. Rajiv Kumar Singh",
    "designation": "Director (Academic)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 4,
    "name": "Dr. T.N. Giri",
    "designation": "Director (Vocational Education)",
    "posting": "Vocational Education",
    "department": "Vocational Education"
  },
  {
    "id": 5,
    "name": "Sh. Daya Nand Upreti",
    "designation": "Director (Student Support Services)",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 6,
    "name": "Sh. Aditi Ranjan Rout",
    "designation": "Joint Director (Acad.)",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 7,
    "name": "Sh. V. Santhanam",
    "designation": "Joint Director (Admn.)",
    "posting": "RC Kochi",
    "department": "Regional Centres"
  },
  {
    "id": 8,
    "name": "Ms. Radhika B.",
    "designation": "Deputy Director (Acad.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 9,
    "name": "Dr. Alok Kumar Gupta",
    "designation": "Deputy Director (Acad.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 10,
    "name": "Dr. Manish Chugh",
    "designation": "Deputy Director (Acad.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 11,
    "name": "Dr. B.K.Rai",
    "designation": "Deputy Director (Acad.)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 12,
    "name": "Dr. Kaushalya Barik",
    "designation": "Deputy Director (Acad.)",
    "posting": "Vocational Education",
    "department": "Vocational Education"
  },
  {
    "id": 13,
    "name": "Smt. Tarun",
    "designation": "Deputy Director (Acad.)",
    "posting": "Vocational Education",
    "department": "Vocational Education"
  },
  {
    "id": 14,
    "name": "Smt. Anitha Nair",
    "designation": "Deputy Director (Acad.)",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 15,
    "name": "Dr. Rajeev Prasad",
    "designation": "Deputy Director (Acad.)",
    "posting": "RC Patna",
    "department": "Regional Centres"
  },
  {
    "id": 16,
    "name": "Sh. Suvendu Shekhar Das",
    "designation": "Deputy Director (Acad.)",
    "posting": "On Deputation to CBSE",
    "department": "On Deputation"
  },
  {
    "id": 17,
    "name": "Sh. Rajesh Gautam",
    "designation": "Deputy Director (Admn.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 18,
    "name": "Dr. Piyush Prasad",
    "designation": "Deputy Director (Admn.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 19,
    "name": "Sh. Parampreet Singh",
    "designation": "Deputy Director (Admn.)",
    "posting": "Media",
    "department": "Media"
  },
  {
    "id": 20,
    "name": "Smt. Priya Gupta",
    "designation": "Deputy Director (Admn.)",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 21,
    "name": "Sh. Gurdev Singh",
    "designation": "Deputy Director (Admn.)",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 22,
    "name": "Sh. Hardeep Singh",
    "designation": "Deputy Director (Admn.)",
    "posting": "RC Raipur",
    "department": "Regional Centres"
  },
  {
    "id": 23,
    "name": "Sh. Naveen Bhatia",
    "designation": "System Analyst/Programmer",
    "posting": "Computer Unit",
    "department": "Computer Unit"
  },
  {
    "id": 24,
    "name": "Dr. Ram Narayan Meena",
    "designation": "Assistant Director (Acad.)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 25,
    "name": "Dr. Azmat Noori",
    "designation": "Assistant Director (Acad.)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 26,
    "name": "Dr. Sanghmitra Suryapani",
    "designation": "Assistant Director (Acad.)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 27,
    "name": "Ms. Anshul Kharbanda",
    "designation": "Assistant Director (Acad.)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 28,
    "name": "Sh. V. Sathish",
    "designation": "Assistant Director (Acad.)",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 29,
    "name": "Dr. Chunnu Prasad",
    "designation": "Assistant Director (Acad.)",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 30,
    "name": "Dr. Neelima Pant",
    "designation": "Assistant Director (Acad.)",
    "posting": "Vocational Education",
    "department": "Vocational Education"
  },
  {
    "id": 31,
    "name": "Ms. Shivali Chawla",
    "designation": "Assistant Director (Acad.)",
    "posting": "RC Bhopal",
    "department": "Regional Centres"
  },
  {
    "id": 32,
    "name": "Dr. Praveen Chauhan",
    "designation": "Assistant Director (Acad.)",
    "posting": "RC Hyderabad",
    "department": "Regional Centres"
  },
  {
    "id": 33,
    "name": "Dr. Saumya Rajan",
    "designation": "Assistant Director (Acad.)",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 34,
    "name": "Dr. Rajendra Kumar Nayak",
    "designation": "Assistant Director (Acad.)",
    "posting": "RC Guwahati",
    "department": "Regional Centres"
  },
  {
    "id": 35,
    "name": "Dr. Monika Kadiyan",
    "designation": "Assistant Director (Acad.)",
    "posting": "RC Ranchi",
    "department": "Regional Centres"
  },
  {
    "id": 36,
    "name": "Sh. Bipan Singh Mahara",
    "designation": "Assistant Director (Admn.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 37,
    "name": "Smt. Nishu Saini",
    "designation": "Assistant Director (Admn.)",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 38,
    "name": "Sh. L.N.Rastogi",
    "designation": "Assistant Director (Admn.)",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 39,
    "name": "Sh. Mahesh Prasad Saha",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Pune",
    "department": "Regional Centres"
  },
  {
    "id": 40,
    "name": "Sh. Deo Prakash Narayan",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Jammu",
    "department": "Regional Centres"
  },
  {
    "id": 41,
    "name": "Sh. S.K. Pandey",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Bhopal",
    "department": "Regional Centres"
  },
  {
    "id": 42,
    "name": "Sh. R. Baskar",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Chennai",
    "department": "Regional Centres"
  },
  {
    "id": 43,
    "name": "Sh. V. Swaminathan",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Bengaluru",
    "department": "Regional Centres"
  },
  {
    "id": 44,
    "name": "Sh. Surjeet Kumar",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Bhubaneshwar",
    "department": "Regional Centres"
  },
  {
    "id": 45,
    "name": "Sh. Sanjay Kumar",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 46,
    "name": "Sh. Santosh Kumar Limone",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Gangtok",
    "department": "Regional Centres"
  },
  {
    "id": 47,
    "name": "Sh. Mukesh Kumar",
    "designation": "Assistant Director (Admn.)",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 48,
    "name": "Sh. Aaditya Kumar",
    "designation": "Assistant Director (Admn.)",
    "posting": "On Deputation in NCERT",
    "department": "On Deputation"
  },
  {
    "id": 49,
    "name": "Dr. Manoj Kumar Thakur",
    "designation": "Assistant Director (CBC)",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 50,
    "name": "Sh. Chanchal Kumar Singh",
    "designation": "Assistant Director (CBC)",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 51,
    "name": "Sh. Partha Sarathi Ghorai",
    "designation": "Academic Officer (Agriculture)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 52,
    "name": "Sh. Jagjeet Singh",
    "designation": "Academic Officer (Defence Studies)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 53,
    "name": "Sh. Sharvan Kumar Pendyala",
    "designation": "Academic Officer (Fine Art)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 54,
    "name": "Ms. Umang Chauhan",
    "designation": "Academic Officer (Home Science)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 55,
    "name": "Sh. Anand Kumar",
    "designation": "Academic Officer (Sanskrit)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 56,
    "name": "Sh. Aalok Kumar",
    "designation": "Academic Officer (Social Science)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 57,
    "name": "Sh. Ankit Bhatt",
    "designation": "Academic Officer (Yoga)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 58,
    "name": "Ms. Atreyee Sinha",
    "designation": "Academic Officer (English)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 59,
    "name": "Sh. Devant Brahm Shah",
    "designation": "Academic Officer (Special Education)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 60,
    "name": "Sh. Aashish Sodhi",
    "designation": "Academic Officer (Science)",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 61,
    "name": "Dr. Avinash Tripathi",
    "designation": "Academic Officer (Mass Communication)",
    "posting": "Academic/PR Unit",
    "department": "Academic"
  },
  {
    "id": 62,
    "name": "Ms. Alka Singh",
    "designation": "Research & Evaluation Officer",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 63,
    "name": "Sh. Pramod Kumar Tripathi",
    "designation": "Training Officer (Computer/IT)",
    "posting": "CBC",
    "department": "Capacity Building Cell"
  },
  {
    "id": 64,
    "name": "Sh. Suraj Kumar Maurya",
    "designation": "Training Officer (Humanities)",
    "posting": "CBC",
    "department": "Capacity Building Cell"
  },
  {
    "id": 65,
    "name": "Ms. Bhupinder Kaur",
    "designation": "PS to Chairman",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 66,
    "name": "Sh. Pradeep Kumar",
    "designation": "Section Officer",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 67,
    "name": "Sh. Bikram Keshari Rout",
    "designation": "Section Officer",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 68,
    "name": "Sh. Brijesh Singh",
    "designation": "Section Officer",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 69,
    "name": "Sh. Suryakanta Acharya",
    "designation": "Section Officer",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 70,
    "name": "Ms. Rinku Rohilla",
    "designation": "Section Officer",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 71,
    "name": "Smt. Jacinta Barva",
    "designation": "Section Officer",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 72,
    "name": "Sh. Atul Sharma",
    "designation": "Section Officer",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 73,
    "name": "Smt. Anita Dhingra",
    "designation": "Section Officer",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 74,
    "name": "Smt. Sunita Rani",
    "designation": "Section Officer",
    "posting": "Vocational Education",
    "department": "Vocational Education"
  },
  {
    "id": 75,
    "name": "Smt. Kiran Sihmar",
    "designation": "Section Officer",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 76,
    "name": "Smt. Anu Nagpal",
    "designation": "Section Officer",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 77,
    "name": "Sh. Dheeraj Kumar Pandey",
    "designation": "Section Officer",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 78,
    "name": "Sh. Dayal Singh",
    "designation": "Section Officer",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 79,
    "name": "Sh. Suneel Kumar Dhyani",
    "designation": "Section Officer",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 80,
    "name": "Sh. Naveen Nehra",
    "designation": "Assistant Engineer (Civil)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 81,
    "name": "Smt. Sarvesh Kumari",
    "designation": "Hindi Officer",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 82,
    "name": "Smt. Hemlata Jiwal",
    "designation": "Superintendent",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 83,
    "name": "Smt. Anita Rani",
    "designation": "Superintendent",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 84,
    "name": "Sh. Satnarayan",
    "designation": "Superintendent",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 85,
    "name": "Smt. Geeta Kandpal",
    "designation": "Superintendent",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 86,
    "name": "Sh. Subhash Sharma",
    "designation": "Superintendent",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 87,
    "name": "Sh. Karamjit Singh",
    "designation": "Superintendent",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 88,
    "name": "Smt. Geeta Kumari",
    "designation": "Superintendent",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 89,
    "name": "Smt. Sunita Meena",
    "designation": "Superintendent",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 90,
    "name": "Smt. Urmila Kala",
    "designation": "Superintendent",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 91,
    "name": "Sh. Sudarshan Singh",
    "designation": "Superintendent",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 92,
    "name": "Smt. Vatsala Bajaj",
    "designation": "Personal Assistant",
    "posting": "CPO",
    "department": "Chairman Office"
  },
  {
    "id": 93,
    "name": "Smt. Kamal Jeet Kaur",
    "designation": "Personal Assistant",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 94,
    "name": "Sh. Ram Prasad",
    "designation": "Technical Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 95,
    "name": "Smt. Sheeja Biju",
    "designation": "Technical Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 96,
    "name": "Sh. Ashok Kumar Rohilla",
    "designation": "Assistant Librarian",
    "posting": "Academic",
    "department": "Academic"
  },
  {
    "id": 97,
    "name": "Sh. Pramod Srivastava",
    "designation": "EDP Supervisor",
    "posting": "NIOS Hqrs",
    "department": "Administration"
  },
  {
    "id": 98,
    "name": "Sh. Keshab Kumar Singh",
    "designation": "EDP Supervisor",
    "posting": "NIOS Hqrs",
    "department": "Administration"
  },
  {
    "id": 99,
    "name": "Sh. Kuldeep Singh",
    "designation": "EDP Supervisor",
    "posting": "NIOS Hqrs",
    "department": "Administration"
  },
  {
    "id": 100,
    "name": "Sh. Amit Kumar",
    "designation": "EDP Supervisor",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 101,
    "name": "Sh. Vikas",
    "designation": "EDP Supervisor",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 102,
    "name": "Sh. Gaurav Saini",
    "designation": "EDP Supervisor",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 103,
    "name": "Sh. Wahid Ali",
    "designation": "EDP Supervisor",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 104,
    "name": "Smt. Sonika Tyagi",
    "designation": "EDP Supervisor",
    "posting": "CBC",
    "department": "Capacity Building Cell"
  },
  {
    "id": 105,
    "name": "Sh. Anuj Kumar",
    "designation": "EDP Supervisor",
    "posting": "Computer Unit",
    "department": "Computer Unit"
  },
  {
    "id": 106,
    "name": "Sh. Jay Prakash",
    "designation": "EDP Supervisor",
    "posting": "Computer Unit",
    "department": "Computer Unit"
  },
  {
    "id": 107,
    "name": "Sh. Deepak Gola",
    "designation": "EDP Supervisor",
    "posting": "RC Bhopal",
    "department": "Regional Centres"
  },
  {
    "id": 108,
    "name": "Sh. Niraj Kumar Agrahari",
    "designation": "EDP Supervisor",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 109,
    "name": "Sh. Aluru Lokesh Kumar",
    "designation": "EDP Supervisor",
    "posting": "RC Bengaluru",
    "department": "Regional Centres"
  },
  {
    "id": 110,
    "name": "Sh. Amit Kalyan Tiru",
    "designation": "EDP Supervisor",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 111,
    "name": "Sh. Manak Chand Sogra",
    "designation": "EDP Supervisor",
    "posting": "RC Gangtok",
    "department": "Regional Centres"
  },
  {
    "id": 112,
    "name": "Sh. Sanjay Kumar",
    "designation": "EDP Supervisor",
    "posting": "RC Patna",
    "department": "Regional Centres"
  },
  {
    "id": 113,
    "name": "Sh. Brabulin J. Machij",
    "designation": "EDP Supervisor",
    "posting": "RC Kochi",
    "department": "Regional Centres"
  },
  {
    "id": 114,
    "name": "Ms. A Merlin Mary",
    "designation": "EDP Supervisor",
    "posting": "RC Chennai",
    "department": "Regional Centres"
  },
  {
    "id": 115,
    "name": "Sh. Anuj Mishra",
    "designation": "EDP Supervisor",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 116,
    "name": "Sh. Abhishek Pratap Singh",
    "designation": "EDP Supervisor",
    "posting": "RC Hyderabad",
    "department": "Regional Centres"
  },
  {
    "id": 117,
    "name": "Sh. Vivek Kumar Sharma",
    "designation": "EDP Supervisor",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 118,
    "name": "Sh. Sumit Kumar Singh",
    "designation": "EDP Supervisor",
    "posting": "RC Ranchi",
    "department": "Regional Centres"
  },
  {
    "id": 119,
    "name": "Sh. Rajesh Kumar Chaubey",
    "designation": "EDP Supervisor",
    "posting": "RC Bhubaneshwar",
    "department": "Regional Centres"
  },
  {
    "id": 120,
    "name": "Sh. Ashish Goutam",
    "designation": "EDP Supervisor",
    "posting": "RC Raipur",
    "department": "Regional Centres"
  },
  {
    "id": 121,
    "name": "Sh. Vivek Mishra",
    "designation": "EDP Supervisor",
    "posting": "RC Jammu",
    "department": "Regional Centres"
  },
  {
    "id": 122,
    "name": "Sh. Avinash Pal",
    "designation": "EDP Supervisor",
    "posting": "RC Bhopal",
    "department": "Regional Centres"
  },
  {
    "id": 123,
    "name": "Sh. Prashant Tripathi",
    "designation": "EDP Supervisor",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 124,
    "name": "Sh. Pradeep Saini",
    "designation": "EDP Supervisor",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 125,
    "name": "Sh. Anil Kumar",
    "designation": "EDP Supervisor",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 126,
    "name": "Sh. Lovely Kumar",
    "designation": "EDP Supervisor",
    "posting": "RC Pune",
    "department": "Regional Centres"
  },
  {
    "id": 127,
    "name": "Sh. Radhey Shyam Sihag",
    "designation": "EDP Supervisor",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 128,
    "name": "Sh. Awdesh Kumar",
    "designation": "EDP Supervisor",
    "posting": "RC Guwahati",
    "department": "Regional Centres"
  },
  {
    "id": 129,
    "name": "Sh. Suraj Kumar Singh",
    "designation": "EDP Supervisor",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 130,
    "name": "Sh. Viswamsetty Ashok Kumar",
    "designation": "EDP Supervisor",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 131,
    "name": "Sh. Gaurav Goel",
    "designation": "EDP Supervisor",
    "posting": "RC Hyderabad",
    "department": "Regional Centres"
  },
  {
    "id": 132,
    "name": "Sh. Sunish Kumar Singhal",
    "designation": "EDP Supervisor",
    "posting": "On Deputation to WCI",
    "department": "On Deputation"
  },
  {
    "id": 133,
    "name": "Sh. R. Srinivasa Rao",
    "designation": "Editor (Media)",
    "posting": "Media",
    "department": "Media"
  },
  {
    "id": 134,
    "name": "Dr. Vinod Kumar Upadhyay",
    "designation": "Cameraman (Media)",
    "posting": "Media",
    "department": "Media"
  },
  {
    "id": 135,
    "name": "Sh. Pradeep Giri",
    "designation": "Jr. Engineer (Elec.)",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 136,
    "name": "Dr. Indra Jit Singh",
    "designation": "Production Assistant (Media)",
    "posting": "Media",
    "department": "Media"
  },
  {
    "id": 137,
    "name": "Sh. Gurpreet Singh Anand",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 138,
    "name": "Sh. Ashok Kumar",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 139,
    "name": "Sh. Banwari Lal",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 140,
    "name": "Sh. Dinesh Kumar Chakarvarti",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 141,
    "name": "Sh. Rakesh Kumar",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 142,
    "name": "Sh. Ajit Singh Arya",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 143,
    "name": "Sh. Mukesh Rawat",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 144,
    "name": "Sh. Sushil Kumar Verma",
    "designation": "Assistant",
    "posting": "CVO",
    "department": "Administration"
  },
  {
    "id": 145,
    "name": "Sh. Pankaj Kumar",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 146,
    "name": "Sh. Sushil Kumar",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 147,
    "name": "Sh. Avkash Prashar",
    "designation": "Assistant",
    "posting": "PR Unit",
    "department": "Administration"
  },
  {
    "id": 148,
    "name": "Sh. Ravi Ranjan Kumar",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 149,
    "name": "Sh. Prashant Saroha",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 150,
    "name": "Smt. Barkha Rajput",
    "designation": "Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 151,
    "name": "Smt. Shaila",
    "designation": "Assistant",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 152,
    "name": "Sh. Mukesh Kumar",
    "designation": "Assistant",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 153,
    "name": "Sh. Rajesh Verma",
    "designation": "Assistant",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 154,
    "name": "Sh. Shailendra Kr Srivastava",
    "designation": "Assistant",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 155,
    "name": "Sh. Raj Kumar-I",
    "designation": "Assistant",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 156,
    "name": "Sh. Surender Rana",
    "designation": "Assistant",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 157,
    "name": "Smt. Sunita",
    "designation": "Assistant",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 158,
    "name": "Sh. Sundeep",
    "designation": "Assistant",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 159,
    "name": "Sh. Joginder Singh",
    "designation": "Assistant",
    "posting": "RC Jammu",
    "department": "Regional Centres"
  },
  {
    "id": 160,
    "name": "Sh. Ramesh Kumar",
    "designation": "Assistant",
    "posting": "RC Bhubaneshwar",
    "department": "Regional Centres"
  },
  {
    "id": 161,
    "name": "Sh. Raj Kumar-II",
    "designation": "Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 162,
    "name": "Sh. Pankaj Bhayana",
    "designation": "Assistant",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 163,
    "name": "Sh. Padam Bahadur Rawat",
    "designation": "Assistant",
    "posting": "RC Gangtok",
    "department": "Regional Centres"
  },
  {
    "id": 164,
    "name": "Sh. Virendra Kumar Sharma",
    "designation": "Assistant",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 165,
    "name": "Sh. Hitesh Kumar Dixit",
    "designation": "Assistant",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 166,
    "name": "Sh. Surendra Kumar",
    "designation": "Assistant",
    "posting": "RC Pune",
    "department": "Regional Centres"
  },
  {
    "id": 167,
    "name": "Sh. Vinayak Ranade",
    "designation": "Assistant",
    "posting": "RC Kochi",
    "department": "Regional Centres"
  },
  {
    "id": 168,
    "name": "Smt. Sneh Lata",
    "designation": "Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 169,
    "name": "Sh. Ravi Kumar",
    "designation": "Assistant",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 170,
    "name": "Sh. Santanu Sinha",
    "designation": "Assistant",
    "posting": "RC Gangtok",
    "department": "Regional Centres"
  },
  {
    "id": 171,
    "name": "Sh. S. Narsimha Raju",
    "designation": "Assistant",
    "posting": "RC Hyderabad",
    "department": "Regional Centres"
  },
  {
    "id": 172,
    "name": "Sh. Rajesh Kumar Sinha",
    "designation": "Assistant",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 173,
    "name": "Ms. Priya Bharti",
    "designation": "Assistant",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 174,
    "name": "Sh. Vijay Kumar Mehto",
    "designation": "Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 175,
    "name": "Sh. Satish Kumar",
    "designation": "Assistant",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 176,
    "name": "Sh. Alok Kumar Chandra",
    "designation": "Assistant",
    "posting": "RC Patna",
    "department": "Regional Centres"
  },
  {
    "id": 177,
    "name": "Sh. Sumit Kataria",
    "designation": "Assistant",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 178,
    "name": "Sh. Krishan Kumar",
    "designation": "Assistant",
    "posting": "RC Pune",
    "department": "Regional Centres"
  },
  {
    "id": 179,
    "name": "Sh. Anuj Gupta",
    "designation": "Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 180,
    "name": "Sh. Surender Manjhi",
    "designation": "Assistant",
    "posting": "RC Ranchi",
    "department": "Regional Centres"
  },
  {
    "id": 181,
    "name": "Sh. Lenthang David Khongsai",
    "designation": "Assistant",
    "posting": "RC Guwahati",
    "department": "Regional Centres"
  },
  {
    "id": 182,
    "name": "Sh. Randhir Kumar",
    "designation": "Assistant",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 183,
    "name": "Sh. Agapit Toppo",
    "designation": "Assistant",
    "posting": "RC Ranchi",
    "department": "Regional Centres"
  },
  {
    "id": 184,
    "name": "Sh. Manoj Chhapola",
    "designation": "Assistant",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 185,
    "name": "Ms. Jagriti Yadav",
    "designation": "Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 186,
    "name": "Smt. Nazia Parveen",
    "designation": "Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 187,
    "name": "Smt. Rama Sundri",
    "designation": "Assistant",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 188,
    "name": "Smt. Sweety Bangia",
    "designation": "Internal/Junior Auditor",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 189,
    "name": "Sh. Amit Kumar",
    "designation": "Internal/Junior Auditor",
    "posting": "On Deputation to NBEMS",
    "department": "On Deputation"
  },
  {
    "id": 190,
    "name": "Sh. Prem Sagar",
    "designation": "Stenographer",
    "posting": "CPO",
    "department": "Chairman Office"
  },
  {
    "id": 191,
    "name": "Smt. Anjanee Kumari",
    "designation": "Stenographer",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 192,
    "name": "Smt. Dimple Goel",
    "designation": "Stenographer",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 193,
    "name": "Sh. Pankaj",
    "designation": "Stenographer",
    "posting": "Student Support Services",
    "department": "Student Support Services"
  },
  {
    "id": 194,
    "name": "Sh. Sonu Kumar",
    "designation": "Junior Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 195,
    "name": "Sh. Avi Pawar",
    "designation": "Junior Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 196,
    "name": "Sh. Bhavish",
    "designation": "Junior Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 197,
    "name": "Sh. Madan Pal Singh",
    "designation": "Junior Assistant",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 198,
    "name": "Ms. Loveleen Khanna",
    "designation": "Junior Assistant",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 199,
    "name": "Sh. Raj Singh-II",
    "designation": "Junior Assistant",
    "posting": "Evaluation",
    "department": "Evaluation"
  },
  {
    "id": 200,
    "name": "Sh. Arun Kujur",
    "designation": "Junior Assistant",
    "posting": "RC Raipur",
    "department": "Regional Centres"
  },
  {
    "id": 201,
    "name": "Sh. Ashok Kumar Parmar",
    "designation": "Junior Assistant",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 202,
    "name": "Sh. S. Baskar",
    "designation": "Junior Assistant",
    "posting": "RC Chennai",
    "department": "Regional Centres"
  },
  {
    "id": 203,
    "name": "Smt. Ramvati",
    "designation": "Junior Assistant",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 204,
    "name": "Sh. Raj Chaurasiya",
    "designation": "Junior Assistant",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 205,
    "name": "Sh. Tikam Ram",
    "designation": "Junior Assistant",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 206,
    "name": "Sh. Sachin Sharma",
    "designation": "Junior Assistant",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 207,
    "name": "Sh. Khemraj Jangid",
    "designation": "Junior Assistant",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 208,
    "name": "Sh. Sandip Kumar",
    "designation": "Junior Assistant",
    "posting": "RC Bhubaneshwar",
    "department": "Regional Centres"
  },
  {
    "id": 209,
    "name": "Sh. Digambar Arya",
    "designation": "Junior Assistant",
    "posting": "RC Dehradun",
    "department": "Regional Centres"
  },
  {
    "id": 210,
    "name": "Sh. Aaditya Kumar",
    "designation": "Junior Assistant",
    "posting": "RC Guwahati",
    "department": "Regional Centres"
  },
  {
    "id": 211,
    "name": "Ms. Mona Kumari",
    "designation": "Junior Assistant",
    "posting": "RC Hyderabad",
    "department": "Regional Centres"
  },
  {
    "id": 212,
    "name": "Ms. Kirti Yadav",
    "designation": "Junior Assistant",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 213,
    "name": "Sh. Prabhat Kumar Vimal",
    "designation": "Junior Assistant",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 214,
    "name": "Sh. Anand Raman",
    "designation": "Junior Assistant",
    "posting": "RC Guwahati",
    "department": "Regional Centres"
  },
  {
    "id": 215,
    "name": "Sh. Harshit Saxena",
    "designation": "Junior Assistant",
    "posting": "RC Chennai",
    "department": "Regional Centres"
  },
  {
    "id": 216,
    "name": "Sh. Anoop Kumar Gupta",
    "designation": "Junior Assistant",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 217,
    "name": "Sh. Suraj Singh",
    "designation": "Junior Assistant",
    "posting": "RC Raipur",
    "department": "Regional Centres"
  },
  {
    "id": 218,
    "name": "Sh. Ram Chandra Dandoria",
    "designation": "Junior Assistant",
    "posting": "RC Kochi",
    "department": "Regional Centres"
  },
  {
    "id": 219,
    "name": "Sh. Sohit Kumar",
    "designation": "Junior Assistant",
    "posting": "RC Pune",
    "department": "Regional Centres"
  },
  {
    "id": 220,
    "name": "Sh. Sumit Kumar",
    "designation": "Junior Assistant",
    "posting": "RC Jammu",
    "department": "Regional Centres"
  },
  {
    "id": 221,
    "name": "Sh. Kirtay Prakash",
    "designation": "Junior Assistant",
    "posting": "RC Patna",
    "department": "Regional Centres"
  },
  {
    "id": 222,
    "name": "Sh. Abhishek Shukla",
    "designation": "Junior Assistant",
    "posting": "RC Ranchi",
    "department": "Regional Centres"
  },
  {
    "id": 223,
    "name": "Sh. Ravinder",
    "designation": "Junior Assistant",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 224,
    "name": "Ms Pooja",
    "designation": "Junior Assistant",
    "posting": "RC Prayagraj",
    "department": "Regional Centres"
  },
  {
    "id": 225,
    "name": "Sh. Jay Pathak",
    "designation": "Junior Assistant",
    "posting": "RC Bhopal",
    "department": "Regional Centres"
  },
  {
    "id": 226,
    "name": "Sh. Jitendra Singh",
    "designation": "Junior Assistant",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 227,
    "name": "Sh. Yogesh Kumar",
    "designation": "Junior Assistant",
    "posting": "RC Gangtok",
    "department": "Regional Centres"
  },
  {
    "id": 228,
    "name": "Sh. Sourabh Pakharia",
    "designation": "Junior Assistant",
    "posting": "RC Bhubaneshwar",
    "department": "Regional Centres"
  },
  {
    "id": 229,
    "name": "Sh. Ajay Kumar Satttavan",
    "designation": "Junior Assistant",
    "posting": "RC Bengaluru",
    "department": "Regional Centres"
  },
  {
    "id": 230,
    "name": "Ms. Pooja",
    "designation": "Junior Assistant",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 231,
    "name": "Sh. Manoj Kumar Kajala",
    "designation": "Junior Assistant",
    "posting": "RC Kochi",
    "department": "Regional Centres"
  },
  {
    "id": 232,
    "name": "Sh. Suresh Kumar",
    "designation": "Staff Car Driver",
    "posting": "CPO",
    "department": "Chairman Office"
  },
  {
    "id": 233,
    "name": "Sh. Jaipal Singh",
    "designation": "Photocopier Operator",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 234,
    "name": "Sh. S.Sathiah",
    "designation": "MTS",
    "posting": "CPO",
    "department": "Chairman Office"
  },
  {
    "id": 235,
    "name": "Sh. Devi Singh",
    "designation": "MTS",
    "posting": "Administration",
    "department": "Administration"
  },
  {
    "id": 236,
    "name": "Ms Anju",
    "designation": "MTS",
    "posting": "RC Delhi",
    "department": "Regional Centres"
  },
  {
    "id": 237,
    "name": "Sh. Rinku Meena",
    "designation": "MTS",
    "posting": "RC Jaipur",
    "department": "Regional Centres"
  },
  {
    "id": 238,
    "name": "Sh. Jagat Singh",
    "designation": "MTS",
    "posting": "RC Gandhi Nagar",
    "department": "Regional Centres"
  },
  {
    "id": 239,
    "name": "Sh. Virender Kumar",
    "designation": "MTS",
    "posting": "RC Patna",
    "department": "Regional Centres"
  },
  {
    "id": 240,
    "name": "Sh. Mahaveer",
    "designation": "MTS",
    "posting": "RC Bhopal",
    "department": "Regional Centres"
  },
  {
    "id": 241,
    "name": "Sh. Mohit",
    "designation": "MTS",
    "posting": "RC Chennai",
    "department": "Regional Centres"
  },
  {
    "id": 242,
    "name": "Sh. Dimple",
    "designation": "MTS",
    "posting": "RC Kolkata",
    "department": "Regional Centres"
  },
  {
    "id": 243,
    "name": "Sh. Ashish",
    "designation": "MTS",
    "posting": "RC Ranchi",
    "department": "Regional Centres"
  },
  {
    "id": 244,
    "name": "Sh. K. Ganasekaran",
    "designation": "MTS",
    "posting": "RC Bengaluru",
    "department": "Regional Centres"
  },
  {
    "id": 245,
    "name": "Sh. Sonu",
    "designation": "MTS",
    "posting": "RC Raipur",
    "department": "Regional Centres"
  },
  {
    "id": 246,
    "name": "Sh. Sahil",
    "designation": "MTS",
    "posting": "RC Chandigarh",
    "department": "Regional Centres"
  },
  {
    "id": 247,
    "name": "Sh. Amresh",
    "designation": "Mali",
    "posting": "Administration",
    "department": "Administration"
  }
];

export const ACADEMIC_STAFF_BRIEF: AcademicStaffBrief[] = [
  {
    "name": "Dr. Rajiv Kumar Singh",
    "role": "Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Kaushalya Barik",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Bal Krishan Rai",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Ms. Rachna Bhatia",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Rajeev Prasad",
    "role": "Deputy Director (Academic) & RD",
    "department": "Academic Department"
  },
  {
    "name": "Sh. Ram Narayan Meena",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Alok Kumar Gupta",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Azmat Noori",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Smt. Tarun",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Sh. Sukanta Kumar Mahapatra",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Rajendra Kumar Nayak",
    "role": "Assistant Director (Academic) & RD",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Manish Chugh",
    "role": "Deputy Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Saumya Rajan",
    "role": "Assistant Director (Academic) & RD",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Shoaib Raza Khan",
    "role": "Assistant Director (Academic)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Chunnu Prasad",
    "role": "Academic Officer (Pol. Science)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Manoj Kumar Thakur",
    "role": "Research and Evaluation Officer",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Piyush Prasad",
    "role": "Academic Officer (Accounts)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Sanghmitra Suryapani",
    "role": "Academic Officer (Biology)",
    "department": "Academic Department"
  },
  {
    "name": "Ms. Madhur Bhatia",
    "role": "Academic Officer (Teacher Education)",
    "department": "Academic Department"
  },
  {
    "name": "Dr. Monika Kadiyan",
    "role": "Academic Officer (Hindi)",
    "department": "Academic Department"
  },
  {
    "name": "Sh. Anshul Kharbanda",
    "role": "Academic Officer (Accountancy)",
    "department": "Academic Department"
  },
  {
    "name": "Smt. Anitha Nair",
    "role": "Deputy Director (Academic)",
    "department": "Vocational Department"
  },
  {
    "name": "Ms. Shivali Chawla",
    "role": "Assistant Director",
    "department": "Vocational Department"
  },
  {
    "name": "Dr. (Ms.) Praveen Chauhan",
    "role": "Assistant Director (Academic)",
    "department": "Vocational Department"
  },
  {
    "name": "Dr. Neelima Pant",
    "role": "Assistant Director (Academic)",
    "department": "Vocational Department"
  },
  {
    "name": "Ms. Radhika B.",
    "role": "Deputy Director (Academic) / ICT",
    "department": "Vocational Department"
  },
  {
    "name": "Sh. V. Satish",
    "role": "Academic Officer (Paramedical)",
    "department": "Vocational Department"
  }
];
