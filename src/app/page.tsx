import type { Metadata } from "next";
import { SetupSlideshow } from "@/components/SetupSlideshow";
import Link from "next/link";
import { TrainFront, Shield, Building2, Zap, Anchor, Pickaxe, ChevronRight, Download, ArrowRight, Award, Rocket, ArrowUpRight, Handshake } from "lucide-react";
import { VerticalCard } from "@/components/VerticalCard";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { FacultyTestimonials } from "@/components/FacultyTestimonials";
import { verticals } from "@/content/verticals";

const industryVerticals = [
  { name: "Railways", icon: TrainFront },
  { name: "Defence", icon: Shield },
  { name: "Smart City", icon: Building2 },
  { name: "Energy", icon: Zap },
  { name: "Ports", icon: Anchor },
  { name: "Mining", icon: Pickaxe },
];

// Scrolling "New updates" ticker on the home page.
const newUpdates: { text: string; href?: string; external?: boolean; isNew?: boolean }[] = [
  {
    text: "Campus Connect partner programme is live — earn a commission on every student you bring",
    href: "/campus-connect",
    isNew: true,
  },
  {
    text: "New course: Private 5G SA with OpenAirInterface — now live on Studio Academy",
    href: "https://studioacademy.makemytechnology.com/",
    external: true,
    isNew: true,
  },
  {
    text: "Earn a certificate for every Studio Academy course",
    href: "/5g-6g/studio-academy#certification",
  },
  { text: "Drone Technology & UAV Systems course — coming soon" },
  { text: "MakeMyTechnology is now an NVIDIA Inception Program member" },
];

export const metadata: Metadata = {
  title: "MakeMyTechnology",
  description:
    "Deep Edu-Tech Center of Excellence with six platforms — 5G/6G Studio, IoT Fabric, GNU Radio Kit, Cognify, QGuard, and Robotics Solutions — serving Railways, Defence, Smart City, Energy, Ports, and Mining. Spec-faithful engineering. Production-ready software and hardware.",
  alternates: { canonical: "/" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MakeMyTechnology",
  url: "https://makemytechnology.com",
  email: "info@makemytechnology.com",
  description:
    "MakeMyTechnology builds independent deep-tech products across 5G/6G, IoT, AI, robotics, and quantum-safe security.",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* PLATFORMS — first section of the page */}
      <section className="bg-bg pt-8 pb-12 md:pt-10 md:pb-16">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-coral">
                Deep Edu-Tech Center of Excellence
              </p>
              <p className="eyebrow text-navy/60 mt-6">Six platforms</p>
              <h1 className="display-h2 text-navy mt-3">
                Independent platforms. Shared engineering culture.
              </h1>
              <p className="mt-4 text-lg text-ink2">
                Each platform has its own product family and roadmap. 5G/6G Studio is
                flagship and shipping today; the others are in active development with
                design partners.
              </p>
            </Reveal>

            {/* Free & open-source Studio — download card (fills the hero's right space) */}
            <Reveal className="lg:col-span-5" delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl p-px bg-gradient-to-br from-coral/70 via-gold/40 to-sky/50 shadow-xl shadow-black/20">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d2340] via-[#0A1526] to-[#0A1526] p-6 md:p-7">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-coral/25 blur-3xl"
                  />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-coral/15 ring-1 ring-inset ring-coral/50 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-coral">
                    Free &amp; open-source
                  </span>
                  <h2 className="relative mt-3 font-display text-xl md:text-2xl font-bold text-white leading-tight">
                    The MMT 5G/6G Studio is free to download.
                  </h2>
                  <p className="relative mt-2 text-sm text-skyLight/80">
                    A full 5G Standalone core plus the SA Tester software — open source.
                    Runs on your own system — works even on Windows.
                  </p>
                  <div className="relative mt-5">
                    <Link
                      href="/5g-6g/studio-core"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral text-white font-semibold px-6 py-3 text-sm shadow-lg shadow-coral/40 ring-1 ring-white/15 hover:bg-coral/90 hover:brightness-110 transition"
                    >
                      <Download size={17} aria-hidden="true" /> Download the free Studio Core
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Small, unobtrusive certified-courses note */}
              <Link
                href="/5g-6g/studio-academy#certification"
                aria-label="Studio Academy certified courses — earn a certificate"
                className="group mt-3 flex items-center gap-3 rounded-xl bg-white ring-1 ring-line px-4 py-2.5 hover:ring-coral/40 hover:shadow-sm transition"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-coral/10 text-coral shrink-0">
                  <Award size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-navy leading-tight">
                    Certified courses — earn a certificate
                  </span>
                  <span className="block text-[0.7rem] text-muted leading-snug">
                    Studio Academy · 5G &amp; wireless
                  </span>
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="text-coral shrink-0 group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

              {/* Small, unobtrusive Campus Connect partner note */}
              <Link
                href="/campus-connect"
                aria-label="Campus Connect — become a Studio Academy partner and earn a commission"
                className="group mt-3 flex items-center gap-3 rounded-xl bg-white ring-1 ring-line px-4 py-2.5 hover:ring-coral/40 hover:shadow-sm transition"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-coral/10 text-coral shrink-0">
                  <Handshake size={16} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-navy leading-tight">
                    Become a partner — earn on every student
                  </span>
                  <span className="block text-[0.7rem] text-muted leading-snug">
                    Campus Connect · partner programme
                  </span>
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="text-coral shrink-0 group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {verticals.map((v, i) => (
              <Reveal key={v.slug} delay={i * 0.06}>
                <VerticalCard v={v} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEW COURSE — Studio Academy */}
      <section className="bg-navyDeep border-t border-white/5">
        <div className="container-x py-8 md:py-10">
          <Reveal>
            <div className="rounded-2xl bg-gradient-to-r from-coral/20 via-navy to-navy ring-1 ring-inset ring-coral/30 px-6 py-6 md:px-8 md:py-7 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8 justify-between">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 text-[0.65rem] md:text-xs font-bold uppercase tracking-[0.2em] text-coral">
                  <Rocket size={14} aria-hidden="true" /> Studio Academy · New course
                </p>
                <h2 className="mt-2 font-display text-xl md:text-2xl font-bold text-white leading-tight">
                  Now live: Private 5G SA with OpenAirInterface.
                </h2>
                <p className="mt-1.5 text-sm text-skyLight/75 max-w-xl">
                  Build your own 5G Standalone network from open-source code — hands-on, with a
                  certificate on completion. Drone Technology &amp; UAV Systems is coming soon.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/15 text-[#4ade80] ring-1 ring-inset ring-[#22c55e]/35 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" aria-hidden /> Now live
                </span>
                <a
                  href="https://studioacademy.makemytechnology.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral text-white font-semibold px-5 py-2.5 text-sm shadow-lg shadow-coral/30 ring-1 ring-white/15 hover:bg-coral/90 transition whitespace-nowrap"
                >
                  View the course
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NEW UPDATES — scrolling announcement ticker */}
      <section
        className="relative bg-navyDeep border-y border-white/5 overflow-hidden"
        style={{ ["--marquee-bg" as string]: "#061428" } as React.CSSProperties}
        aria-label="Latest updates"
      >
        <div className="flex items-stretch">
          {/* Fixed "NEW UPDATES" tag with a live pulse */}
          <div className="relative z-20 shrink-0 flex items-center gap-2 bg-coral text-white pl-5 pr-4 md:pl-8 md:pr-5">
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-white/80 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="text-[0.65rem] md:text-xs font-bold uppercase tracking-[0.18em] whitespace-nowrap">
              New updates
            </span>
          </div>

          {/* Scrolling announcements */}
          <div className="relative min-w-0 flex-1">
            <Marquee speed={38}>
              {newUpdates.map((u) => {
                const body = (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span>{u.text}</span>
                    {u.isNew ? (
                      <span className="rounded-full bg-coral/20 text-coral ring-1 ring-inset ring-coral/40 px-1.5 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.14em]">
                        New
                      </span>
                    ) : null}
                  </>
                );
                const cls =
                  "inline-flex items-center gap-2 text-xs md:text-sm font-medium whitespace-nowrap";
                if (u.href && u.external) {
                  return (
                    <a
                      key={u.text}
                      href={u.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cls} text-white/85 hover:text-coral transition-colors`}
                    >
                      {body}
                    </a>
                  );
                }
                if (u.href) {
                  return (
                    <Link
                      key={u.text}
                      href={u.href}
                      className={`${cls} text-white/85 hover:text-coral transition-colors`}
                    >
                      {body}
                    </Link>
                  );
                }
                return (
                  <span key={u.text} className={`${cls} text-white/80`}>
                    {body}
                  </span>
                );
              })}
            </Marquee>
          </div>
        </div>
      </section>

      {/* CAMPUS CONNECT — partner programme teaser */}
      <section className="bg-bgAlt border-t border-line">
        <div className="container-x py-10 md:py-12">
          <Reveal>
            <div className="rounded-2xl bg-white ring-1 ring-line p-6 md:p-8 flex flex-col lg:flex-row lg:items-center gap-6 justify-between hover:ring-coral/40 transition">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 text-[0.65rem] md:text-xs font-bold uppercase tracking-[0.2em] text-coral">
                  <Handshake size={14} aria-hidden="true" /> Campus Connect · Partner programme
                </p>
                <h2 className="mt-2 font-display text-xl md:text-2xl font-bold text-navy leading-tight">
                  Bring students to Studio Academy — and earn on every one.
                </h2>
                <p className="mt-1.5 text-sm text-ink2 max-w-2xl">
                  Partner directly with the makers of Studio Academy. Get your own
                  partner code and share links, and earn a commission on every student
                  who pays for a course through you.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/campus-connect"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral text-white font-semibold px-6 py-3 text-sm shadow-lg shadow-coral/30 hover:bg-coral/90 transition whitespace-nowrap"
                >
                  Become a partner
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* YOUTUBE — we're on YouTube */}
      <section className="bg-navyDeep">
        <div className="container-x py-12 md:py-16">
          <Reveal>
            {/* gradient border wrapper */}
            <div className="rounded-[1.75rem] p-px bg-gradient-to-r from-coral/70 via-white/10 to-sky/60 shadow-2xl shadow-black/50">
              <div className="relative overflow-hidden rounded-[1.7rem] bg-[#0A1526]">
                {/* red glow (left) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full bg-coral/25 blur-3xl"
                />
                {/* halftone dots (right) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 w-2/3"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.14) 1.1px, transparent 1.1px)",
                    backgroundSize: "15px 15px",
                    WebkitMaskImage: "linear-gradient(to right, transparent, black 85%)",
                    maskImage: "linear-gradient(to right, transparent, black 85%)",
                  }}
                />

                <div className="relative flex flex-col md:flex-row md:items-center gap-6 md:gap-8 px-6 py-8 md:px-10 md:py-9">
                  {/* Glossy YouTube play mark with halo */}
                  <div className="relative shrink-0 mx-auto md:mx-0">
                    <div
                      aria-hidden
                      className="absolute inset-0 -m-5 rounded-full bg-coral/30 blur-2xl"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 -m-3 rounded-full ring-1 ring-white/10"
                    />
                    <span className="relative inline-flex items-center justify-center w-[4.5rem] h-[4.5rem] rounded-[1.5rem] bg-gradient-to-b from-[#ff4136] to-[#c81e14] shadow-lg shadow-coral/40 ring-1 ring-white/25">
                      {/* top gloss */}
                      <span
                        aria-hidden
                        className="absolute inset-x-1 top-1 h-1/2 rounded-t-[1.2rem] bg-gradient-to-b from-white/30 to-transparent"
                      />
                      <svg
                        width="34"
                        height="34"
                        viewBox="0 0 24 24"
                        fill="white"
                        aria-hidden="true"
                        className="relative drop-shadow"
                      >
                        <path d="M9 6.5v11l9-5.5z" />
                      </svg>
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0 text-center md:text-left">
                    <p className="text-[0.7rem] md:text-xs font-bold uppercase tracking-[0.28em] text-coral">
                      We&rsquo;re on YouTube
                    </p>
                    <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                      See MMT in action.
                    </h2>
                    <p className="mt-2 text-sm md:text-base text-skyLight/70 max-w-xl mx-auto md:mx-0">
                      Demos, live setups, and deep-dives across our 5G/6G Studio, GNU
                      Radio Kit, and more — straight from our lab.
                    </p>
                  </div>

                  {/* Divider */}
                  <div
                    aria-hidden
                    className="hidden md:block h-20 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
                  />

                  {/* Glossy button */}
                  <a
                    href="https://www.youtube.com/@bixbisystemspvtltd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group shrink-0 mx-auto md:mx-0 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#ff4136] to-[#d21e14] text-white font-semibold px-7 py-3.5 text-base shadow-lg shadow-coral/40 ring-1 ring-white/20 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-navyDeep transition"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="white"
                      aria-hidden="true"
                    >
                      <path d="M9 6.5v11l9-5.5z" />
                    </svg>
                    Visit our channel
                    <ChevronRight
                      size={18}
                      aria-hidden="true"
                      className="group-hover:translate-x-0.5 transition-transform"
                    />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VERTICALS — industries we serve */}
      <section className="bg-white py-12 md:py-16 border-t border-line">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-coral">Verticals we serve</p>
            <h2 className="display-h2 text-navy mt-3 max-w-3xl">
              Built for mission-critical industries.
            </h2>
            <p className="mt-4 text-lg text-ink2 max-w-3xl">
              Our platforms power deployments across the sectors where reliability,
              security, and spec-faithful engineering are non-negotiable.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            {industryVerticals.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.name} delay={i * 0.05}>
                  <div className="group relative h-full rounded-xl bg-bg ring-1 ring-line p-5 md:p-6 text-center hover:ring-coral/40 hover:shadow-md transition">
                    <div className="mx-auto w-12 h-12 rounded-full bg-coral/10 ring-1 ring-coral/20 flex items-center justify-center group-hover:bg-coral/15 transition">
                      <Icon className="w-6 h-6 text-coral" strokeWidth={1.75} />
                    </div>
                    <div className="mt-3 font-display font-semibold text-navy text-sm md:text-base">
                      {v.name}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <section
        className="relative bg-navyDeep border-t border-white/5 overflow-hidden"
        style={{ ["--marquee-bg" as string]: "#061428" } as React.CSSProperties}
      >
        <Marquee speed={45}>
          {[
            "3GPP Rel-17",
            "Python · C/DPDK UPF",
            "Kotlin · Jetpack Compose",
            "WASM · Compose Multiplatform",
            "Python · Flask",
            "Robot Framework · 202 tests",
            "tshark · 49 Lua dissectors",
            "Ktor :8080 · REST/SSE/WS",
            "Ollama · Claude · GPT · Gemini",
            "5G-AKA · IMS-AKA · IPsec",
            "VoNR · ViNR · MCPTT",
            "PostgreSQL · SQLite · Room",
            "Docker · GitHub Actions",
          ].map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 ring-1 ring-white/10 text-xs md:text-sm font-mono text-white/85 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-coral" aria-hidden />
              {s}
            </span>
          ))}
        </Marquee>
      </section>

      {/* FROM THE FIELD — real setup showcase */}
      <section className="bg-bg py-12 md:py-16">
        <div className="container-x">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-coral">From the field</p>
              <h2 className="display-h2 text-navy mt-3">
                Live, on real hardware.
              </h2>
              <p className="mt-6 text-lg text-ink2 leading-relaxed">
                MMT 5G/6G Studio running end-to-end at a customer workshop —
                <span className="font-semibold text-navy"> Studio Core</span> serving live
                NAS / NGAP traffic on the monitor,
                <span className="font-semibold text-navy"> Studio Field</span> on the COTS
                Android handsets, and
                <span className="font-semibold text-navy"> Studio Fleet</span> dashboard
                aggregating KPIs on the laptop.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink2">
                <li className="flex gap-3">
                  <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                  <span>Single-binary Go core + C/DPDK data plane on the test rig</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                  <span>Multi-UE drive-test from two phones, KPIs streamed to the fleet</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                  <span>Full RAN + core stack on commodity laptops — no special hardware</span>
                </li>
              </ul>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <SetupSlideshow
                interval={3000}
                slides={[
                  {
                    src: "/setup.jpg",
                    alt: "MMT 5G/6G Studio running end-to-end at a customer workshop — monitor with Studio Core terminal, two Android phones running Studio Field, and a laptop dashboard from Studio Fleet.",
                    eyebrow: "Live workshop",
                    tag: "Studio Core · Field · Fleet",
                    caption: "The full 5G/6G Studio running end-to-end on commodity hardware.",
                  },
                  {
                    src: "/setup-pes.jpg",
                    alt: "MMT 5G/6G Studio deployed at PES University — a portable MMT unit with antennas beside a monitor, running Studio Core with COTS phones.",
                    eyebrow: "Live deployment · PES University",
                    tag: "Studio Core · gNB",
                    caption: "A portable MMT 5G/6G Studio deployed on campus at PES University.",
                  },
                  {
                    src: "/setup-sona.jpg",
                    alt: "MMT 5G/6G Studio deployed at Sona College of Technology — a tripod-mounted MMT unit between MMT and Sona-branded monitors with a server rack.",
                    eyebrow: "Live deployment · Sona College of Technology",
                    tag: "Studio Core · gNB",
                    caption: "A full MMT 5G/6G Studio lab set up at Sona College of Technology.",
                  },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* What faculty say — FDP testimonials */}
      <FacultyTestimonials />

      {/* About / contact card */}
      <section className="bg-white py-12 md:py-16 border-t border-line">
        <div className="container-x">
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <div className="w-full rounded-2xl bg-bg ring-1 ring-line p-6 md:p-8">
                <p className="eyebrow text-coral">About MakeMyTechnology</p>
                <h2 className="display-h2 text-navy mt-3">Deep Edu-Tech Center of Excellence.</h2>
                <p className="mt-4 text-base text-ink2 leading-relaxed">
                  MakeMyTechnology is a Deep Edu-Tech Center of Excellence providing
                  complete 5G lab setups, the Advanced GNU Radio Kit, M2M / IoT sensor
                  platforms, and Studio Academy — our LMS-based learning management
                  software built for students.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-ink2">
                  <li className="flex gap-3">
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span><span className="font-semibold text-navy">5G Lab Setup</span> — complete teaching and research lab</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span>
                      <Link href="/gnu-radio" className="font-semibold text-navy hover:text-coral transition">
                        Advanced GNU Radio Kit
                      </Link>{" "}
                      — 210 hands-on SDR experiments on real radios
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span><span className="font-semibold text-navy">M2M / IoT Sensors</span> — oneM2M multi-tenant edge platform</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span><span className="font-semibold text-navy">Studio Academy LMS</span> — learning management software for students</span>
                  </li>
                </ul>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span className="text-ink2">
                      <span className="block font-semibold text-navy mb-0.5">Phone</span>
                      <a href="tel:+916361031970" className="hover:text-coral transition">
                        +91 63610 31970
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-coral shrink-0" aria-hidden />
                    <span className="text-ink2">
                      <span className="block font-semibold text-navy mb-0.5">Email</span>
                      <a href="mailto:info@makemytechnology.com" className="hover:text-coral transition">
                        info@makemytechnology.com
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
