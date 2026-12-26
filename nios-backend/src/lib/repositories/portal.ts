import { query } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

import { HERO_SLIDES, QUICK_ACCESS_ITEMS, type HeroSlide, type QuickAccessItem } from "@/data/homepage";
import { NOTIFICATIONS, type NotificationItem, type NotificationCategory } from "@/data/notifications";
import { VACANCY_ITEMS, type VacancyItem, type VacancyCategory } from "@/data/vacancies";
import { ARCHIVE_ITEMS, type ArchiveItem, type ArchiveYear } from "@/data/vacancy-archive";
import { REGIONAL_CENTRES, type RegionalCentre } from "@/data/regional-centres";
import {
  TMA_SECONDARY_SUBJECTS,
  TMA_SR_SECONDARY_SUBJECTS,
  TMA_REGIONAL_MEDIUMS,
  type TmaItem,
  type TmaRegionalItem,
} from "@/data/tma-data";
import { ACADEMIC_PROGRAMMES, type Programme } from "@/data/programmes";
import { DEPARTMENTS, type Department } from "@/data/departments";
import { DOCUMENTS, type DocumentItem, type DocumentCategory } from "@/data/documents";
import { AWARDS_DATA, type AwardDetail } from "@/data/awards";
import { GALLERY_ALBUMS, type GalleryAlbum } from "@/data/gallery-albums";
import { VIDEO_GALLERY_ITEMS, AUDIO_GALLERY_ITEMS, type MediaVideoItem, type MediaAudioItem } from "@/data/media-gallery";
import { NIOS_STAFF_LIST, type StaffMember } from "@/data/staff-list";
import { COURSE_MATERIALS, type CourseMaterialItem } from "@/data/course-materials";
import {
  RESULT_LINKS,
  EXAM_DATESHEETS,
  EXAM_NOTIFICATIONS_ORDERS,
  type ExamResultLink,
} from "@/data/exam-results";

export async function getHeroSlides(): Promise<HeroSlide[]> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM hero_slides WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC`
    );
    if (!rows.length) return HERO_SLIDES;
    return rows.map((r) => ({
      id: String(r.id),
      badge: String(r.badge),
      title: String(r.title),
      titleHi: String(r.title_hi || ""),
      subtitle: String(r.subtitle || ""),
      image: String(r.image_url),
      imageAlt: String(r.image_alt || r.title),
      primaryCta: {
        label: String(r.primary_cta_label),
        href: String(r.primary_cta_href),
      },
      secondaryCta: {
        label: String(r.secondary_cta_label || "Notifications"),
        href: String(r.secondary_cta_href || "/notifications"),
      },
    }));
  } catch {
    return HERO_SLIDES;
  }
}

export async function getQuickAccessItems(): Promise<QuickAccessItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM quick_access_items WHERE is_active = 1 ORDER BY sort_order ASC`
    );
    if (!rows.length) return QUICK_ACCESS_ITEMS;
    return rows.map((r) => ({
      id: String(r.id),
      title: String(r.title),
      titleHi: String(r.title),
      description: String(r.description || ""),
      href: String(r.href),
      external: Boolean(r.external),
      icon: String(r.icon) as QuickAccessItem["icon"],
      accent: String(r.accent) as QuickAccessItem["accent"],
    }));
  } catch {
    return QUICK_ACCESS_ITEMS;
  }
}

export async function getNotifications(category?: string): Promise<NotificationItem[]> {
  try {
    const rows = category
      ? await query<RowDataPacket[]>(
          `SELECT * FROM notifications WHERE is_archived = 0 AND category = ? ORDER BY is_new DESC, created_at DESC`,
          [category]
        )
      : await query<RowDataPacket[]>(
          `SELECT * FROM notifications WHERE is_archived = 0 ORDER BY is_new DESC, created_at DESC`
        );
    if (!rows.length && !category) return NOTIFICATIONS;
    return rows.map((r) => ({
      id: String(r.id),
      title: String(r.title),
      category: String(r.category) as NotificationCategory,
      date: String(r.published_date || r.year || ""),
      year: String(r.year || "2026"),
      department: String(r.department || "Administration"),
      href: String(r.href),
      isNew: Boolean(r.is_new),
    }));
  } catch {
    return category ? NOTIFICATIONS.filter((n) => n.category === category) : NOTIFICATIONS;
  }
}

export async function getActiveVacancies(): Promise<VacancyItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM vacancies WHERE is_archive = 0 ORDER BY is_new DESC, created_at DESC`
    );
    if (!rows.length) return VACANCY_ITEMS;
    return rows.map((r) => ({
      id: String(r.id),
      title: String(r.title),
      category: String(r.category) as VacancyCategory,
      href: String(r.href),
      type: (r.doc_type === "Portal" ? "Portal" : "PDF") as "Portal" | "PDF",
      isNew: Boolean(r.is_new),
    }));
  } catch {
    return VACANCY_ITEMS;
  }
}

export async function getArchiveVacancies(): Promise<ArchiveItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM vacancies WHERE is_archive = 1 ORDER BY year DESC, created_at DESC`
    );
    if (!rows.length) return ARCHIVE_ITEMS;
    return rows.map((r) => ({
      id: String(r.id),
      year: String(r.year) as ArchiveYear,
      section: (r.category === "Regular / Deputation" ? "Regular / Deputation" : "Contractual Posts") as ArchiveItem["section"],
      title: String(r.title),
      href: r.href ? String(r.href) : undefined,
      subLinks: r.sub_links_json ? JSON.parse(String(r.sub_links_json)) : undefined,
    }));
  } catch {
    return ARCHIVE_ITEMS;
  }
}

export async function getRegionalCentres(): Promise<RegionalCentre[]> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM regional_centres ORDER BY code ASC`
    );
    if (!rows.length) return REGIONAL_CENTRES;
    return rows.map((r) => ({
      code: String(r.code),
      city: String(r.city),
      state: String(r.state),
      zone: String(r.zone) as RegionalCentre["zone"],
      portalUrl: String(r.portal_url || ""),
      director: r.director_name ? String(r.director_name) : undefined,
      designation: r.designation ? String(r.designation) : undefined,
      address: r.address ? String(r.address) : undefined,
      tel: r.phone ? String(r.phone) : undefined,
      fax: r.fax ? String(r.fax) : undefined,
      emails: r.email
        ? String(r.email)
            .split(",")
            .map((e) => e.trim())
            .filter(Boolean)
        : undefined,
      jurisdiction: r.jurisdiction ? String(r.jurisdiction) : undefined,
    }));
  } catch {
    return REGIONAL_CENTRES;
  }
}

export async function getTmaData(): Promise<{
  secondary: TmaItem[];
  srSecondary: TmaItem[];
  regional: TmaRegionalItem[];
}> {
  try {
    const [subjects, regional] = await Promise.all([
      query<RowDataPacket[]>(`SELECT * FROM tma_subjects ORDER BY level ASC, code ASC`),
      query<RowDataPacket[]>(`SELECT * FROM tma_regional_packs ORDER BY level ASC, language ASC`),
    ]);
    if (!subjects.length) {
      return {
        secondary: TMA_SECONDARY_SUBJECTS,
        srSecondary: TMA_SR_SECONDARY_SUBJECTS,
        regional: TMA_REGIONAL_MEDIUMS,
      };
    }
    return {
      secondary: subjects
        .filter((s) => s.level === "Secondary")
        .map((s) => ({ code: String(s.code), subject: String(s.subject), href: String(s.pdf_url) })),
      srSecondary: subjects
        .filter((s) => s.level === "Sr. Secondary")
        .map((s) => ({ code: String(s.code), subject: String(s.subject), href: String(s.pdf_url) })),
      regional: regional.length
        ? regional.map((r) => ({
            level: r.level === "Senior Secondary" ? "Senior Secondary" : "Secondary",
            language: String(r.language),
            label: String(r.label),
            href: String(r.file_url),
            type: r.file_type === "ZIP" ? "ZIP" : "PDF",
          }))
        : TMA_REGIONAL_MEDIUMS,
    };
  } catch {
    return {
      secondary: TMA_SECONDARY_SUBJECTS,
      srSecondary: TMA_SR_SECONDARY_SUBJECTS,
      regional: TMA_REGIONAL_MEDIUMS,
    };
  }
}

export async function getProgrammes(): Promise<Programme[]> {
  try {
    const rows = await query<RowDataPacket[]>(`SELECT * FROM programmes ORDER BY sort_order ASC`);
    if (!rows.length) return ACADEMIC_PROGRAMMES;
    return rows.map((r) => ({
      id: String(r.id),
      slug: String(r.slug),
      code: String(r.code),
      title: String(r.title),
      titleHi: String(r.title_hi || ""),
      level: String(r.level || ""),
      description: String(r.description),
      highlights: JSON.parse(String(r.highlights_json || "[]")),
      image: String(r.image_url),
      href: String(r.href),
    }));
  } catch {
    return ACADEMIC_PROGRAMMES;
  }
}

export async function getDepartments(): Promise<Department[]> {
  try {
    const rows = await query<RowDataPacket[]>(`SELECT * FROM departments ORDER BY sort_order ASC`);
    if (!rows.length) return DEPARTMENTS;
    return rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      nameHi: String(r.name_hi || ""),
      headRole: String(r.head),
      mandate: String(r.description),
      keyFunctions: JSON.parse(String(r.functions_json || "[]")),
      email: r.contact_email ? String(r.contact_email) : undefined,
    }));
  } catch {
    return DEPARTMENTS;
  }
}

export async function getDocuments(): Promise<DocumentItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(`SELECT * FROM publications_documents ORDER BY year DESC`);
    if (!rows.length) return DOCUMENTS;
    return rows.map((r) => ({
      id: String(r.id),
      title: String(r.title),
      category: String(r.section) as DocumentCategory,
      format: "PDF",
      size: String(r.file_size || ""),
      year: String(r.year || ""),
      language: String(r.language || ""),
      href: String(r.pdf_url),
    }));
  } catch {
    return DOCUMENTS;
  }
}

export async function getAwards(): Promise<AwardDetail[]> {
  try {
    const [awards, photos] = await Promise.all([
      query<RowDataPacket[]>(`SELECT * FROM awards ORDER BY sort_order ASC`),
      query<RowDataPacket[]>(`SELECT * FROM award_photos ORDER BY sort_order ASC`),
    ]);
    if (!awards.length) return AWARDS_DATA;
    return awards.map((a) => ({
      id: String(a.id),
      slug: String(a.slug),
      year: String(a.year),
      title: String(a.title),
      category: String(a.category),
      paragraphs: JSON.parse(String(a.paragraphs_json || "[]")),
      images: photos.filter((p) => p.award_id === a.id).map((p) => String(p.image_url)),
      officialUrl: a.official_url ? String(a.official_url) : undefined,
    }));
  } catch {
    return AWARDS_DATA;
  }
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  try {
    const [albums, photos] = await Promise.all([
      query<RowDataPacket[]>(`SELECT * FROM gallery_albums WHERE slug != 'featured-gallery' ORDER BY sort_order ASC`),
      query<RowDataPacket[]>(`SELECT * FROM gallery_photos ORDER BY sort_order ASC`),
    ]);
    if (!albums.length) return GALLERY_ALBUMS;
    return albums.map((a) => {
      const albumPhotos = photos
        .filter((p) => p.album_id === a.slug)
        .map((p) => ({ src: String(p.image_url), alt: String(p.title || a.title) }));
      return {
        slug: String(a.slug),
        title: String(a.title),
        year: String(a.category || "2026"),
        sourceUrl: "",
        coverImage: String(a.cover_image),
        photoCount: albumPhotos.length,
        photos: albumPhotos,
      };
    });
  } catch {
    return GALLERY_ALBUMS;
  }
}

export async function getMediaVideos(): Promise<MediaVideoItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(`SELECT * FROM media_videos ORDER BY sort_order ASC`);
    if (!rows.length) return VIDEO_GALLERY_ITEMS;
    return rows.map((r) => ({ title: String(r.title), url: String(r.url) }));
  } catch {
    return VIDEO_GALLERY_ITEMS;
  }
}

export async function getMediaAudios(): Promise<MediaAudioItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(`SELECT * FROM media_audios ORDER BY sort_order ASC`);
    if (!rows.length) return AUDIO_GALLERY_ITEMS;
    return rows.map((r) => ({
      title: String(r.title),
      category: String(r.category),
      url: String(r.url),
    }));
  } catch {
    return AUDIO_GALLERY_ITEMS;
  }
}

export async function getStaffList(): Promise<StaffMember[]> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM staff_directory WHERE staff_type = 'regular' ORDER BY id ASC`
    );
    if (!rows.length) return NIOS_STAFF_LIST;
    return rows.map((r, idx) => ({
      id: Number(r.sno) || idx + 1,
      name: String(r.name),
      designation: String(r.designation),
      posting: String(r.email || ""),
      department: String(r.department),
    }));
  } catch {
    return NIOS_STAFF_LIST;
  }
}

export async function getExamLinks(): Promise<{
  results: ExamResultLink[];
  datesheets: ExamResultLink[];
  notifications: ExamResultLink[];
}> {
  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT * FROM exam_results_links ORDER BY sort_order ASC`
    );
    if (!rows.length) {
      return {
        results: RESULT_LINKS,
        datesheets: EXAM_DATESHEETS,
        notifications: EXAM_NOTIFICATIONS_ORDERS,
      };
    }
    const mapRow = (r: RowDataPacket): ExamResultLink => ({
      title: String(r.title),
      href: String(r.href),
      category: (r.date_label ? String(r.date_label) : "Result") as ExamResultLink["category"],
    });
    return {
      results: rows.filter((r) => r.section_type === "result").map(mapRow),
      datesheets: rows.filter((r) => r.section_type === "datesheet").map(mapRow),
      notifications: rows.filter((r) => r.section_type === "notification").map(mapRow),
    };
  } catch {
    return {
      results: RESULT_LINKS,
      datesheets: EXAM_DATESHEETS,
      notifications: EXAM_NOTIFICATIONS_ORDERS,
    };
  }
}

export async function getCourseMaterialsList(): Promise<CourseMaterialItem[]> {
  try {
    const rows = await query<RowDataPacket[]>(`SELECT * FROM course_materials ORDER BY level ASC, subject_name ASC`);
    if (!rows.length) return COURSE_MATERIALS;
    return rows.map((r) => {
      if (r.extra_json) {
        return JSON.parse(String(r.extra_json)) as CourseMaterialItem;
      }
      return {
        slug: String(r.id),
        title: String(r.subject_name),
        category: String(r.level) as CourseMaterialItem["category"],
        sourceUrl: String(r.pdf_url),
        paragraphs: [],
        lists: [],
        tables: [],
      };
    });
  } catch {
    return COURSE_MATERIALS;
  }
}
