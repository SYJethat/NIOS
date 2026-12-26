import type { Metadata } from "next";
import { AlertTriangle, ShieldAlert } from "lucide-react";
import { InnerPageShell } from "@/components/ui/InnerPageShell";
import { InformationAboutSidebar } from "@/components/notifications/InformationAboutSidebar";

export const metadata: Metadata = {
  title: "Important Notice about Fake Websites",
  description:
    "Official NIOS public advisory listing fake websites, YouTube channels, Telegram channels, WhatsApp numbers, Instagram accounts, and mobile apps impersonating NIOS.",
};

const FAKE_YOUTUBE_CHANNELS = [
  "https://www.youtube.com/@manishvermamvs",
  "https://www.youtube.com/@nit-arvind",
  "https://www.youtube.com/@dostudy24",
  "https://www.youtube.com/@mvsniosscience",
  "https://www.youtube.com/@mvsnioscommerce",
  "https://www.youtube.com/@niosmvsarts",
  "https://www.youtube.com/@niosmvsclass10",
  "https://www.youtube.com/@ManishVermaOfficialChannel",
  "https://www.niosinstitute.com/",
  "https://www.youtube.com/@nioswithsuryasir",
  "https://www.youtube.com/@thclasses",
  "https://www.youtube.com/@tuitionwalajaved6472",
  "https://www.youtube.com/@manoharniosguide",
  "https://www.youtube.com/@nioslifeline",
  "https://www.youtube.com/@kauserclasses",
  "https://www.youtube.com/@educenterdelhi",
  "https://www.youtube.com/@sharmatechlearningcentre",
  "https://www.youtube.com/@krisedu",
  "https://www.youtube.com/@niosclass",
  "https://www.youtube.com/@futureplusacademy23",
  "https://www.youtube.com/@manishvermanios",
  "https://www.youtube.com/@gccniosclasses",
  "https://www.youtube.com/@Vermaacademy",
  "https://www.youtube.com/@MGEDUTAINMENT/videos",
  "https://www.youtube.com/@pistudycircle/",
  "https://www.youtube.com/@TaskisHelping/videos",
  "https://www.youtube.com/@studywitharihant1040",
  "https://youtube.com/@visionpoint",
  "https://youtube.com/@doonwinner",
  "https://youtube.com/@doonacademy",
  "https://www.youtube.com/@unnatieducationsnios",
  "https://youtube.com/@sscoachinginlucknow",
  "https://youtube.com/@theavzacademy",
];

const FAKE_TELEGRAM_CHANNELS = [
  "https://t.me/NIOSTUDENTSS",
  "https://t.me/NIOS6",
  "https://t.me/NIOSUnofficial",
  "https://t.me/manishvermaniosyt",
  "https://t.me/manishvermanios12th",
  "https://t.me/gccniosclasses",
  "https://t.me/DELEDNIOSINDIA",
];

const FAKE_WHATSAPP_NUMBERS = [
  "95992 79672",
  "88821 04776",
  "8002388088",
  "7303838500",
  "9839065533",
  "9792111121",
  "9935035316",
  "7518177177",
  "9235987973",
  "7518400634",
  "7518600387",
  "7654088391",
  "9643480201",
  "7982449432",
];

const FAKE_INSTAGRAM_ACCOUNTS = [
  "https://www.instagram.com/nios_offical",
  "https://www.instagram.com/niosadda/",
  "https://www.instagram.com/nios_updates",
  "https://www.instagram.com/nios_study_",
  "https://www.instagram.com/nios_10th_12th_admission",
  "https://www.instagram.com/mvs_foundation95/",
  "https://www.instagram.com/dostudy24/",
];

const FAKE_WEBSITES = [
  "https://nios-unofficial.info/",
  "https://www.niosinstitute.com/",
  "https://www.niosindia.com/",
  "https://www.mvsfoundation.in/",
  "https://www.niosclass.com/",
  "https://sscoaching.in/",
  "https://niosadmissionoffice.com",
  "https://niosportal.com/",
  "https://niosregionalcentre.in/",
  "blog.mvsfoundation.in",
  "https://niosedu.com/",
  "http://www.niosaca.org/",
  "https://www.nios.ae/",
  "http://nios-ac.in",
  "http://old-nios-ac.in/",
  "http://www.nios.gen.in/",
  "http://east.dpsbangalore.edu.in/nios-admissions/",
  "http://Nios.ac.in-examresult.in",
  "https://www.bholananda.org/national_institute_of_open_schooling_nios",
  "https://niosadmission.co.in",
  "www.niosondemandexams.org",
  "http://niosexam.in/",
  "http://niosac.in/",
  "http://niosrcraipur.in/",
  "http://nios.ac.in.hn/results",
  "http://www.old.nios.ac.in-results.in/nosresults/nos/oldmassr.htm",
  "niosrcraipur.in",
  "https://niosnoida.com/",
  "https://studynios.com/",
  "https://www.niosus.com/",
  "https://niosadm.com/",
  "https://www.kapoorstudycircle.com/nios-admission/",
  "https://sscoaching.in/admission-in-nios-stream-1_24.html",
  "https://www.svitm.com/nios-admission-in-assam.php",
  "https://jpeducation.in/nios-admission-eligibility/",
  "https://timseducation.com/nios-admission/",
  "https://eduflixindia.com/nios-admission/",
  "https://www.toppersmantra.com/online-nios-10th-12th-admission-assam.html",
  "https://www.niosonline.in/",
  "https://academia.asia/nios-admission-in-calicut-6-month-nios-sslc-plus-two/",
  "https://easyadmissions.org/nios-admission-2020-21-in-hyderabad-check-now/",
  "https://eduempire.com/programs/nios-study-centre/",
  "https://successinst.com/",
  "https://spruhaedu.in/nios-pune/",
  "https://www.niosondemandexam.org/",
  "https://www.niosondemand.org/",
  "https://niosondemandexaminations.org/index.html",
  "https://nios-siliguri-centre.com/",
  "https://nios.world/",
  "https://nios.co.in/",
  "https://nios-students.pages.dev/",
  "https://niosuae.com/",
  "https://dubainios.com/",
  "https://niosvisionpoint.com/",
  "https://arvindkumarnitsurat.com/",
  "https://niosadmissiondelhi.com/",
  "https://www.cbsepatrachardelhi.in/nios-admission.php",
  "https://nios-admission.in/",
  "https://www.nioscbse.com/nios-admission/",
  "https://www.tiwariacademy.com/nios/admission/",
  "https://niosadmission.com/",
  "https://www.successmantraacademy.in/",
  "https://niosclass.com/blog/category/nios-admission/",
  "https://www.openstudy.co.in/nios-admission-stream-1/",
  "https://gccniosclasses.classx.co.in/new-courses/123-nios-admission-class-12-science-all-in-one",
  "https://www.vcicguruJi.com/product/tma-solved-math-312-english-medium-class-xii-5e5a3",
  "https://unnatieducation.in/",
];

const FAKE_MOBILE_APPS = [
  "NIOS The S G Network",
  "NIOS Study Material, Devilsgroup",
  "NIOS Study Material, HindiHelp Group",
  "NIOS Books, SuperCop",
  "NIOS All Books, Mukesh Kaushik",
  "PI STUDY CIRCLE",
  "Open Schooling पाठशाला",
  "GCC NIOS CLASSES",
];

function AdvisoryListBlock({
  title,
  items,
  columns = "grid-cols-1 md:grid-cols-2",
}: {
  title: string;
  items: string[];
  columns?: string;
}) {
  return (
    <section className="bg-white border border-[#E2E7ED] rounded-xl overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E7ED] flex items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-bold text-[#102B46] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
          <span>{title}</span>
        </h2>
        <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 shrink-0">
          {items.length} Listed
        </span>
      </div>
      <ol className={`p-5 grid ${columns} gap-x-6 gap-y-2 text-xs sm:text-[13px]`}>
        {items.map((item, idx) => (
          <li
            key={`${item}-${idx}`}
            className="flex items-start gap-2 text-[#252E38] break-all py-1 border-b border-[#F1F5F9]"
          >
            <span className="font-bold text-[#64748B] shrink-0 w-6 text-right">
              {idx + 1}.
            </span>
            <span className="font-mono text-[11px] sm:text-xs text-rose-800">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function FakeWebsitePage() {
  return (
    <InnerPageShell
      title="Important Notice about Fake Websites"
      subtitle="Public Advisory: Beware of fake websites, YouTube channels, Telegram groups, WhatsApp accounts, Instagram handles, and mobile apps impersonating NIOS."
      breadcrumbs={[{ label: "Fake Website Advisory" }]}
      customSidebar={<InformationAboutSidebar />}
    >
      {/* Official Caution Notice */}
      <div className="p-6 bg-rose-50 border border-rose-200 border-l-4 border-l-rose-600 rounded-xl space-y-3 text-sm text-[#252E38] leading-relaxed">
        <div className="flex items-center gap-2 text-rose-800 font-extrabold uppercase text-xs tracking-wider">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          <span>Official Public Advisory — National Institute of Open Schooling (NIOS)</span>
        </div>

        <p>
          It has come to the notice of the National Institute of Open Schooling (NIOS) that
          some fake websites and Apps are providing misleading information about NIOS. The home
          pages and other content are copied from the original website for fraudulent
          intention.
        </p>

        <p>
          NIOS clarifies that all official information regarding NIOS is published only on the
          official NIOS website{" "}
          <a
            href="https://nios.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-700 underline underline-offset-2"
          >
            https://nios.ac.in
          </a>
          . NIOS cautions all stakeholders that responding online on such fake websites or Apps
          could result in compromising crucial personal information that may be misused.
        </p>

        <p>
          These websites and Apps have no affiliation with the National Institute of Open
          Schooling. If you come across any website other than{" "}
          <a
            href="https://nios.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-700 underline underline-offset-2"
          >
            https://nios.ac.in
          </a>{" "}
          that displays content of NIOS, please report it to:{" "}
          <a
            href="mailto:sap@nios.ac.in"
            className="font-bold text-rose-700 underline underline-offset-2"
          >
            sap@nios.ac.in
          </a>
          .
        </p>

        <p className="font-bold text-rose-900">
          Learners and parents are advised to be cautious of Fake WEBSITES and YOUTUBE
          CHANNELS attempting to mislead them. Do not pay money or share personal information to
          these fraudulent websites or channels.
        </p>
      </div>

      {/* All 6 Official Impersonation Lists */}
      <AdvisoryListBlock
        title="The List of Fake (Impersonating) YouTube Channels"
        items={FAKE_YOUTUBE_CHANNELS}
      />

      <AdvisoryListBlock
        title="The List of Fake (Impersonating) Telegram Channels"
        items={FAKE_TELEGRAM_CHANNELS}
      />

      <AdvisoryListBlock
        title="Fake WhatsApp Account Numbers"
        items={FAKE_WHATSAPP_NUMBERS}
        columns="grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
      />

      <AdvisoryListBlock
        title="The List of Fake Instagram Accounts"
        items={FAKE_INSTAGRAM_ACCOUNTS}
      />

      <AdvisoryListBlock
        title="The List of Fake Websites"
        items={FAKE_WEBSITES}
      />

      <AdvisoryListBlock
        title="Fake Mobile Apps Available in Google Play Store"
        items={FAKE_MOBILE_APPS}
      />
    </InnerPageShell>
  );
}
