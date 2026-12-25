import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  BarChart3,
  Presentation,
  Award,
  Download,
  Rocket,
  Handshake,
} from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { StatusPill } from "@/components/StatusPill";
import { Reveal } from "@/components/Reveal";
import { FacultyTestimonials } from "@/components/FacultyTestimonials";
import { newlyLiveCourses } from "@/content/launch";
import { LMS_URL, chapterCount, courseCount, courseGroups, courseUrl } from "@/content/courses";

export const metadata: Metadata = {
  title: "Studio Academy: 5G, 6G, AI, IoT, Drone & Quantum Courses",
  description:
    "Studio Academy is MakeMyTechnology's online learning platform: 12 self-paced courses in 5G, 6G, GNU Radio, IoT, drones, robotics, AI and quantum, with practical labs, quizzes, an AI tutor and certificates.",
  alternates: { canonical: "/5g-6g/studio-academy" },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "MMT 5G/6G Studio — Studio Academy",
  description:
    "Online learning platform with 12 self-paced courses in 5G, 6G, GNU Radio, IoT, drones, robotics, AI and quantum. Narrated lessons, practical labs on the learner's own laptop, quizzes, an AI tutor and certificates.",
  brand: { "@type": "Brand", name: "MakeMyTechnology" },
  category: "Education Technology Software",
};

const stats = [
  { number: String(courseCount), label: "Courses" },
  { number: String(chapterCount), label: "Chapters" },
  { number: String(courseGroups.length), label: "Subject areas" },
];

const capabilities: { icon: typeof GraduationCap; title: string; description: string }[] = [
  {
    icon: Presentation,
    title: "Narrated lessons",
    description:
      "Slide lessons with narration and animation. Learn at your own pace and continue where you left off.",
  },
  {
    icon: FlaskConical,
    title: "Labs on your own laptop",
    description:
      "Practical labs and simulations that you run on your own computer. Many results are checked automatically when you upload them.",
  },
  {
    icon: ClipboardCheck,
    title: "Quizzes",
    description:
      "Quizzes are marked automatically, so you know what you have understood before you move on.",
  },
  {
    icon: Sparkles,
    title: "MMT-AI-Tutor",
    description:
      "A built-in AI tutor for your course questions. It runs in your own browser, so your questions stay on your computer.",
  },
  {
    icon: BarChart3,
    title: "Progress tracking",
    description:
      "See how far you are in each course, chapter by chapter, on your My Progress page.",
  },
  {
    icon: Award,
    title: "Certificates you can verify",
    description:
      "Each certificate can be checked online, so a college or employer can confirm it is genuine.",
  },
];

const screenshots: { src: string; title: string; caption: string }[] = [
  {
    src: "/studio-academy-resume.png",
    title: "Resume Builder",
    caption:
      "Build a resume that pulls in your course progress automatically, with a live preview and multiple templates.",
  },
];

export default function StudioAcademyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Compact tagline header */}
      <section className="bg-navyDeep text-white">
        <div className="container-x pt-6 pb-6 md:pt-8 md:pb-8">
          <Link
            href="/5g-6g"
            className="inline-flex items-center gap-2 text-xs text-skyLight/70 hover:text-coral focus-ring rounded mb-4"
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to 5G/6G Studio
          </Link>
          <div className="text-center">
            <p className="eyebrow mb-3">Studio Academy · MMT 5G/6G Studio</p>
            <h1 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
              Studio Academy.
            </h1>
            <p className="mt-3 text-sm md:text-base italic text-coral font-display">
              Online courses in 5G, 6G, AI, IoT, drones, robotics and quantum.
            </p>
            <div className="mt-4 flex flex-wrap justify-center items-center gap-3">
              <StatusPill tone="flagship">{courseCount} courses</StatusPill>
              <StatusPill tone="dev">Self-paced</StatusPill>
              <StatusPill tone="research">AI Tutor</StatusPill>
            </div>
          </div>
        </div>
      </section>

      {/* Hero — course player screenshot + intro */}
      <section className="bg-navyDeep">
        <div className="container-x pb-12 md:pb-16">
          <Reveal>
            <div className="relative max-w-5xl mx-auto">
              {/* Floating attention badge — links to the certification section */}
              <a
                href="#certification"
                aria-label="Earn a certificate — jump to certification"
                className="group absolute -top-3 right-3 md:-top-4 md:right-6 z-20 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-coral text-white text-xs md:text-sm font-semibold px-4 py-2 md:px-5 md:py-2.5 shadow-lg shadow-coral/40 ring-2 ring-navyDeep hover:bg-coral/90 transition focus-ring"
              >
                <span aria-hidden className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-white/80 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                <Award size={15} aria-hidden="true" />
                Earn a certificate
              </a>
              <figure className="overflow-hidden rounded-2xl ring-1 ring-inset ring-white/10 bg-black shadow-2xl">
                <Image
                  src="/studio-academy-home.png"
                  alt="The Studio Academy home page at studioacademy.courses, with 12 courses available and a course search."
                  width={1440}
                  height={568}
                  className="w-full h-auto block"
                  priority
                />
              </figure>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="max-w-3xl mx-auto mt-8 text-center">
              <p className="lede text-white/85">
                Studio Academy is MakeMyTechnology&apos;s online learning platform.
                Choose from {courseCount} courses in 5G, 6G, GNU Radio, IoT, drones,
                robotics, AI and quantum. Learn with narrated lessons, practical labs
                on your own laptop, quizzes and an AI tutor.
              </p>
              <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
                <ButtonLink
                  href={LMS_URL}
                  external
                  variant="primary"
                  size="lg"
                >
                  Explore the courses on Studio Academy
                  <ArrowUpRight size={18} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href="/contact?vertical=5g-6g&package=studio-academy"
                  variant="outlineLight"
                  size="lg"
                >
                  Request a demo
                </ButtonLink>
                <ButtonLink
                  href="#courses"
                  variant="outlineLight"
                  size="lg"
                >
                  <BookOpen size={18} aria-hidden="true" /> See all {courseCount} courses
                </ButtonLink>
              </div>
              <p className="mt-3 text-xs text-skyLight/60">
                <ArrowUpRight size={12} className="inline align-[-1px]" aria-hidden="true" />{" "}
                All Studio Academy certification courses (5G, 6G, AI, IoT, drones,
                robotics and quantum):{" "}
                <a
                  href={LMS_URL}
                  className="text-skyLight/85 font-medium underline hover:text-white"
                >
                  studioacademy.courses
                </a>
              </p>
            </div>
          </Reveal>

          {/* Key stats row */}
          <Reveal delay={0.18}>
            <div className="max-w-5xl mx-auto mt-12">
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {stats.map((s) => (
                  <li
                    key={s.label}
                    className="rounded-lg bg-white/5 ring-1 ring-white/10 px-4 py-4 text-center"
                  >
                    <span className="block font-display text-3xl font-bold text-coral leading-none">
                      {s.number}
                    </span>
                    <span className="mt-2 block text-[0.65rem] tracking-[0.18em] uppercase font-semibold text-white/75">
                      {s.label}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-center text-xs text-skyLight/70 leading-relaxed">
                Narrated lessons · practical labs · quizzes · AI tutor · certificates
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NEW COURSES — now live */}
      <section className="bg-navyDeep">
        <div className="container-x pb-12 md:pb-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] p-px bg-gradient-to-r from-coral/70 via-gold/45 to-sky/60 shadow-2xl shadow-black/40">
              <div className="relative overflow-hidden rounded-[1.45rem] bg-[#0A1526] p-6 md:p-8">
                {/* glows */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-20 -top-16 h-56 w-56 rounded-full bg-coral/25 blur-3xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-gold/15 blur-3xl"
                />

                <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                  {/* Left — headline */}
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-coral/15 ring-1 ring-inset ring-coral/50 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-coral">
                      <Rocket size={13} aria-hidden="true" /> New on Studio Academy
                    </span>
                    <h2 className="mt-4 font-display text-2xl md:text-3xl font-bold text-white leading-tight">
                      Fresh courses, just added.
                    </h2>
                    <p className="mt-2 text-sm md:text-base text-skyLight/80 max-w-xl">
                      <span className="font-semibold text-white">
                        Private 5G SA with OpenAirInterface
                      </span>{" "}
                      and{" "}
                      <span className="font-semibold text-white">
                        Autonomous Drone Engineering
                      </span>{" "}
                      are live now. Both are hands-on, run on your own laptop and give a
                      certificate on completion.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <ButtonLink
                        href={LMS_URL}
                        external
                        variant="primary"
                        size="lg"
                      >
                        Explore Studio Academy
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>

                  {/* Right — live courses */}
                  <div className="grid gap-3">
                    {newlyLiveCourses.map((c) => (
                      <article
                        key={c.code}
                        className="rounded-xl bg-white/5 ring-1 ring-inset ring-coral/30 p-4 md:p-5 hover:ring-coral/50 transition"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center rounded-full bg-coral/20 text-coral font-mono text-[0.65rem] font-semibold px-2.5 py-0.5">
                            {c.code}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/15 text-[#4ade80] ring-1 ring-inset ring-[#22c55e]/35 text-[0.6rem] tracking-[0.14em] uppercase font-bold px-2 py-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" aria-hidden /> Now live
                          </span>
                        </div>
                        <h3 className="mt-2.5 font-display text-base md:text-lg font-semibold text-white leading-snug">
                          {c.title}
                        </h3>
                        <p className="mt-1.5 text-xs md:text-sm text-skyLight/75 leading-relaxed">
                          {c.blurb}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {c.tags.map((t) => (
                            <li
                              key={t}
                              className="rounded-full bg-white/5 ring-1 ring-inset ring-white/10 px-2.5 py-0.5 text-[0.65rem] font-medium text-white/80"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                        {c.href ? (
                          <a
                            href={c.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-coral hover:text-coral/80 transition"
                          >
                            View course <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-bg section-y">
        <div className="container-x">
          <Reveal>
            <h2 className="display-h2 text-navy max-w-3xl">How you learn.</h2>
            <p className="mt-4 text-lg text-ink2 max-w-3xl">
              Everything you need to go from the first lesson to a finished course, in
              one place.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={(i % 3) * 0.05}>
                  <article className="h-full rounded-2xl bg-white ring-1 ring-line p-6 hover:ring-coral/40 hover:shadow-md transition">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-coralLight text-coral">
                      <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink2 leading-relaxed">
                      {c.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* The courses — full catalogue, grouped by subject */}
      <section id="courses" className="bg-navyDeep text-white section-y scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <div className="flex items-center gap-2">
              <GraduationCap size={18} className="text-gold" aria-hidden="true" />
              <p className="eyebrow !text-gold !mb-0">
                {courseCount} courses · {chapterCount} chapters
              </p>
            </div>
            <h2 className="display-h2 text-white mt-3 max-w-3xl">The courses.</h2>
            <p className="mt-4 text-lg text-skyLight/80 max-w-3xl">
              All courses are self-paced. Open any course to see its chapters and enrol.
            </p>
          </Reveal>

          <div className="mt-10 space-y-10">
            {courseGroups.map((g) => (
              <Reveal key={g.subject}>
                <h3 className="font-display text-lg md:text-xl font-semibold text-gold">
                  {g.subject}
                </h3>
                <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {g.courses.map((co) => (
                    <li key={co.code}>
                      <a
                        href={courseUrl(co.code)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full flex-col rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10 p-5 hover:ring-coral/50 transition focus-ring"
                      >
                        <h4 className="font-display text-base md:text-lg font-semibold text-white leading-snug">
                          {co.title}
                        </h4>
                        <p className="mt-2 text-sm text-skyLight/80 leading-relaxed">
                          {co.blurb}
                        </p>
                        <p className="mt-auto pt-4 text-xs font-medium text-white/70">
                          {[
                            co.hours ? `${co.hours} hours` : null,
                            `${co.chapters} chapters`,
                            co.level ?? null,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-coral">
                          View course <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certification program */}
      <section id="certification" className="bg-bgAlt section-y scroll-mt-24">
        <div className="container-x">
          <Reveal>
            <div className="flex items-center gap-2">
              <Award size={18} className="text-coral" aria-hidden="true" />
              <p className="eyebrow !text-coral !mb-0">Certification</p>
            </div>
            <h2 className="display-h2 text-navy mt-3 max-w-3xl">
              Finish a course. Earn your certificate.
            </h2>
            <p className="mt-4 text-lg text-ink2 max-w-3xl">
              Complete a Studio Academy course and earn a certificate of completion that
              you can download, share and add to your resume.
            </p>
          </Reveal>

          {/* Certificate preview */}
          <Reveal delay={0.08}>
            <figure className="mt-10 max-w-4xl mx-auto overflow-hidden rounded-2xl ring-1 ring-line shadow-lg bg-white">
              <Image
                src="/studio-academy-certificate.png"
                alt="A Studio Academy certificate of completion, issued by MakeMyTechnology, with the learner's name, the course, and the completion date."
                width={1920}
                height={890}
                className="w-full h-auto block"
              />
            </figure>
          </Reveal>

          {/* How it works — 3 steps */}
          <Reveal delay={0.16}>
            <ol className="mt-12 grid gap-4 sm:grid-cols-3 max-w-4xl mx-auto">
              {[
                {
                  icon: ClipboardCheck,
                  title: "Complete the course",
                  body: "Work through every chapter, quiz and hands-on lab in the course.",
                },
                {
                  icon: Award,
                  title: "Get your certificate",
                  body: "Open My Certificates in your account. If it asks you to request the certificate, our team reviews and approves it.",
                },
                {
                  icon: Download,
                  title: "Download and share",
                  body: "Download it any time, share it or add it to your resume. Anyone can check online that it is genuine.",
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="relative rounded-2xl bg-white ring-1 ring-line p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-navy text-white font-display text-sm font-bold shrink-0">
                        {i + 1}
                      </span>
                      <Icon size={20} className="text-coral" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink2 leading-relaxed">{step.body}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          {/* CTA row */}
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
              <ButtonLink
                href={LMS_URL}
                external
                variant="primary"
                size="lg"
              >
                <Download size={18} aria-hidden="true" /> Start a course &amp; earn yours
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Live-platform CTA — "this is where you take the courses" */}
      <section className="bg-navyDeep">
        <div className="container-x pb-14 md:pb-20">
          <Reveal>
            <div className="rounded-2xl bg-gradient-to-br from-coral/20 via-navy to-navy ring-1 ring-inset ring-coral/30 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div>
                <p className="eyebrow !text-coral !mb-1">The live platform</p>
                <h2 className="font-display text-xl md:text-2xl font-bold text-white leading-tight">
                  Go through the courses. Earn your certificate.
                </h2>
                <p className="mt-2 text-sm md:text-base text-skyLight/80 max-w-2xl">
                  Studio Academy is live at
                  <span className="text-white font-semibold [overflow-wrap:anywhere]"> studioacademy.courses</span> —
                  sign in and work through certification courses in 5G, 6G, AI, IoT,
                  drones, robotics and quantum, then download your certificate of
                  completion when you finish.
                </p>
              </div>
              <a
                href={LMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Start learning on Studio Academy — the live learning platform"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-coral hover:bg-coral/90 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-coral/30 ring-1 ring-inset ring-white/15 transition focus-ring"
              >
                Start learning now
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What faculty say — testimonials */}
      <FacultyTestimonials />

      {/* Campus Connect — partner programme teaser */}
      <section className="bg-bg section-y">
        <div className="container-x">
          <Reveal>
            <div className="rounded-2xl bg-white ring-1 ring-line p-6 md:p-8 flex flex-col lg:flex-row lg:items-center gap-6 justify-between hover:ring-coral/40 hover:shadow-md transition">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 text-[0.65rem] md:text-xs font-bold uppercase tracking-[0.2em] text-coral">
                  <Handshake size={14} aria-hidden="true" /> Campus Connect · Partner programme
                </p>
                <h2 className="mt-2 font-display text-xl md:text-2xl font-bold text-navy leading-tight">
                  Bring students to Studio Academy — and earn on every one.
                </h2>
                <p className="mt-1.5 text-sm text-ink2 max-w-2xl">
                  Faculty, placement coordinators and education consultants: partner
                  directly with the makers of Studio Academy. Get your own code and
                  share links, and earn a commission on every student who pays for a
                  course through you.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/campus-connect"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral text-white font-semibold px-6 py-3 text-sm shadow-lg shadow-coral/30 hover:bg-coral/90 transition whitespace-nowrap"
                >
                  Become a partner
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Screenshot gallery */}
      <section className="bg-bgAlt section-y">
        <div className="container-x">
          <Reveal>
            <h2 className="display-h3 text-navy">Inside the platform.</h2>
            <p className="mt-2 text-sm text-muted max-w-2xl">
              The resume builder adds your course progress to your resume for you.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 max-w-3xl mx-auto">
            {screenshots.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.06}>
                <figure className="group overflow-hidden rounded-2xl ring-1 ring-line shadow-md bg-navyDeep">
                  <div className="relative aspect-[1920/890] overflow-hidden">
                    <Image
                      src={s.src}
                      alt={`${s.title} — ${s.caption}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="bg-white px-4 py-3">
                    <div className="text-[0.6rem] tracking-[0.18em] uppercase font-bold text-coral">
                      {s.title}
                    </div>
                    <p className="mt-1 text-sm text-ink2 leading-snug">{s.caption}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
