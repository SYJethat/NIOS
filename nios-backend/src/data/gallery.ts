export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
}

export interface VideoResource {
  id: string;
  title: string;
  category: string;
  duration: string;
  url: string;
  thumbnail: string;
  description: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g-1",
    src: "/images/gallery/gallery-1.jpg",
    title: "NIOS Academic & Institutional Conference",
    category: "Events & Seminars",
    caption: "National seminar and academic consultation at NIOS Headquarters, NOIDA.",
  },
  {
    id: "g-2",
    src: "/images/gallery/gallery-2.jpg",
    title: "Learner Orientation & Workshop",
    category: "Academic Programmes",
    caption: "Interactive workshop for coordinators and academic facilitators.",
  },
  {
    id: "g-3",
    src: "/images/gallery/gallery-3.jpg",
    title: "Vocational Skill Demonstration",
    category: "Vocational Education",
    caption: "Hands-on vocational skill training and assessment session.",
  },
  {
    id: "g-4",
    src: "/images/gallery/gallery-4.jpg",
    title: "NIOS Foundation & Cultural Programme",
    category: "Institutional Life",
    caption: "Annual institutional celebration and cultural showcase.",
  },
  {
    id: "g-5",
    src: "/images/gallery/gallery-5.jpg",
    title: "Regional Centre Coordinators Meet",
    category: "Regional Centres",
    caption: "Pan-India Regional Directors and Study Centre coordinators conference.",
  },
  {
    id: "g-6",
    src: "/images/gallery/gallery-6.jpg",
    title: "Digital Learning & Media Production",
    category: "Digital Initiatives",
    caption: "NIOS Media Unit telecast and e-learning content studio.",
  },
];

export const VIDEO_RESOURCES: VideoResource[] = [
  {
    id: "v-1",
    title: "Online Admission Procedure — Step-by-Step Guide for Learners",
    category: "Admission Guidance",
    duration: "08:45",
    url: "https://www.nios.ac.in/student-information-section/admission-procedure-videos.aspx",
    thumbnail: "/images/gallery/gallery-2.jpg",
    description: "Official walkthrough of Stream I–IV online registration on the SDMIS portal.",
  },
  {
    id: "v-2",
    title: "PM e-VIDYA & SWAYAM Prabha — Live Academic Telecast Lessons",
    category: "Academic Telecast",
    duration: "Live / On-Demand",
    url: "https://www.youtube.com/@NIOSLive",
    thumbnail: "/images/gallery/gallery-6.jpg",
    description: "Curriculum-aligned video lectures for Secondary and Senior Secondary learners.",
  },
  {
    id: "v-3",
    title: "Indian Sign Language (ISL) Video Lessons for Inclusive Education",
    category: "Inclusive Learning",
    duration: "Series",
    url: "https://www.youtube.com/@NIOSLive",
    thumbnail: "/images/hero/hero-4.jpg",
    description: "Sign-language interpreted educational modules produced by NIOS Media Unit.",
  },
  {
    id: "v-4",
    title: "Mukta Vidya Vani — Live Interactive Audio & Video Counselling",
    category: "NIOS Media Unit",
    duration: "Broadcast",
    url: "https://www.nios.ac.in/mukta-vidya-vani.aspx",
    thumbnail: "/images/gallery/gallery-5.jpg",
    description: "Daily interactive subject counselling and exam preparation sessions for learners.",
  },
  {
    id: "v-5",
    title: "Vocational Skill Training & Practical Lab Demonstrations",
    category: "Vocational Education",
    duration: "Workshop",
    url: "https://voc.nios.ac.in/",
    thumbnail: "/images/hero/hero-3.jpg",
    description: "Hands-on vocational skill modules across IT, Electronics, Yoga, and Health.",
  },
];
