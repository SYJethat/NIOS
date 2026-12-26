import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import { INITIAL_SUCCESS_STORIES } from "../src/lib/success-stories-db";

// Load .env.local if present
function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), ".env.local"));

// Import all 24 data modules
import { ABOUT_SUBPAGES } from "../src/data/about-pages";
import { ACADEMICS_SCRAPED_DATA } from "../src/data/academics-pages";
import { AWARDS_DATA } from "../src/data/awards";
import { CONTACT_SCRAPED_DATA } from "../src/data/contact-pages";
import { COURSE_MATERIALS } from "../src/data/course-materials";
import { DEPARTMENTS } from "../src/data/departments";
import { DOCUMENTS } from "../src/data/documents";
import {
  RESULT_LINKS,
  EXAM_DATESHEETS,
  EXAM_NOTIFICATIONS_ORDERS,
} from "../src/data/exam-results";
import { FACULTY_PROFILES } from "../src/data/faculty-profiles";
import { FOOTER_DATA } from "../src/data/footer";
import { GALLERY_ALBUMS } from "../src/data/gallery-albums";
import { GALLERY_PHOTOS, VIDEO_RESOURCES } from "../src/data/gallery";
import {
  HERO_SLIDES,
  QUICK_ACCESS_ITEMS,
  OFFICIAL_PORTALS,
  GOVERNMENT_LINKS,
} from "../src/data/homepage";
import {
  VIDEO_GALLERY_ITEMS,
  AUDIO_GALLERY_ITEMS,
} from "../src/data/media-gallery";
import { MAIN_NAVIGATION } from "../src/data/navigation";
import { NOTIFICATIONS } from "../src/data/notifications";
import { ACADEMIC_PROGRAMMES } from "../src/data/programmes";
import { REGIONAL_CENTRES } from "../src/data/regional-centres";
import { RTI_PAGES } from "../src/data/rti-disclosures";
import { SITEMAP_SUBPAGES } from "../src/data/sitemap-pages";
import {
  NIOS_STAFF_LIST,
  ACADEMIC_STAFF_BRIEF,
} from "../src/data/staff-list";
import {
  TMA_SECONDARY_SUBJECTS,
  TMA_SR_SECONDARY_SUBJECTS,
  TMA_REGIONAL_MEDIUMS,
} from "../src/data/tma-data";
import {
  VACANCY_ITEMS,
  DIRECT_GROUP_A_POSTS,
  DEPUTATION_34_POSTS,
} from "../src/data/vacancies";
import {
  ARCHIVE_ITEMS,
  BHARATIYA_BHASHA_POSTS,
  BRIDGE_COURSE_POSTS,
} from "../src/data/vacancy-archive";

const WHATS_NEW_SEED = [
  {
    id: "wn-1",
    date_label: "27 November 2026",
    title:
      "NIOS launches AI-Driven Learning Management System (LMS) & interactive digital content initiative for Secondary and Senior Secondary learners.",
    image_url: "/images/gallery/gallery-1.jpg",
    href: "/notifications",
    external: 0,
  },
  {
    id: "wn-2",
    date_label: "6 November 2026",
    title:
      "AICTE issues formal circular reaffirming nationwide recognition of NIOS qualifications for admission into AICTE-approved technical institutions.",
    image_url: "/images/gallery/gallery-2.jpg",
    href: "https://www.nios.ac.in/media/documents/notification/yr2025/Misc/AICTE_NIOS.pdf",
    external: 1,
  },
  {
    id: "wn-3",
    date_label: "18 October 2026",
    title:
      "Pan-India Vocational Skill Demonstration & Accreditation workshop held at NIOS Headquarters, NOIDA for AVI coordinators.",
    image_url: "/images/gallery/gallery-3.jpg",
    href: "/vocational",
    external: 0,
  },
  {
    id: "wn-4",
    date_label: "4 October 2026",
    title:
      "Regional Directors & Study Centre Coordinators Annual Meet concludes with roadmap for Stream I–IV learner support expansion.",
    image_url: "/images/gallery/gallery-5.jpg",
    href: "/regional-centres",
    external: 0,
  },
  {
    id: "wn-5",
    date_label: "22 September 2026",
    title:
      "NIOS Media Unit expands PM e-VIDYA & Indian Sign Language (ISL) video modules for inclusive open schooling.",
    image_url: "/images/gallery/gallery-6.jpg",
    href: "/gallery",
    external: 0,
  },
];

const HOLIDAYS_SEED = [
  { holiday_date: "2026-01-26", title: "Republic Day", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-03-04", title: "Holi", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-03-21", title: "Id-ul-Fitr", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-03-27", title: "Ram Navami", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-03-31", title: "Mahavir Jayanti", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-04-03", title: "Good Friday", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-05-01", title: "Buddha Purnima", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-05-27", title: "Id-ul-Zuha (Bakrid)", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-06-26", title: "Muharram", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-08-15", title: "Independence Day", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-08-26", title: "Milad-un-Nabi", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-09-04", title: "Janmashtami", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-10-02", title: "Mahatma Gandhi's Birthday", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-10-20", title: "Dussehra (Vijay Dashami)", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-11-08", title: "Diwali (Deepavali)", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-11-24", title: "Guru Nanak's Birthday", category: "Gazetted Holiday", year: 2026 },
  { holiday_date: "2026-12-25", title: "Christmas Day", category: "Gazetted Holiday", year: 2026 },
];

const SUCCESS_STORIES_SEED = [
  {
    id: "arjun-sharma",
    learner_name: "Arjun Sharma",
    enrolment_no: "M080848223558",
    course: "Senior Secondary (Academic)",
    achievement: "Soka University, Japan",
    story_text:
      "Arjun Sharma (M080848223558) is currently studying at DPS Bangalore South, in the NIOS stream. Post completing his Senior Secondary exams in April 2024, he plans to pursue Business Administration and has enrolled himself at Soka University, Japan for the Business Administration Program.",
    photo_url: "/images/stories/arjun-sharma.jpg",
    report_pdf_url: "https://www.nios.ac.in/media/documents/Arjun_Report.pdf",
  },
  {
    id: "vinod-chaudhary",
    learner_name: "Dr. (Hony.) Vinod Kumar Chaudhary",
    enrolment_no: "Vocational - 990345208004",
    course: "Vocational (Ayurveda & Yoga)",
    achievement: "10 Guinness World Records",
    story_text:
      "A Computer Operator by profession, Dr. (Hony.) Vinod Kumar Chaudhary is a successful NIOS learner who completed the Ayurveda and Yoga course. He has achieved 10 Guinness World Records in different fields (like typing and sports). For his extraordinary achievement in the field of typing, he received an Honorary Doctorate Degree from World Record University, U.K. He also provides free education to underprivileged students about typing and motivates them through free physical training and yoga.",
    photo_url: "/images/stories/vinod-chaudhary.jpg",
    report_pdf_url: null,
  },
  {
    id: "prabhleen-singh",
    learner_name: "Dr. Prabhleen Singh",
    enrolment_no: "NIOS Alumni",
    course: "Secondary & Senior Secondary",
    achievement: "Academic & Professional Excellence",
    story_text:
      "Dr. Prabhleen Singh exemplifies how open schooling empowers learners to pursue higher education and professional milestones with flexibility and dedication.",
    photo_url: "/images/stories/prabhleen-singh.jpg",
    report_pdf_url: null,
  },
];

const STUDY_CENTRES_SEED = [
  {
    ai_code: "270001",
    name: "Kendriya Vidyalaya Sector-24, NOIDA",
    state: "Uttar Pradesh",
    district: "Gautam Buddha Nagar",
    rc_code: "23",
    address: "Sector-24, NOIDA, Gautam Buddha Nagar, UP - 201301",
    courses: "Secondary, Sr. Secondary",
  },
  {
    ai_code: "070012",
    name: "Government Boys Senior Secondary School, Delhi",
    state: "Delhi",
    district: "New Delhi",
    rc_code: "07",
    address: "Sarojini Nagar, New Delhi - 110023",
    courses: "Secondary, Sr. Secondary, Vocational",
  },
  {
    ai_code: "110045",
    name: "Indian Institute of Education Campus, Pune",
    state: "Maharashtra",
    district: "Pune",
    rc_code: "02",
    address: "128/2 J.P. Naik Road, Kothrud, Pune - 411038",
    courses: "Secondary, Sr. Secondary, OBE",
  },
  {
    ai_code: "220019",
    name: "Salt Lake Shiksha Niketan, Kolkata",
    state: "West Bengal",
    district: "North 24 Parganas",
    rc_code: "03",
    address: "Sector-2, Bidhan Nagar, Kolkata - 700091",
    courses: "Secondary, Sr. Secondary",
  },
  {
    ai_code: "010034",
    name: "Telugu Basha Nilayam Study Centre, Hyderabad",
    state: "Telangana",
    district: "Hyderabad",
    rc_code: "01",
    address: "Sultan Bazar, Hyderabad - 500095",
    courses: "Secondary, Sr. Secondary, Vocational",
  },
];

async function main() {
  const host = process.env.DB_HOST || "127.0.0.1";
  const port = Number(process.env.DB_PORT || 3306);
  const user = process.env.DB_USER || "root";
  const password = process.env.DB_PASSWORD ?? "";
  const dbName = process.env.DB_NAME || "nios_portal";

  console.log(`Connecting to MySQL at ${host}:${port} as ${user}...`);
  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
    charset: "utf8mb4",
  });

  // Ensure schema is applied
  const schemaPath = path.resolve(process.cwd(), "database/schema.sql");
  if (fs.existsSync(schemaPath)) {
    console.log("Applying database/schema.sql...");
    const schemaSql = fs.readFileSync(schemaPath, "utf8");
    await conn.query(schemaSql);
  }
  await conn.changeUser({ database: dbName });

  // 1. Hero slides
  console.log(`Seeding ${HERO_SLIDES.length} hero slides...`);
  for (let i = 0; i < HERO_SLIDES.length; i++) {
    const s = HERO_SLIDES[i];
    await conn.execute(
      `INSERT INTO hero_slides
        (id, badge, title, title_hi, subtitle, image_url, image_alt, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE
        badge=VALUES(badge), title=VALUES(title), title_hi=VALUES(title_hi), subtitle=VALUES(subtitle),
        image_url=VALUES(image_url), image_alt=VALUES(image_alt),
        primary_cta_label=VALUES(primary_cta_label), primary_cta_href=VALUES(primary_cta_href),
        secondary_cta_label=VALUES(secondary_cta_label), secondary_cta_href=VALUES(secondary_cta_href),
        sort_order=VALUES(sort_order)`,
      [
        s.id,
        s.badge,
        s.title,
        s.titleHi,
        s.subtitle,
        s.image,
        s.imageAlt,
        s.primaryCta.label,
        s.primaryCta.href,
        s.secondaryCta.label,
        s.secondaryCta.href,
        i + 1,
      ]
    );
  }

  // 2. Quick access items
  console.log(`Seeding ${QUICK_ACCESS_ITEMS.length} quick access items...`);
  for (let i = 0; i < QUICK_ACCESS_ITEMS.length; i++) {
    const q = QUICK_ACCESS_ITEMS[i];
    await conn.execute(
      `INSERT INTO quick_access_items (id, title, description, href, external, icon, accent, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE
        title=VALUES(title), description=VALUES(description), href=VALUES(href),
        external=VALUES(external), icon=VALUES(icon), accent=VALUES(accent), sort_order=VALUES(sort_order)`,
      [q.id, q.title, q.description, q.href, q.external ? 1 : 0, q.icon, q.accent, i + 1]
    );
  }

  // 3. Whats New items
  for (let i = 0; i < WHATS_NEW_SEED.length; i++) {
    const w = WHATS_NEW_SEED[i];
    await conn.execute(
      `INSERT INTO whats_new_items (id, title, date_label, image_url, href, external, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE
        title=VALUES(title), date_label=VALUES(date_label), image_url=VALUES(image_url),
        href=VALUES(href), external=VALUES(external), sort_order=VALUES(sort_order)`,
      [w.id, w.title, w.date_label, w.image_url, w.href, w.external, i + 1]
    );
  }

  // 4. Calendar holidays
  for (const h of HOLIDAYS_SEED) {
    await conn.execute(
      `INSERT IGNORE INTO calendar_holidays (holiday_date, title, category, year) VALUES (?, ?, ?, ?)`,
      [h.holiday_date, h.title, h.category, h.year]
    );
  }

  // 5. Navigation items & links
  console.log(`Seeding ${MAIN_NAVIGATION.length} navigation items...`);
  for (let i = 0; i < MAIN_NAVIGATION.length; i++) {
    const nav = MAIN_NAVIGATION[i];
    await conn.execute(
      `INSERT INTO navigation_items (id, label, label_hi, href, groups_json, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        label=VALUES(label), label_hi=VALUES(label_hi), href=VALUES(href),
        groups_json=VALUES(groups_json), sort_order=VALUES(sort_order)`,
      [nav.id, nav.label, nav.labelHi, nav.href, nav.groups ? JSON.stringify(nav.groups) : null, i + 1]
    );
  }

  // 6. Official portals & Government links
  for (let i = 0; i < OFFICIAL_PORTALS.length; i++) {
    const p = OFFICIAL_PORTALS[i];
    await conn.execute(
      `INSERT INTO official_portals (id, name, subtitle, url, category, sort_order)
       VALUES (?, ?, ?, ?, 'Web Portals', ?)
       ON DUPLICATE KEY UPDATE name=VALUES(name), subtitle=VALUES(subtitle), url=VALUES(url), sort_order=VALUES(sort_order)`,
      [`portal-${i + 1}`, p.name, p.description, p.url, i + 1]
    );
  }
  for (let i = 0; i < GOVERNMENT_LINKS.length; i++) {
    const g = GOVERNMENT_LINKS[i];
    await conn.execute(
      `INSERT INTO official_portals (id, name, subtitle, url, category, sort_order)
       VALUES (?, ?, '', ?, 'Government', ?)
       ON DUPLICATE KEY UPDATE name=VALUES(name), url=VALUES(url), sort_order=VALUES(sort_order)`,
      [`gov-${i + 1}`, g.name, g.url, i + 1]
    );
  }

  // 7. Notifications
  console.log(`Seeding ${NOTIFICATIONS.length} notifications...`);
  for (const n of NOTIFICATIONS) {
    await conn.execute(
      `INSERT INTO notifications (id, title, category, published_date, year, department, href, is_new, is_archived)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)
       ON DUPLICATE KEY UPDATE
        title=VALUES(title), category=VALUES(category), published_date=VALUES(published_date),
        year=VALUES(year), department=VALUES(department), href=VALUES(href), is_new=VALUES(is_new)`,
      [n.id, n.title, n.category, n.date, n.year, n.department, n.href, n.isNew ? 1 : 0]
    );
  }

  // 8. Vacancies & Archive + Post Matrices
  console.log(`Seeding ${VACANCY_ITEMS.length} active vacancies & ${ARCHIVE_ITEMS.length} archive vacancies...`);
  for (const v of VACANCY_ITEMS) {
    await conn.execute(
      `INSERT INTO vacancies (id, title, category, href, doc_type, is_new, year, is_archive, sub_links_json)
       VALUES (?, ?, ?, ?, ?, ?, '2026', 0, NULL)
       ON DUPLICATE KEY UPDATE
        title=VALUES(title), category=VALUES(category), href=VALUES(href), doc_type=VALUES(doc_type), is_new=VALUES(is_new)`,
      [v.id, v.title, v.category, v.href, v.type, v.isNew ? 1 : 0]
    );
  }
  for (const a of ARCHIVE_ITEMS) {
    await conn.execute(
      `INSERT INTO vacancies (id, title, category, href, doc_type, is_new, year, is_archive, sub_links_json)
       VALUES (?, ?, ?, ?, 'PDF', 0, ?, 1, ?)
       ON DUPLICATE KEY UPDATE
        title=VALUES(title), category=VALUES(category), href=VALUES(href), year=VALUES(year), sub_links_json=VALUES(sub_links_json)`,
      [
        a.id,
        a.title,
        a.section,
        a.href ?? "",
        a.year,
        a.subLinks ? JSON.stringify(a.subLinks) : null,
      ]
    );
  }
  for (const row of DIRECT_GROUP_A_POSTS) {
    await conn.execute(
      `INSERT IGNORE INTO vacancy_post_matrices (group_key, title, subtitle, sno, post_name, pay_level, num_posts, post_group, reservation_category)
       VALUES ('direct_group_a', 'Direct Recruitment — Group A Posts', '2026 Recruitment', ?, ?, ?, ?, ?, ?)`,
      [row.sno, row.post, row.payLevel, row.posts, row.group, row.category]
    );
  }
  for (const row of DEPUTATION_34_POSTS) {
    await conn.execute(
      `INSERT IGNORE INTO vacancy_post_matrices (group_key, title, subtitle, sno, post_name, pay_level, num_posts, post_group, reservation_category)
       VALUES ('deputation_34', 'Deputation Basis — 34 Posts', '2026 Recruitment', ?, ?, ?, ?, ?, ?)`,
      [row.sno, row.post, row.payLevel, row.posts, row.group, row.category]
    );
  }
  for (const row of BHARATIYA_BHASHA_POSTS) {
    await conn.execute(
      `INSERT IGNORE INTO vacancy_post_matrices (group_key, title, subtitle, sno, post_name, pay_level, num_posts, department)
       VALUES ('bharatiya_bhasha', 'Bharatiya Bhasha Posts', 'Archive 2025', ?, ?, '', ?, '')`,
      [row.sno, row.post, row.count]
    );
  }
  for (const row of BRIDGE_COURSE_POSTS) {
    await conn.execute(
      `INSERT IGNORE INTO vacancy_post_matrices (group_key, title, subtitle, sno, post_name, pay_level, num_posts, department)
       VALUES ('bridge_course', 'Bridge Course Posts', 'Archive 2025', ?, ?, '', ?, ?)`,
      [row.sno, row.post, row.count, row.dept]
    );
  }

  // 9. Programmes & Academic Pages
  for (let i = 0; i < ACADEMIC_PROGRAMMES.length; i++) {
    const p = ACADEMIC_PROGRAMMES[i];
    await conn.execute(
      `INSERT INTO programmes (id, slug, code, title, title_hi, level, description, highlights_json, image_url, href, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        code=VALUES(code), title=VALUES(title), title_hi=VALUES(title_hi), level=VALUES(level),
        description=VALUES(description), highlights_json=VALUES(highlights_json), image_url=VALUES(image_url), href=VALUES(href)`,
      [p.id, p.slug, p.code, p.title, p.titleHi, p.level, p.description, JSON.stringify(p.highlights), p.image, p.href, i + 1]
    );
  }
  for (const [slug, section] of Object.entries(ACADEMICS_SCRAPED_DATA)) {
    await conn.execute(
      `INSERT INTO academic_pages (slug, title, subtitle, content_json)
       VALUES (?, ?, '', ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), content_json=VALUES(content_json)`,
      [slug, section.title, JSON.stringify(section)]
    );
  }

  // 10. Course Materials
  console.log(`Seeding ${COURSE_MATERIALS.length} course materials...`);
  for (const cm of COURSE_MATERIALS) {
    await conn.execute(
      `INSERT INTO course_materials (id, level, subject_code, subject_name, medium, pdf_url, video_url, sign_lang_url, extra_json)
       VALUES (?, ?, '', ?, 'English / Hindi', ?, '', '', ?)
       ON DUPLICATE KEY UPDATE
        level=VALUES(level), subject_name=VALUES(subject_name), pdf_url=VALUES(pdf_url), extra_json=VALUES(extra_json)`,
      [cm.slug, cm.category, cm.title, cm.sourceUrl, JSON.stringify(cm)]
    );
  }

  // 11. TMA Subjects & Regional Packs
  console.log(`Seeding ${TMA_SECONDARY_SUBJECTS.length + TMA_SR_SECONDARY_SUBJECTS.length} TMA subjects...`);
  for (const t of TMA_SECONDARY_SUBJECTS) {
    await conn.execute(
      `INSERT INTO tma_subjects (level, code, subject, pdf_url, session_year)
       VALUES ('Secondary', ?, ?, ?, '2026-27')
       ON DUPLICATE KEY UPDATE subject=VALUES(subject), pdf_url=VALUES(pdf_url)`,
      [t.code, t.subject, t.href]
    );
  }
  for (const t of TMA_SR_SECONDARY_SUBJECTS) {
    await conn.execute(
      `INSERT INTO tma_subjects (level, code, subject, pdf_url, session_year)
       VALUES ('Sr. Secondary', ?, ?, ?, '2026-27')
       ON DUPLICATE KEY UPDATE subject=VALUES(subject), pdf_url=VALUES(pdf_url)`,
      [t.code, t.subject, t.href]
    );
  }
  for (const r of TMA_REGIONAL_MEDIUMS) {
    await conn.execute(
      `INSERT INTO tma_regional_packs (level, language, label, file_url, file_type)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE file_url=VALUES(file_url), file_type=VALUES(file_type)`,
      [r.level, r.language, r.label, r.href, r.type]
    );
  }

  // 12. Exam Results & Notifications
  for (let i = 0; i < RESULT_LINKS.length; i++) {
    const r = RESULT_LINKS[i];
    await conn.execute(
      `INSERT IGNORE INTO exam_results_links (section_type, title, href, date_label, is_new, sort_order)
       VALUES ('result', ?, ?, ?, 0, ?)`,
      [r.title, r.href, r.category, i + 1]
    );
  }
  for (let i = 0; i < EXAM_DATESHEETS.length; i++) {
    const d = EXAM_DATESHEETS[i];
    await conn.execute(
      `INSERT IGNORE INTO exam_results_links (section_type, title, href, date_label, is_new, sort_order)
       VALUES ('datesheet', ?, ?, ?, 0, ?)`,
      [d.title, d.href, d.category, i + 1]
    );
  }
  for (let i = 0; i < EXAM_NOTIFICATIONS_ORDERS.length; i++) {
    const e = EXAM_NOTIFICATIONS_ORDERS[i];
    await conn.execute(
      `INSERT IGNORE INTO exam_results_links (section_type, title, href, date_label, is_new, sort_order)
       VALUES ('notification', ?, ?, ?, 0, ?)`,
      [e.title, e.href, e.category, i + 1]
    );
  }

  // 13. About pages, Departments, Staff, Faculty
  console.log(`Seeding ${ABOUT_SUBPAGES.length} about pages, ${DEPARTMENTS.length} departments, ${NIOS_STAFF_LIST.length} staff...`);
  for (const ab of ABOUT_SUBPAGES) {
    await conn.execute(
      `INSERT INTO about_pages (slug, title, subtitle, content_json)
       VALUES (?, ?, '', ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), content_json=VALUES(content_json)`,
      [ab.slug, ab.title, JSON.stringify(ab)]
    );
  }
  for (let i = 0; i < DEPARTMENTS.length; i++) {
    const d = DEPARTMENTS[i];
    await conn.execute(
      `INSERT INTO departments (id, name, name_hi, slug, head, description, functions_json, contact_email, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        name=VALUES(name), name_hi=VALUES(name_hi), head=VALUES(head),
        description=VALUES(description), functions_json=VALUES(functions_json), contact_email=VALUES(contact_email)`,
      [d.id, d.name, d.nameHi, d.id, d.headRole, d.mandate, JSON.stringify(d.keyFunctions), d.email ?? null, i + 1]
    );
  }
  for (const st of NIOS_STAFF_LIST) {
    await conn.execute(
      `INSERT IGNORE INTO staff_directory (sno, name, designation, department, email, phone, staff_type)
       VALUES (?, ?, ?, ?, ?, '', 'regular')`,
      [String(st.id), st.name, st.designation, st.department, st.posting]
    );
  }
  for (const ab of ACADEMIC_STAFF_BRIEF) {
    await conn.execute(
      `INSERT IGNORE INTO staff_directory (sno, name, designation, department, email, phone, staff_type)
       VALUES ('', ?, ?, ?, '', '', 'academic_brief')`,
      [ab.name, ab.role, ab.department]
    );
  }
  for (const hq of CONTACT_SCRAPED_DATA.hqOfficers) {
    await conn.execute(
      `INSERT IGNORE INTO staff_directory (sno, name, designation, department, email, phone, staff_type)
       VALUES ('', ?, 'HQ Officer', 'Headquarters', '', ?, 'hq_officer')`,
      [hq.name, hq.contact]
    );
  }
  for (const tr of CONTACT_SCRAPED_DATA.askYourTeacher) {
    await conn.execute(
      `INSERT IGNORE INTO staff_directory (sno, name, designation, department, email, phone, staff_type)
       VALUES ('', ?, 'Subject Academic Officer', ?, ?, '', 'ask_teacher')`,
      [tr.subject, tr.subject, tr.email]
    );
  }
  for (const fp of FACULTY_PROFILES) {
    await conn.execute(
      `INSERT INTO faculty_profiles (slug, name, designation, department, content_json)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE name=VALUES(name), designation=VALUES(designation), department=VALUES(department), content_json=VALUES(content_json)`,
      [fp.slug, fp.name, fp.role, fp.department, JSON.stringify(fp)]
    );
  }

  // 14. RTI Disclosures
  console.log(`Seeding ${RTI_PAGES.length} RTI disclosures...`);
  for (const rti of RTI_PAGES) {
    await conn.execute(
      `INSERT INTO rti_disclosures (section_code, title, category, doc_url, content_json)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), category=VALUES(category), content_json=VALUES(content_json)`,
      [rti.slug, rti.title, rti.category, rti.links?.[0]?.href ?? "", JSON.stringify(rti)]
    );
  }

  // 15. Awards & Award Photos
  for (let i = 0; i < AWARDS_DATA.length; i++) {
    const aw = AWARDS_DATA[i];
    await conn.execute(
      `INSERT INTO awards (id, slug, year, title, category, paragraphs_json, official_url, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), category=VALUES(category), paragraphs_json=VALUES(paragraphs_json), official_url=VALUES(official_url)`,
      [aw.id, aw.slug ?? aw.id, aw.year, aw.title, aw.category, JSON.stringify(aw.paragraphs), aw.officialUrl ?? null, i + 1]
    );
    for (let j = 0; j < aw.images.length; j++) {
      await conn.execute(
        `INSERT IGNORE INTO award_photos (award_id, image_url, sort_order) VALUES (?, ?, ?)`,
        [aw.id, aw.images[j], j + 1]
      );
    }
  }

  // 16. Success Stories
  for (let i = 0; i < SUCCESS_STORIES_SEED.length; i++) {
    const ss = SUCCESS_STORIES_SEED[i];
    await conn.execute(
      `INSERT INTO success_stories (id, learner_name, enrolment_no, course, achievement, story_text, photo_url, report_pdf_url, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE learner_name=VALUES(learner_name), achievement=VALUES(achievement), story_text=VALUES(story_text)`,
      [ss.id, ss.learner_name, ss.enrolment_no, ss.course, ss.achievement, ss.story_text, ss.photo_url, ss.report_pdf_url, i + 1]
    );
  }

  // 17. Documents & Sitemap / Footer CMS Pages
  for (const doc of DOCUMENTS) {
    await conn.execute(
      `INSERT INTO publications_documents (id, section, title, author_or_source, file_size, year, language, pdf_url)
       VALUES (?, ?, ?, 'NIOS', ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), section=VALUES(section), file_size=VALUES(file_size), pdf_url=VALUES(pdf_url)`,
      [doc.id, doc.category, doc.title, doc.size, doc.year, doc.language, doc.href]
    );
  }
  for (const sm of SITEMAP_SUBPAGES) {
    await conn.execute(
      `INSERT INTO cms_pages (id, section, slug, title, subtitle, content_json)
       VALUES (?, 'sitemap', ?, ?, '', ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), content_json=VALUES(content_json)`,
      [`sitemap-${sm.slug}`, sm.slug, sm.title, JSON.stringify(sm)]
    );
  }
  await conn.execute(
    `INSERT INTO cms_pages (id, section, slug, title, subtitle, content_json)
     VALUES ('footer-main', 'footer', 'main', 'Footer Configuration', '', ?)
     ON DUPLICATE KEY UPDATE content_json=VALUES(content_json)`,
    [JSON.stringify(FOOTER_DATA)]
  );
  await conn.execute(
    `INSERT INTO cms_pages (id, section, slug, title, subtitle, content_json)
     VALUES ('contact-main', 'contact', 'main', 'Contact & Helplines', '', ?)
     ON DUPLICATE KEY UPDATE content_json=VALUES(content_json)`,
    [JSON.stringify(CONTACT_SCRAPED_DATA)]
  );

  // 18. Regional Centres & Study Centres
  console.log(`Seeding ${REGIONAL_CENTRES.length} regional centres...`);
  for (const rc of REGIONAL_CENTRES) {
    await conn.execute(
      `INSERT INTO regional_centres (code, city, state, zone, director_name, designation, address, phone, fax, email, portal_url, jurisdiction)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        city=VALUES(city), state=VALUES(state), zone=VALUES(zone), director_name=VALUES(director_name),
        address=VALUES(address), phone=VALUES(phone), email=VALUES(email), portal_url=VALUES(portal_url)`,
      [
        rc.code,
        rc.city,
        rc.state,
        rc.zone,
        rc.director ?? "",
        rc.designation ?? "",
        rc.address ?? "",
        rc.tel ?? "",
        rc.fax ?? "",
        (rc.emails ?? []).join(", "),
        rc.portalUrl,
        rc.jurisdiction ?? "",
      ]
    );
  }
  for (const sc of STUDY_CENTRES_SEED) {
    await conn.execute(
      `INSERT INTO study_centres (ai_code, name, state, district, rc_code, address, courses)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE name=VALUES(name), address=VALUES(address)`,
      [sc.ai_code, sc.name, sc.state, sc.district, sc.rc_code, sc.address, sc.courses]
    );
  }

  // 19. Gallery Albums, Photos, Media Videos & Audios
  console.log(`Seeding ${GALLERY_ALBUMS.length} gallery albums, ${VIDEO_GALLERY_ITEMS.length} videos, ${AUDIO_GALLERY_ITEMS.length} audios...`);
  for (let i = 0; i < GALLERY_ALBUMS.length; i++) {
    const alb = GALLERY_ALBUMS[i];
    await conn.execute(
      `INSERT INTO gallery_albums (id, slug, title, category, cover_image, description, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), category=VALUES(category), cover_image=VALUES(cover_image)`,
      [alb.slug, alb.slug, alb.title, alb.year, alb.coverImage, `${alb.photoCount} photos`, i + 1]
    );
    for (let j = 0; j < alb.photos.length; j++) {
      const ph = alb.photos[j];
      await conn.execute(
        `INSERT IGNORE INTO gallery_photos (album_id, title, category, caption, image_url, sort_order)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [alb.slug, ph.alt || alb.title, alb.year, ph.alt || alb.title, ph.src, j + 1]
      );
    }
  }
  // Also seed standalone featured gallery photos under "featured-gallery" album
  await conn.execute(
    `INSERT IGNORE INTO gallery_albums (id, slug, title, category, cover_image, description, sort_order)
     VALUES ('featured-gallery', 'featured-gallery', 'Featured Institutional Gallery', '2026', '/images/gallery/gallery-1.jpg', 'Featured institutional highlights', 0)`
  );
  for (let i = 0; i < GALLERY_PHOTOS.length; i++) {
    const gp = GALLERY_PHOTOS[i];
    await conn.execute(
      `INSERT IGNORE INTO gallery_photos (album_id, title, category, caption, image_url, sort_order)
       VALUES ('featured-gallery', ?, ?, ?, ?, ?)`,
      [gp.title, gp.category, gp.caption, gp.src, i + 1]
    );
  }
  for (let i = 0; i < VIDEO_RESOURCES.length; i++) {
    const vr = VIDEO_RESOURCES[i];
    await conn.execute(
      `INSERT INTO media_videos (id, title, category, duration, url, thumbnail_url, description, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), url=VALUES(url), thumbnail_url=VALUES(thumbnail_url)`,
      [vr.id, vr.title, vr.category, vr.duration, vr.url, vr.thumbnail, vr.description, i + 1]
    );
  }
  for (let i = 0; i < VIDEO_GALLERY_ITEMS.length; i++) {
    const mv = VIDEO_GALLERY_ITEMS[i];
    await conn.execute(
      `INSERT INTO media_videos (id, title, category, duration, url, thumbnail_url, description, sort_order)
       VALUES (?, ?, 'Media Gallery', '', ?, '', '', ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), url=VALUES(url)`,
      [`mv-${i + 1}`, mv.title, mv.url, i + 100]
    );
  }
  for (let i = 0; i < AUDIO_GALLERY_ITEMS.length; i++) {
    const ma = AUDIO_GALLERY_ITEMS[i];
    await conn.execute(
      `INSERT INTO media_audios (id, title, category, url, sort_order)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title=VALUES(title), category=VALUES(category), url=VALUES(url)`,
      [`ma-${i + 1}`, ma.title, ma.category, ma.url, i + 1]
    );
  }

  // 19b. Success Stories (ensure new columns exist on older DBs, then seed all 18)
  const [ssCols] = await conn.query<any[]>(`SHOW COLUMNS FROM success_stories`);
  const ssColSet = new Set(ssCols.map((c: any) => String(c.Field)));
  if (!ssColSet.has("category")) {
    await conn.execute(`ALTER TABLE success_stories ADD COLUMN category ENUM('Academic', 'Vocational', 'Arts & Sports', 'Inspiration') NOT NULL DEFAULT 'Academic' AFTER achievement`);
  }
  if (!ssColSet.has("report_label")) {
    await conn.execute(`ALTER TABLE success_stories ADD COLUMN report_label VARCHAR(255) NULL AFTER report_pdf_url`);
  }
  if (!ssColSet.has("is_active")) {
    await conn.execute(`ALTER TABLE success_stories ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER sort_order`);
  }
  if (!ssColSet.has("created_at")) {
    await conn.execute(`ALTER TABLE success_stories ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`);
  }
  if (!ssColSet.has("updated_at")) {
    await conn.execute(`ALTER TABLE success_stories ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`);
  }

  for (let i = 0; i < INITIAL_SUCCESS_STORIES.length; i++) {
    const s = INITIAL_SUCCESS_STORIES[i];
    await conn.execute(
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

  // 20. Default Admin User
  const adminEmail = "admin@nios.ac.in";
  const adminPasswordHash = await bcrypt.hash("NiosAdmin@2026", 10);
  await conn.execute(
    `INSERT INTO admin_users (name, email, password_hash, role)
     VALUES ('NIOS Super Admin', ?, ?, 'super_admin')
     ON DUPLICATE KEY UPDATE name=VALUES(name)`,
    [adminEmail, adminPasswordHash]
  );

  await conn.end();
  console.log("✅ Seed complete! Default admin: admin@nios.ac.in / NiosAdmin@2026");
}

main().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
