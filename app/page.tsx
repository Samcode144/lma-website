import Link from "next/link";
import PublicHeader from "@/app/components/public-header";
import PublicFooter from "@/app/components/public-footer";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader />

      {/* Hero section */}
      <section className="relative isolate bg-[#064515] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-32 -top-36 h-[440px] w-[440px] rounded-full border border-white/10" />
          <div className="absolute -right-16 -top-20 h-[310px] w-[310px] rounded-full border border-white/10" />
          <div className="absolute right-10 top-12 h-36 w-36 rounded-full bg-[#F5C328]/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-1 w-2/5 bg-[#F5C328]" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:gap-14 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-32">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 sm:mb-7 sm:gap-3 sm:px-4 sm:py-2">
              <span className="h-2 w-2 rounded-full bg-[#F5C328]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-xs sm:tracking-[0.16em]">
                LMA Project Management Unit
              </span>
            </div>

            <h1 className="max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-7xl">
              Giving a voice to the voiceless.
              <span className="mt-1 block text-[#F5C328] sm:mt-2">
                Building better markets.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/90 sm:mt-7 sm:text-base sm:leading-8 md:text-lg">
              The Liberia Marketing Association Project Management Unit is
              committed to strengthening market development, improving
              sanitation, supporting market communities and advancing
              initiatives that create safer, cleaner and more organized
              markets across Liberia.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#F5C328] px-5 py-3 text-sm font-bold text-[#064515] transition hover:bg-[#F5C328]/90 sm:px-6 sm:py-4"
              >
                Partner With Us
                <ArrowIcon />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-6 sm:py-4"
              >
                Explore Our Projects
              </Link>
            </div>

            <p className="mt-5 text-xs leading-6 text-white/80 sm:mt-8">
              Official website of the Liberia Marketing Association — Project Management Unit
            </p>
          </div>

          {/* Hero information panel */}
          <div className="relative">
            <div className="absolute -inset-2 rounded-3xl border border-[#F5C328]/20 sm:-inset-3" />
            <div className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:p-7 lg:p-9">
              <div className="flex items-start justify-between gap-3 sm:gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5C328] sm:text-xs sm:tracking-[0.2em]">
                    Our Mission
                  </p>
                  <h2 className="mt-2 text-xl font-bold sm:mt-3 sm:text-2xl lg:text-3xl">
                    Transforming markets. Empowering communities.
                  </h2>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5C328]/10 text-[#F5C328] sm:h-12 sm:w-12">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-6 w-6 sm:h-7 sm:w-7"
                  >
                    <path
                      d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-white/90 sm:mt-5 sm:leading-7">
                Working with market communities, development partners and
                government institutions to create lasting change.
              </p>

              <div className="mt-6 space-y-0 sm:mt-8">
                {[
                  ["01", "Market development & modernization"],
                  ["02", "Sanitation & security improvements"],
                  ["03", "Community engagement & leadership"],
                  ["04", "Partnership & institutional support"],
                ].map(([number, label]) => (
                  <div
                    key={number}
                    className="flex items-center gap-3 border-t border-white/10 py-3 sm:gap-4 sm:py-4"
                  >
                    <span className="text-xs font-bold text-[#F5C328] sm:text-sm">
                      {number}
                    </span>
                    <span className="text-xs font-medium text-white sm:text-sm">
                      {label}
                    </span>
                    <span className="ml-auto text-white/70">
                      <ArrowIcon />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voice of the Voiceless Documentary */}
      <section className="bg-gradient-to-b from-slate-50 to-white px-5 py-12 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5C328]">
              Featured Documentary
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#064515] sm:text-4xl md:text-5xl">
              The Voice of the Voiceless
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              A documentary showcasing the challenges and aspirations of
              Liberia&apos;s market communities, and the work of the LMA-PMU in
              giving voice to those often unheard in development conversations.
            </p>
          </div>

          {/* Video Player Placeholder */}
          <div className="mx-auto mt-10 max-w-5xl">
            <div className="relative aspect-video overflow-hidden rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-[#064515] to-[#064515]/80 shadow-2xl">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition hover:bg-white/20 sm:h-24 sm:w-24">
                  <PlayIcon />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white sm:text-2xl">
                  Documentary Coming Soon
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/90 sm:text-base">
                  The official "Voice of the Voiceless" documentary will be
                  published here once production is complete.
                </p>
                <p className="mt-4 rounded-full bg-[#F5C328]/20 px-4 py-2 text-xs font-semibold text-[#F5C328]">
                  Official release date to be announced
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About LMA-PMU */}
      <section className="border-y border-slate-200 bg-white px-5 py-12 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5C328]">
              About LMA-PMU
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#064515] sm:text-4xl md:text-5xl">
              Driving change. Transforming markets.
            </h2>
            <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              The Liberia Marketing Association Project Management Unit works
              at the intersection of market development, community
              empowerment, and institutional capacity building.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Through strategic partnerships, targeted interventions, and
              community-led initiatives, we support market modernization,
              improve sanitation standards, enhance security, and strengthen
              the voices of market communities across Liberia.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-[#064515] hover:text-[#F5C328]"
            >
              Learn more about LMA-PMU
              <ArrowIcon />
            </Link>
          </div>

          <div className="grid gap-4 sm:gap-6">
            {[
              {
                title: "Leadership",
                description:
                  "Strong institutional leadership guiding market development strategy and community engagement.",
              },
              {
                title: "Market Development",
                description:
                  "Modernizing market infrastructure, operations, and governance for sustainable growth.",
              },
              {
                title: "Sanitation & Security",
                description:
                  "Improving market environments through targeted sanitation and security initiatives.",
              },
              {
                title: "Community Engagement",
                description:
                  "Working directly with market women and communities to identify needs and co-create solutions.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
              >
                <h3 className="font-bold text-[#064515]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project: Operation Keep It Clean */}
      <section className="bg-slate-50 px-5 py-12 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5C328]">
              Featured Initiative
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#064515] sm:text-4xl md:text-5xl">
              Operation Keep It Clean
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              A pilot sanitation and security initiative at Rally Time Market,
              demonstrating the impact of targeted market improvements.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
            <div className="grid lg:grid-cols-[1fr_1.2fr]">
              {/* Project Image Placeholder */}
              <div className="relative aspect-[4/3] bg-gradient-to-br from-[#064515] to-[#064515]/80 lg:aspect-auto">
                <div className="flex h-full items-center justify-center p-8 text-center">
                  <div>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm sm:h-20 sm:w-20">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-8 w-8 text-white sm:h-10 sm:w-10"
                        strokeWidth="1.5"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                        />
                      </svg>
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white">
                      Project documentation in progress
                    </p>
                    <p className="mt-2 text-xs text-white/90">
                      Official project photography to be added
                    </p>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#064515]/10 px-3 py-1.5 text-xs font-semibold text-[#064515]">
                  <span className="h-2 w-2 rounded-full bg-[#064515]"></span>
                  Pilot Project — Rally Time Market
                </div>

                <h3 className="text-2xl font-bold text-[#064515] sm:text-3xl">
                  Rally Time Market Pilot
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                  Operation Keep It Clean represents a comprehensive approach
                  to market improvement, addressing sanitation, security, and
                  community engagement at Rally Time Market.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#064515]/10 text-[#064515]">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Security Improvements
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Enhanced security measures and community safety
                        protocols.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#064515]/10 text-[#064515]">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Sanitation Standards
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Implementation of improved sanitation infrastructure
                        and practices.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#064515]/10 text-[#064515]">
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Community Participation
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Active engagement with market communities in project
                        planning and implementation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#064515] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#064515]/90"
                  >
                    View All Projects
                    <ArrowIcon />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners & Sponsors */}
      <section className="border-y border-slate-200 bg-white px-5 py-12 sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5C328]">
              Partners & Sponsors
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#064515] sm:text-4xl md:text-5xl">
              Working together for impact
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              LMA-PMU collaborates with development partners, corporate
              sponsors, and community organizations to advance market
              development initiatives across Liberia.
            </p>
          </div>

          {/* Current Partners */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16">
            {/* Libango */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center transition hover:shadow-lg sm:p-10">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#064515] bg-white sm:h-32 sm:w-32">
                <div className="text-center">
                  <p className="text-2xl font-black text-[#064515] sm:text-3xl">
                    LIBANGO
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                    Partner
                  </p>
                </div>
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#064515]">
                Libango
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Supporting LMA-PMU initiatives and market development programs.
              </p>
            </div>

            {/* eWallie */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center transition hover:shadow-lg sm:p-10">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[#064515] bg-white sm:h-32 sm:w-32">
                <div className="text-center">
                  <p className="text-2xl font-black text-[#064515] sm:text-3xl">
                    eWALLIE
                  </p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                    Partner
                  </p>
                </div>
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#064515]">
                eWallie
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Supporting LMA-PMU initiatives and market development programs.
              </p>
            </div>
          </div>

          {/* Become a Partner CTA */}
          <div className="mt-12 text-center">
            <p className="text-sm font-medium text-slate-600">
              Interested in supporting LMA-PMU&apos;s work?
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#F5C328] px-6 py-3 font-semibold text-[#064515] transition hover:bg-[#F5C328]/90"
            >
              Become a Partner
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Story */}
      <section className="bg-gradient-to-br from-[#064515] to-[#064515]/90 px-5 py-12 text-white sm:px-8 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5C328]">
                Partnership Impact
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Real support. Real impact.
              </h2>
              <p className="mt-6 text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
                Every contribution to LMA-PMU&apos;s work creates tangible
                change in market communities across Liberia.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F5C328]/20 px-3 py-1.5 text-xs font-semibold text-[#F5C328]">
                Partnership Contribution
              </div>

              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                US$2,000 Contribution
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
                A significant partnership contribution of US$2,000 has been
                secured to support LMA-PMU&apos;s ongoing market development
                initiatives and community programs.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Market Infrastructure",
                  "Community Programs",
                  "Capacity Building",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-sm text-white/80">
                  Funds allocated to support targeted market improvements and
                  institutional capacity development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-slate-50 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#064515] to-[#064515]/90 shadow-2xl">
            <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12">
              <div>
                <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                  Partner with LMA-PMU
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/90 sm:text-base sm:leading-8">
                  Join us in transforming markets, empowering communities, and
                  building sustainable development across Liberia. We welcome
                  corporate partnerships, development partnerships, financial
                  sponsorship, in-kind contributions, and community support.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5C328] px-6 py-4 font-bold text-[#064515] transition hover:bg-[#F5C328]/90"
                >
                  Get in Touch
                  <ArrowIcon />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Learn More
                  <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-[#064515] px-5 py-12 text-white sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-12 md:grid-cols-3">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C328]/10 text-[#F5C328]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7"
              >
                <path
                  d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-7.87a4 4 0 0 1 0 7.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-bold sm:text-2xl">Leadership</h3>
            <p className="mt-3 text-sm leading-6 text-white/90 sm:leading-7">
              Meet the people guiding LMA-PMU&apos;s mission and coordinating
              organizational priorities.
            </p>
            <Link
              href="/leadership"
              className="mt-5 inline-flex items-center gap-3 font-semibold text-[#F5C328] hover:text-[#F5C328]/80"
            >
              View leadership team
              <ArrowIcon />
            </Link>
          </div>

          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C328]/10 text-[#F5C328]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7"
              >
                <path
                  d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 21v-4h4v4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-bold sm:text-2xl">Projects</h3>
            <p className="mt-3 text-sm leading-6 text-white/90 sm:leading-7">
              Explore LMA-PMU&apos;s project portfolio and market development
              initiatives.
            </p>
            <Link
              href="/projects"
              className="mt-5 inline-flex items-center gap-3 font-semibold text-[#F5C328] hover:text-[#F5C328]/80"
            >
              View all projects
              <ArrowIcon />
            </Link>
          </div>

          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C328]/10 text-[#F5C328]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-7 w-7"
              >
                <path
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-bold sm:text-2xl">
              Staff Verification
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/90 sm:leading-7">
              Verify official LMA staff credentials using QR code scanning.
            </p>
            <Link
              href="/verification"
              className="mt-5 inline-flex items-center gap-3 font-semibold text-[#F5C328] hover:text-[#F5C328]/80"
            >
              Learn about verification
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
