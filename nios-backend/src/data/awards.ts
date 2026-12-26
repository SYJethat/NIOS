export interface AwardDetail {
  id: string;
  slug?: string;
  year: string;
  title: string;
  category: string;
  paragraphs: string[];
  images: string[];
  officialUrl?: string;
}

export const AWARDS_DATA: AwardDetail[] = [
  {
    id: "unesco-2021",
    slug: "unesco-2021",
    year: "2021",
    title:
      "UNESCO International Literacy Prize was Awarded to NIOS for Innovation in Education",
    category: "International Recognition",
    paragraphs: [
      "The National Institute of Open Schooling (NIOS) was conferred the prestigious UNESCO King Sejong Literacy Prize 2021 for its innovative use of technology and Indian Sign Language (ISL)-based inclusive learning resources to empower learners with disabilities across India.",
      "The award ceremony celebrated NIOS's pioneering digital education initiatives reaching marginalized and differently-abled learners nationwide.",
    ],
    images: [
      "/images/awards/unesco-2021-img_5527-min.jpg",
      "/images/awards/unesco-2021-img_5562-min.jpg",
      "/images/awards/unesco-2021-img_5575-min.jpg",
      "/images/awards/unesco-2021-img_5592-min.jpg",
      "/images/awards/unesco-2021-img_5600-min.jpg",
      "/images/awards/unesco-2021-img_5621-min.jpg",
      "/images/awards/unesco-2021-img_5627-min.jpg",
      "/images/awards/unesco-2021-img_5634-min.jpg",
    ],
    officialUrl: "https://www.nios.ac.in/photo_gallery/Award_Ceremony_UNESCO_2021.html",
  },
  {
    id: "web-ratna-2014",
    slug: "web-ratna-2014",
    year: "2014",
    title: "Web Ratna Awards 2014",
    category: "Digital Governance",
    paragraphs: [
      "National Institute of Open Schooling (NIOS) has been awarded Web Ratna Awards 2014 Silver Icon under the category of Citizen Centric Service instituted by the Department of Electronics and IT (DeitY), Ministry of Communications & IT (MC&IT) and National Informatics Centre (NIC), Government of India. The award acknowledges exemplary initiatives and practices in the realm of e-Governance for dissemination of information & services and honours excellence in e-Governance initiatives through the Web.",
      "Hon'ble Minister of Communications and Information Technology Shri Ravi Shankar Prasad felicitated the winners. Sh. Ram Sevak Sharma, Secretary, Department of Electronics & Information Technology, was present at the award presentation ceremony on 25th March 2015 at India Habitat Centre, New Delhi. NIOS was selected for its outstanding work for the e-Governance initiative through NIOS Online, and the award was received by Secretary, NIOS along with his team.",
    ],
    images: [
      "/images/awards/web-ratna-2014-webratnacertificate1.jpg",
      "/images/awards/web-ratna-2014-2.jpg",
    ],
    officialUrl: "https://www.nios.ac.in/felicitationsawards/web-ratna-award-2014.aspx",
  },
  {
    id: "pwd-2012",
    slug: "pwd-2012",
    year: "2012",
    title:
      "National Award for the Empowerment of Persons with Disabilities, 2012 for Best Accessible Website",
    category: "Accessibility Excellence",
    paragraphs: [
      "National Institute of Open Schooling (NIOS) received the National Award for the Empowerment of Persons with Disabilities, 2012 instituted by the Ministry of Social Justice and Empowerment, Govt. of India. NIOS won this award under the category of Best Accessible Website for making www.nios.ac.in completely accessible for persons with disabilities.",
      "The NIOS website meets the Guidelines for Indian Government Websites (GIGW) and adheres to Level AA of the Web Content Accessibility Guidelines (WCAG 2.0) of the World Wide Web Consortium (W3C). The website is bilingual in Hindi and English, with provisions for Screen Reader, text size controls, and color contrast schemes for differently-abled learners.",
      "The National Awards for Empowerment of Persons with Disabilities, 2012 was conferred by the Hon'ble President of India at Vigyan Bhavan, New Delhi on 6th February 2013. Dr. S. S. Jena, Chairman, NIOS received the award.",
    ],
    images: [
      "/images/awards/pwd-2012-pnationalaward01.jpg",
      "/images/awards/pwd-2012-pnationalaward02.jpg",
    ],
    officialUrl:
      "https://www.nios.ac.in/felicitationsawards/national-award-for-the-empowerment-of-persons-with-disabilities,-2012-for-best-accessible-website.aspx",
  },
  {
    id: "toi-2012",
    slug: "toi-2012",
    year: "2012",
    title: "NIOS wins The Times of India Social Impact Award 2012",
    category: "Social Impact",
    paragraphs: [
      "National Institute of Open Schooling (NIOS) was selected as the winner of The Times of India Social Impact Award 2012 (in partnership with J.P. Morgan) in the Education segment under the Government Category.",
      "The award recognizes the magnificent work done by institutions making a transformative impact on society, honouring NIOS's contribution in imparting academic and vocational education to millions of out-of-school learners.",
      "The award was presented at a ceremony attended by Hon'ble President Pranab Mukherjee and received by NIOS Chairperson Dr. S. S. Jena.",
    ],
    images: [
      "/images/awards/toi-2012-toi_social_imapact_award.jpg",
      "/images/awards/toi-2012-toisia.jpg",
      "/images/awards/toi-2012-p29awardsanindya.jpg",
      "/images/awards/toi-2012-paper-cutting.jpg",
    ],
    officialUrl:
      "https://www.nios.ac.in/felicitationsawards/nios-wins-times-of-india-social-impact-award-2012.aspx",
  },
  {
    id: "web-ratna-2012",
    slug: "web-ratna-2012",
    year: "2012",
    title: "Web Ratna Awards 2012",
    category: "Digital Governance",
    paragraphs: [
      "National Institute of Open Schooling (NIOS) was awarded the Web Ratna Awards 2012 Platinum Icon under the category of Outstanding Web Content, instituted by the Department of Electronics and IT (DeitY), Ministry of Communications & IT (MC&IT) and National Informatics Centre (NIC), Government of India.",
      "Hon'ble Minister of Communications and Information Technology Shri Kapil Sibal felicitated the winners at the award presentation ceremony on 10th December 2012 at Dr. D.S. Kothari Auditorium, DRDO Bhawan, New Delhi. The award was received by Dr. S. S. Jena, Chairman, NIOS along with his team.",
    ],
    images: [
      "/images/awards/web-ratna-2012-web_ratna_award_received_by_nios_team.jpg",
      "/images/awards/web-ratna-2012-web_ratna_certificate.jpg",
    ],
    officialUrl:
      "https://www.nios.ac.in/felicitationsawards/nios-receives-web-ratna-awards-2012.aspx",
  },
  {
    id: "manthan-2012",
    slug: "manthan-2012",
    year: "2012",
    title: "Manthan Awards 2012 — South Asia & Asia Pacific",
    category: "Digital Inclusion",
    paragraphs: [
      "National Institute of Open Schooling (NIOS) was selected as the winner of the 9th Manthan Award — South Asia & Asia Pacific 2012 instituted by Digital Empowerment Foundation (DEF) in partnership with World Summit Award and Department of Information Technology, Govt. of India.",
      "NIOS was selected as winner for its NIOS Online initiatives under the category of e-Education & Learning. The award consists of a Manthan Trophy and certificate recognizing NIOS's ICT initiatives, conferred at India Habitat Centre on 1st December 2012.",
    ],
    images: [
      "/images/awards/manthan-2012-i-am-a-winner.png",
      "/images/awards/manthan-2012-123.jpg",
      "/images/awards/manthan-2012-p2.jpg",
    ],
    officialUrl:
      "https://www.nios.ac.in/felicitationsawards/nios-wins-9th-manthan-award.aspx",
  },
  {
    id: "ncpedp-2012",
    slug: "ncpedp-2012",
    year: "2012",
    title: "NCPEDP Mphasis Universal Design Awards 2012",
    category: "Universal Design",
    paragraphs: [
      "National Institute of Open Schooling (NIOS) was awarded the NCPEDP - Mphasis Universal Design Award 2012 instituted by the National Centre for Promotion of Employment for Disabled People.",
      "Conferred by Sh. Mukul Wasnik, Hon'ble Minister for Social Justice and Empowerment, Govt. of India on 14th August 2012, the award recognized NIOS's remarkable work for learners with disabilities through ICT by making www.nios.ac.in completely accessible and operating Special Accredited Institutions for Education of the Disadvantaged (SAIED).",
      "On receiving the award, Sh. U. N. Khaware, Secretary, NIOS highlighted that the flexibilities of open schooling provide an ideal, dignified learning environment for learners with disabilities.",
    ],
    images: [],
    officialUrl:
      "https://www.nios.ac.in/felicitationsawards/nios-receives-ncpedp-mphasis-universal-design-awards-2012.aspx",
  },
  {
    id: "egov-2009",
    slug: "egov-2009",
    year: "2008–09",
    title: "e-Governance Award 2008–09 (NIOS Online Ni-On Project)",
    category: "e-Governance",
    paragraphs: [
      "NIOS won the National Award for e-Governance 2008–09 Silver Icon for Excellence in Government Process Re-engineering, instituted by the Government of India, Department of Administrative Reforms and Public Grievances & Department of Information Technology.",
      "The strategy adopted for 'Reaching the Unreached' was implemented through the NIOS Online (Ni-On) project, launched on 3rd July 2007 by Hon'ble Minister of HRD Sh. Arjun Singh, introducing major digital reforms across admissions and operations.",
    ],
    images: [
      "/images/awards/egov-2009-egov.jpg",
      "/images/awards/egov-2009-egov1.jpg",
      "/images/awards/egov-2009-egov2.jpg",
    ],
    officialUrl: "https://www.nios.ac.in/felicitationsawards/e-governance-award.aspx",
  },
  {
    id: "ugc-cec-2001",
    year: "2001",
    title:
      "Best Video Programme on Technical Sound on 14th UGC-CEC All India Children's Educational Festival 2001",
    category: "Educational Media",
    paragraphs: [],
    images: [],
  },
  {
    id: "col-1999",
    year: "1999",
    title:
      "Commonwealth of Learning's Award of Excellence for Institutional Achievements in Distance Education — PCF March 1999",
    category: "International Recognition",
    paragraphs: [],
    images: [],
  },
];
