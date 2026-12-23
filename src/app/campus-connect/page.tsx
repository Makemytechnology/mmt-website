import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Handshake,
  Link2,
  CalendarClock,
  ShieldCheck,
  GraduationCap,
  TrendingUp,
  Users,
  Building2,
  Megaphone,
  Rocket,
  MousePointerClick,
  PhoneCall,
  Send,
  LogIn,
  CheckCircle2,
} from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { StatusPill } from "@/components/StatusPill";
import { Reveal } from "@/components/Reveal";
import { FacultyTestimonials } from "@/components/FacultyTestimonials";
import { CAMPUS_CONNECT } from "@/content/campus-connect";

export const metadata: Metadata = {
  title: "Campus Connect — Partner Programme for Studio Academy",
  description:
    "Join Campus Connect, MakeMyTechnology's partner programme for Studio Academy. Bring students to hands-on 5G, 6G, AI, IoT, drone and robotics courses and earn a commission on every student who pays through you — with your own partner code, one-click share links, and monthly payouts.",
  alternates: { canonical: "/campus-connect" },
  openGraph: {
    title: "Campus Connect — Partner Programme for Studio Academy",
    description:
      "Bring students to Studio Academy's hands-on courses and earn a commission on every paid student. Your own partner code, one-click links for students, and monthly payouts — direct with the makers of Studio Academy.",
    url: "/campus-connect",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Connect — Partner Programme for Studio Academy",
    description:
      "Bring students to Studio Academy's hands-on courses and earn a commission on every paid student. Direct with the makers of Studio Academy.",
  },
};

const benefits: { icon: typeof Handshake; title: string; body: string }[] = [
  {
    icon: TrendingUp,
    title: "Earn on every paid student",
    body: "Earn a commission on every student who pays for a course through your link. The more students you bring, the more you earn — there's no cap.",
  },
  {
    icon: Link2,
    title: "Your own code & share links",
    body: "Get a permanent partner code and personal share links. Share them anywhere — your code travels with every student who follows your link.",
  },
  {
    icon: MousePointerClick,
    title: "One click for students",
    body: "Students open your link, sign in with Google, and your code is filled in for them automatically. No forms to copy, nothing to remember.",
  },
  {
    icon: CalendarClock,
    title: "Paid every month",
    body: "Payouts land every month on the 5th, straight to your bank account or UPI. Clear, on-time, every month.",
  },
  {
    icon: ShieldCheck,
    title: "Direct with the makers",
    body: "Partner directly with MakeMyTechnology, the team behind Studio Academy. No middleman, no reseller — just you and the people who build the courses.",
  },
  {
    icon: GraduationCap,
    title: "Courses students want",
    body: "Refer students to hands-on, certificate-backed training in 5G, 6G, AI, IoT, drones and robotics — built and taught on real engineering.",
  },
];

const steps: { icon: typeof LogIn; title: string; body: string }[] = [
  {
    icon: LogIn,
    title: "Sign in with Google",
    body: "Start in seconds — no password to set up. Sign in with your Google account to begin your partner request.",
  },
  {
    icon: Send,
    title: "Send a short request",
    body: "Tell us who you are — your name, designation and mobile number. That's all we need to get started.",
  },
  {
    icon: PhoneCall,
    title: "Talk to our team",
    body: "Our team calls you, walks you through the programme, answers your questions, and accepts your request.",
  },
  {
    icon: Rocket,
    title: "Share your link & earn",
    body: "Get your partner code and links, start sharing them with students, and earn a commission on every one who enrolls and pays.",
  },
];

const audience: { icon: typeof Users; label: string }[] = [
  { icon: GraduationCap, label: "College faculty" },
  { icon: Users, label: "Training & placement coordinators" },
  { icon: Megaphone, label: "Education consultants" },
  { icon: Building2, label: "Training institutes" },
  { icon: Users, label: "Student community leaders" },
  { icon: Handshake, label: "Anyone with reach into engineering colleges" },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Who can become a Campus Connect partner?",
    a: "Anyone with reach into engineering colleges — faculty, training & placement coordinators, education consultants, training institutes and student community leaders. If you can connect students with hands-on tech courses, this is for you.",
  },
  {
    q: "How do I get paid?",
    a: "You earn a commission on every student who pays for a course through your link. Payouts are made every month on the 5th, straight to your bank account or UPI.",
  },
  {
    q: "Do students have to enter my code?",
    a: "No. Your share link fills your partner code in for them. Students just open the link, sign in with Google, and enroll — your code is applied in one click.",
  },
  {
    q: "Is there a limit to how many students I can bring?",
    a: "No. There's no cap. The more students you bring, the more you earn.",
  },
  {
    q: "How do I start?",
    a: "Sign in with Google and send a short request with your name, designation and mobile number. Our team will call you, explain the programme, and accept your request — then you can start sharing your link.",
  },
];

export default function CampusConnectPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navyDeep text-white">
        {/* glows */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-coral/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-sky/15 blur-3xl"
        />
        <div className="container-x relative pt-14 pb-16 md:pt-20 md:pb-24">
          <div className="max-w-3xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <StatusPill tone="dev">Campus Connect</StatusPill>
                <StatusPill tone="research">Partner Programme</StatusPill>
              </div>
              <p className="eyebrow mt-5">Studio Academy · by MakeMyTechnology</p>
              <h1 className="mt-3 display-h1 text-white">
                Bring students in.{" "}
                <span className="text-coral">Earn as they learn.</span>
              </h1>
              <p className="mt-6 lede max-w-2xl">
                Campus Connect is MakeMyTechnology&rsquo;s partner programme for
                Studio Academy. Bring students to hands-on courses in 5G, 6G, AI,
                IoT, drones and robotics — and earn a commission on every student
                who pays for a course through you.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink href={CAMPUS_CONNECT.apply} external variant="primary" size="lg">
                  Become a partner
                  <ArrowUpRight size={18} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={CAMPUS_CONNECT.login} external variant="outlineLight" size="lg">
                  <LogIn size={18} aria-hidden="true" /> Partner sign-in
                </ButtonLink>
              </div>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-skyLight/75">
                <ShieldCheck size={16} className="text-coral shrink-0" aria-hidden="true" />
                Work directly with the makers of Studio Academy — no middleman.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-bg section-y">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-coral">Why partner with us</p>
            <h2 className="display-h2 text-navy mt-3 max-w-3xl">
              A partnership built to reward your reach.
            </h2>
            <p className="mt-4 text-lg text-ink2 max-w-3xl">
              Everything you need to turn your network into a steady stream of
              students — and a commission on every one who pays.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.title} delay={(i % 3) * 0.05}>
                  <article className="h-full rounded-2xl bg-white ring-1 ring-line p-6 hover:ring-coral/40 hover:shadow-md transition">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-coralLight text-coral">
                      <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink2 leading-relaxed">{b.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-navyDeep text-white section-y">
        <div className="container-x">
          <Reveal>
            <div className="flex items-center gap-2">
              <Rocket size={18} className="text-gold" aria-hidden="true" />
              <p className="eyebrow !text-gold !mb-0">Four simple steps</p>
            </div>
            <h2 className="display-h2 text-white mt-3 max-w-3xl">
              Join in minutes. Earn from day one.
            </h2>
            <p className="mt-4 text-lg text-skyLight/80 max-w-3xl">
              No paperwork, no setup fees. Sign in, send a short request, and start
              sharing your link.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.06}>
                  <li className="relative h-full rounded-2xl bg-white/5 ring-1 ring-inset ring-white/10 p-6 hover:ring-coral/40 transition">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-coral text-white font-display text-sm font-bold shrink-0">
                        {i + 1}
                      </span>
                      <Icon size={20} className="text-coral" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-white leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-skyLight/75 leading-relaxed">{s.body}</p>
                  </li>
                </Reveal>
              );
            })}
          </ol>

          <Reveal delay={0.1}>
            <div className="mt-10">
              <ButtonLink href={CAMPUS_CONNECT.apply} external variant="primary" size="lg">
                Start your partner request
                <ArrowUpRight size={18} aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="bg-bgAlt section-y">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-coral">Who it&rsquo;s for</p>
            <h2 className="display-h2 text-navy mt-3 max-w-3xl">
              Made for people who reach students.
            </h2>
            <p className="mt-4 text-lg text-ink2 max-w-3xl">
              If you&rsquo;re close to engineering students and the colleges that
              teach them, Campus Connect turns that reach into a partnership.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {audience.map((a, i) => {
              const Icon = a.icon;
              return (
                <Reveal key={a.label} delay={(i % 3) * 0.05}>
                  <div className="flex items-center gap-4 rounded-xl bg-white ring-1 ring-line px-5 py-4 hover:ring-coral/40 hover:shadow-sm transition">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-coral/10 text-coral shrink-0">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-display font-semibold text-navy text-sm md:text-base leading-snug">
                      {a.label}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW STUDENTS USE YOUR LINK */}
      <section className="bg-bg section-y">
        <div className="container-x">
          <Reveal>
            <div className="rounded-2xl bg-white ring-1 ring-line p-6 md:p-10 shadow-sm">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <p className="eyebrow text-coral">One link, one click</p>
                  <h2 className="display-h3 text-navy mt-3">
                    The easiest thing you&rsquo;ll ask a student to do.
                  </h2>
                  <p className="mt-4 text-base text-ink2 leading-relaxed">
                    You don&rsquo;t have to explain codes or forms. Your share link
                    does the work — the student&rsquo;s enrollment is credited to you
                    automatically.
                  </p>
                </div>
                <ol className="space-y-3">
                  {[
                    "You share your personal partner link.",
                    "The student opens it and signs in with Google.",
                    "Your partner code is filled in for them — one click.",
                    "They enroll, and the student is credited to you.",
                  ].map((line, i) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 rounded-xl bg-bgAlt ring-1 ring-line px-4 py-3"
                    >
                      <span className="mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-coral/10 text-coral font-display text-xs font-bold shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-sm text-ink2 leading-snug">{line}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What faculty say — FDP testimonials */}
      <FacultyTestimonials />

      {/* FAQ */}
      <section className="bg-bgAlt section-y">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-coral">Questions</p>
            <h2 className="display-h2 text-navy mt-3 max-w-3xl">Good to know.</h2>
          </Reveal>

          <div className="mt-10 max-w-3xl space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={(i % 4) * 0.04}>
                <details className="group rounded-2xl bg-white ring-1 ring-line p-5 md:p-6 open:ring-coral/40 transition">
                  <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                    <span className="font-display text-base md:text-lg font-semibold text-navy leading-snug">
                      {f.q}
                    </span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-coral transition-transform group-open:rotate-90"
                    />
                  </summary>
                  <p className="mt-3 text-sm md:text-base text-ink2 leading-relaxed">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-navyDeep">
        <div className="container-x pb-16 md:pb-24 pt-4">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.5rem] p-px bg-gradient-to-r from-coral/70 via-gold/45 to-sky/60 shadow-2xl shadow-black/40">
              <div className="relative overflow-hidden rounded-[1.45rem] bg-[#0A1526] p-8 md:p-12 text-center">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-20 -top-16 h-56 w-56 rounded-full bg-coral/25 blur-3xl"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-sky/15 blur-3xl"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-coral/15 ring-1 ring-inset ring-coral/50 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-coral">
                    <Handshake size={13} aria-hidden="true" /> Become a partner
                  </span>
                  <h2 className="mt-4 font-display text-2xl md:text-4xl font-bold text-white leading-tight">
                    Ready to turn your reach into a partnership?
                  </h2>
                  <p className="mt-3 text-sm md:text-base text-skyLight/80 max-w-2xl mx-auto">
                    Sign in, send a short request, and our team will take it from
                    there. Start sharing your link and earn a commission on every
                    paid student.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center items-center gap-4">
                    <ButtonLink href={CAMPUS_CONNECT.apply} external variant="primary" size="lg">
                      Apply now
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink href={CAMPUS_CONNECT.login} external variant="outlineLight" size="lg">
                      <LogIn size={18} aria-hidden="true" /> Partner sign-in
                    </ButtonLink>
                  </div>
                  <p className="mt-5 text-xs text-skyLight/60">
                    <CheckCircle2 size={12} className="inline align-[-1px] mr-1" aria-hidden="true" />
                    Free to join ·{" "}
                    <a
                      href={CAMPUS_CONNECT.programme}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-white"
                    >
                      Programme details
                    </a>{" "}
                    ·{" "}
                    <a
                      href={CAMPUS_CONNECT.terms}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-white"
                    >
                      Partner terms
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
