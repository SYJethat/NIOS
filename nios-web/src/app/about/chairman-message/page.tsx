import type { Metadata } from "next";
import Image from "next/image";
import { AboutPageShell } from "@/components/about/AboutPageShell";

export const metadata: Metadata = {
  title: "Chairman's Message",
  description:
    "Message from Prof. Akhilesh Mishra, Chairman, National Institute of Open Schooling (NIOS).",
};

export default function ChairmanMessagePage() {
  return (
    <AboutPageShell
      title="Chairman's Message"
      subtitle="Message from Prof. Akhilesh Mishra, Chairman, National Institute of Open Schooling (NIOS)."
      breadcrumbs={[
        { label: "About NIOS", href: "/about" },
        { label: "Chairman's Message" },
      ]}
    >
      <div className="space-y-6">
        {/* Chairperson Header Card */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-6 bg-[#F6F7F9] border border-[#E2E7ED] rounded-xl">
          <div className="relative h-28 w-28 rounded-full overflow-hidden border-4 border-white shadow-md shrink-0 bg-white">
            <Image
              src="/images/leadership/chairperson-akhilesh-mishra.jpg"
              alt="Prof. Akhilesh Mishra, Chairman, NIOS"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#174F7A]">
              Office of the Chairperson
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#102B46] mt-1">
              Prof. Akhilesh Mishra
            </h2>
            <p className="text-sm font-semibold text-[#697586] mt-0.5">
              Chairman, National Institute of Open Schooling (NIOS)
            </p>
            <p className="text-xs text-[#697586] mt-1">
              An Autonomous Institution under Ministry of Education, Government of India
            </p>
          </div>
        </div>

        {/* Full Message Body */}
        <article className="p-6 sm:p-8 bg-white border border-[#E2E7ED] rounded-xl space-y-4 text-sm sm:text-base text-[#252E38] leading-relaxed">
          <p className="font-bold text-[#102B46]">Dear learners,</p>

          <p>
            Welcome to the National Institute of Open Schooling (NIOS), an institution
            dedicated to empowering individuals through flexible, accessible, and quality
            education. As the Chairperson, NIOS my overall vision thrives on transparency,
            accountability, technology integration and innovation into education.
          </p>

          <p>
            In a landmark move towards inclusive education, NIOS has launched several
            initiatives aligned to the NEP 2020 for inclusive, accessible, and equitable
            education for all and supports the vision of the UN Sustainable Development Goal
            4 (Quality Education). Building on our philosophy to support multilingualism, we
            have launched self-learning materials (SLMs) in 14 mediums at Secondary Level
            and 8 mediums in Senior Secondary Level with 20 Languages at Secondary Level and
            14 Languages at Senior Secondary Level offered as Academic subjects.
          </p>

          <p>
            By offering SLMs in regional languages, NIOS addresses the linguistic barriers
            that many learners face, particularly those from remote and marginalized
            communities. SLMs are meticulously designed to support students who pursue
            education through the open schooling system, enabling them to study
            independently at their own pace.
          </p>

          <p>
            We are proud to foster an educational environment that encouraged to explore,
            discover, and grow at their own pace, through On-Demand Examination System which
            is a special provision that helps the student to take up the examinations as per
            their level of preparation and convenience when they feels ready for the
            examination.
          </p>

          <p>
            We aim to foster an inclusive, lifelong learning ecosystem with UL-LAS
            (Understanding Lifelong Learning for All in Society) scheme, to empower learners
            from all sections of society. Our target groups are school dropouts, women and
            girls, tribal and rural populations, persons with disabilities, workers in the
            unorganized sector. With our learner-centric approach, we continue to offer
            diverse and inclusive programs that cater to a wide range of academic,
            vocational, and skill-based needs to create a knowledgeable, skilled, and
            resilient society.
          </p>

          <p>
            NIOS has launched Self-Learning Materials (SLM) in Natya Kala, the classical
            art of dance and theatre, this initiative is committed to integration of
            India&apos;s traditional knowledge systems into mainstream education. The
            self-learning materials aim to provide an in-depth understanding of both
            theoretical and practical aspects. Designed to be user-friendly and accessible,
            these resources cater to learners across diverse age groups and backgrounds,
            encouraging them to appreciate and preserve the timeless art form and
            traditions.
          </p>

          <p>
            As the Chairperson, I encourage you to explore the many opportunities from school
            education to vocational training and adult education. We are committed to
            provide flexible and holistic educational opportunities to empower individuals to
            learn at their own pace and pursue their unique dreams.
          </p>

          <div className="pt-4 border-t border-[#E2E7ED] space-y-1">
            <p className="font-semibold text-[#102B46]">Best wishes to each learner.</p>
            <p className="font-bold text-[#102B46] pt-2">Prof. Akhilesh Mishra</p>
            <p className="text-sm font-semibold text-[#174F7A]">Chairman</p>
            <p className="text-sm text-[#697586]">
              National Institute of Open Schooling
            </p>
          </div>
        </article>
      </div>
    </AboutPageShell>
  );
}
