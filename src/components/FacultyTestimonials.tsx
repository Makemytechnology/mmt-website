import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";

/**
 * "What faculty say" — feedback from partner colleges and faculty.
 *
 * Quotes, names, roles, colleges and star counts are as given. Two quotes had
 * one whole sentence left out at the site owner's request; nothing is reworded.
 * One respondent withheld their name — shown as role + location only.
 *
 * Order: one short, strong highlight first, then the detailed feedback, then
 * the one-line notes in a scrolling strip.
 */
type Testimonial = {
  rating?: 4 | 5;
  quote: string;
  name?: string;
  role: string;
  org: string;
};

// Highlight — short and strong, shown first in large type.
const highlight: Testimonial = {
  rating: 5,
  quote:
    "I highly recommend Studio Academy to anyone looking to build new experience and skills.",
  name: "Dr. R. Nithya",
  role: "Associate Professor",
  org: "Vivekanandha College of Engineering for Women",
};

// Spotlight — a detailed endorsement from a partner college (Sona College of
// Technology), shown as a wide quote below the cards. No star
// rating was supplied, so none is shown. Personal contact details from the
// original message are intentionally omitted from this public page.
const spotlight: Testimonial = {
  quote: `Our experience with the MMTs "5G set up Lab " has been very positive. With this support we have introduced a new theory course on " Next Generation Communication " and Advanced Communication Lab for 7th semester ECE students. The hands-on laboratory facilities and Studio Academy certification courses have enhanced our students' practical knowledge, technical skills, and industry readiness while providing valuable opportunities for faculty development and research. The team has been supportive and cooperative throughout the setup, implementation, and ongoing technical support, making the overall collaboration smooth and effective. Now we are in the process of Extending the Lab as Centre of Excellence for "Next Generation Communication".`,
  name: "Dr. M. Jamuna Rani",
  role: "Associate Professor, Department of ECE",
  org: "Sona College of Technology-Salem",
};

// Detailed feedback — shown as cards, shorter one first.
const featured: Testimonial[] = [
  {
    rating: 5,
    quote:
      "My experience with Studio Academy has been excellent. It provides an innovative and practical learning environment that encourages students to explore new technologies, develop technical skills and gain industry-relevant knowledge. The hands-on learning approach and continuous support make learning more engaging and meaningful. I truly appreciate Studio Academy's efforts in bridging the gap between academic learning and industry requirements.",
    name: "Gowtham Raj M",
    role: "Assistant Professor",
    org: "K. S. Institute of Technology",
  },
  {
    rating: 5,
    quote:
      "The MMT Studio Academy provides an excellent industry-oriented learning platform with practical exposure to emerging technologies such as 5G, 6G, Artificial Intelligence, IoT and advanced communication systems. The hands-on laboratory sessions and certification opportunities are highly valuable for enhancing technical knowledge and industry readiness. The Campus Connect initiative, particularly the provision of a sponsored Hardware Lab and Centre of Excellence, is an excellent opportunity for institutions to strengthen experiential learning, faculty development and student innovation. I strongly appreciate MakeMyTechnology's initiative and look forward to exploring institutional collaboration with SRM BCET.",
    name: "Dr. K. Vinoth Kumar",
    role: "Professor",
    org: "SRM Bharathidasan College of Engineering and Technology",
  },
];

// One-line notes shown in a slow scrolling strip.
const strip: Testimonial[] = [
  {
    rating: 4,
    quote: "It is very well organised and helps students understand the concepts easily.",
    role: "Assistant Professor",
    org: "Bengaluru",
  },
  {
    rating: 5,
    quote: "Good and doing well for the students.",
    name: "Raja G V",
    role: "Assistant Professor",
    org: "Sri Sairam College of Engineering, Bengaluru",
  },
  {
    rating: 5,
    quote: "The experience of sharing knowledge is good.",
    name: "Dr. Haritha T",
    role: "Head of the Department",
    org: "Vivekanandha College of Engineering for Women",
  },
  {
    rating: 5,
    quote: "Good teaching.",
    name: "Navin Gotur",
    role: "Electronics and Communication Engineering",
    org: "PDA College of Engineering, Kalaburagi",
  },
  {
    rating: 4,
    quote: "It was good. The 5G, 6G and AI OS courses are good.",
    name: "Sanjay Kumar Patnaik",
    role: "Consultant Researcher",
    org: "Cambridge Institute of Technology",
  },
];

function Stars({ rating }: { rating: 4 | 5 }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={16}
          aria-hidden="true"
          className={i < rating ? "text-gold" : "text-line"}
          fill={i < rating ? "currentColor" : "none"}
          strokeWidth={1.75}
        />
      ))}
    </div>
  );
}

function Attribution({ t, align = "start" }: { t: Testimonial; align?: "start" | "left" }) {
  return (
    <div className={align === "start" ? "" : ""}>
      {t.name ? (
        <p className="font-display text-sm font-semibold text-navy leading-tight">{t.name}</p>
      ) : null}
      <p className="text-xs text-muted leading-snug">
        {t.role}, {t.org}
      </p>
    </div>
  );
}

export function FacultyTestimonials() {
  return (
    <section
      className="bg-bgAlt section-y"
      style={{ ["--marquee-bg" as string]: "#F7F9FC" } as React.CSSProperties}
      aria-label="What faculty say"
    >
      <div className="container-x">
        <Reveal>
          <h2 className="display-h2 text-navy max-w-4xl">
            What faculty say about us
          </h2>
          <p className="mt-4 text-base md:text-lg text-ink2 max-w-3xl">
            Feedback from college faculty on our 5G labs and Studio Academy courses.
          </p>
        </Reveal>

        {/* Highlight — the short, strong one first */}
        <Reveal delay={0.06}>
          <figure className="relative mt-10 overflow-hidden rounded-2xl bg-navy p-6 md:p-10 shadow-lg">
            <Quote
              size={72}
              aria-hidden="true"
              className="hidden xl:block absolute right-8 top-8 text-white/10"
              fill="currentColor"
            />
            {highlight.rating ? <Stars rating={highlight.rating} /> : null}
            <blockquote className="relative mt-4 max-w-4xl font-display text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug text-white">
              &ldquo;{highlight.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6">
              <p className="font-display text-base font-semibold text-gold leading-tight">
                {highlight.name}
              </p>
              <p className="mt-1 text-sm text-white/75 leading-snug">
                {highlight.role}, {highlight.org}
              </p>
            </figcaption>
          </figure>
        </Reveal>

        {/* Detailed feedback cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {featured.map((t, i) => (
            <Reveal key={`${t.name ?? t.role}-${i}`} delay={(i % 2) * 0.06}>
              <article className="relative h-full rounded-2xl bg-white ring-1 ring-line p-6 md:p-7 hover:ring-coral/40 hover:shadow-md transition">
                <Quote
                  size={28}
                  aria-hidden="true"
                  className="absolute right-5 top-5 text-coral/15"
                  fill="currentColor"
                />
                {t.rating ? <Stars rating={t.rating} /> : null}
                <blockquote className="mt-3 text-sm md:text-base text-ink2 leading-relaxed">
                  {t.quote}
                </blockquote>
                <div className="mt-4 pt-4 border-t border-line">
                  <Attribution t={t} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Spotlight — detailed partner-college endorsement */}
        <Reveal delay={0.06}>
          <figure className="mt-5 relative overflow-hidden rounded-2xl p-px bg-gradient-to-r from-coral/60 via-gold/40 to-sky/50 shadow-md">
            <div className="relative rounded-[0.95rem] bg-white p-6 md:p-8">
              <Quote
                size={40}
                aria-hidden="true"
                className="absolute right-6 top-6 text-coral/15"
                fill="currentColor"
              />
              <span className="inline-flex items-center rounded-full bg-coral/10 text-coral ring-1 ring-inset ring-coral/30 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em]">
                Partner college · 5G Lab
              </span>
              <blockquote className="mt-4 text-base md:text-lg text-ink2 leading-relaxed max-w-4xl">
                {spotlight.quote}
              </blockquote>
              <figcaption className="mt-5 pt-5 border-t border-line">
                <p className="font-display text-base font-semibold text-navy leading-tight">
                  {spotlight.name}
                </p>
                <p className="mt-0.5 text-sm text-muted leading-snug">
                  {spotlight.role}, {spotlight.org}
                </p>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        {/* One-line notes in a slow scrolling strip */}
        <Reveal delay={0.1}>
          <div className="mt-8">
            <Marquee speed={55}>
              {strip.map((t, i) => (
                <figure
                  key={`${t.name ?? t.role}-${i}`}
                  className="w-[260px] md:w-[320px] shrink-0 rounded-2xl bg-white ring-1 ring-line p-5"
                >
                  {t.rating ? <Stars rating={t.rating} /> : null}
                  <blockquote className="mt-2.5 text-sm text-ink2 leading-relaxed">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-3 pt-3 border-t border-line">
                    <Attribution t={t} />
                  </figcaption>
                </figure>
              ))}
            </Marquee>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
