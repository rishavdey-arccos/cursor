import Image from "next/image";
import Link from "next/link";
import {
  addOnBundle,
  comparisonMatrix,
  faqs,
  featureStories,
  footerColumns,
  heroContent,
  legalLinks,
  navLinks,
  planOptions,
  statHighlights,
  testimonials,
} from "@/data/content";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CTAButtonProps = {
  href: string;
  label: string;
  variant?: ButtonVariant;
};

const isExternal = (href: string) => href.startsWith("http");

const CTAButton = ({ href, label, variant = "primary" }: CTAButtonProps) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const styles: Record<ButtonVariant, string> = {
    primary:
      "bg-[#56c271] text-[#031b0d] hover:bg-[#63d981] focus-visible:outline-[#63d981]",
    secondary:
      "border border-white/30 text-white hover:border-white focus-visible:outline-white",
    ghost:
      "text-white/70 hover:text-white focus-visible:outline-white underline decoration-white/30",
  };

  const external = isExternal(href);

  return (
    <Link
      href={href}
      className={`${base} ${styles[variant]}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      prefetch={!external}
    >
      {label}
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
      >
        <path d="M6 18 18 6" />
        <path d="M9 6h9v9" />
      </svg>
    </Link>
  );
};

const AnnouncementBar = () => (
  <div className="bg-gradient-to-r from-[#11311f] via-[#1c442b] to-[#11311f] text-sm text-white">
    <div className="section-shell flex flex-wrap items-center justify-center gap-3 py-3">
      <span className="rounded-full border border-white/30 px-3 py-1 text-xs uppercase tracking-wide text-white/80">
        30-day trial
      </span>
      <p className="text-center text-white/90">
        Try Arccos Membership free for 30 days when you activate today.
      </p>
      <CTAButton
        href="https://activate.arccosgolf.com"
        label="Get started"
        variant="secondary"
      />
    </div>
  </div>
);

const SiteHeader = () => (
  <header className="sticky top-0 z-40 border-b border-white/5 bg-[#030a06]/80 backdrop-blur">
    <div className="section-shell flex items-center justify-between gap-4 py-4">
      <Link href="/" className="flex items-center gap-2" prefetch={false}>
        <Image
          src="/arccos-logo.svg"
          alt="Arccos logo"
          width={130}
          height={40}
          priority
        />
      </Link>
      <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="transition hover:text-white"
            prefetch={false}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <CTAButton
          href="https://dashboard.arccosgolf.com"
          label="Log in"
          variant="ghost"
        />
        <CTAButton
          href="https://activate.arccosgolf.com"
          label="Get Arccos"
        />
      </div>
    </div>
  </header>
);

const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) => (
  <div
    className={`mb-10 flex flex-col gap-3 ${
      align === "center" ? "text-center items-center" : ""
    }`}
  >
    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#7fe099]">
      {eyebrow}
    </span>
    <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
      {title}
    </h2>
    {description && (
      <p className="max-w-2xl text-base text-white/70">{description}</p>
    )}
  </div>
);

const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#56c271]/20 blur-3xl" />
    <div className="section-shell relative z-10 grid gap-12 py-16 md:grid-cols-[1.05fr,0.95fr] md:py-24">
      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#7fe099]">
          {heroContent.eyebrow}
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
          {heroContent.title}
        </h1>
        <p className="mt-6 text-lg text-white/80">{heroContent.description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <CTAButton
            href={heroContent.primaryCta.href}
            label={heroContent.primaryCta.label}
          />
          <CTAButton
            href={heroContent.secondaryCta.href}
            label={heroContent.secondaryCta.label}
            variant="secondary"
          />
        </div>
        <div className="mt-8 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          {heroContent.highlights.map((highlight) => (
            <div
              key={highlight}
              className="flex items-center gap-3 text-sm text-white/80"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#56c271]/20 text-[#56c271]">
                ✓
              </span>
              {highlight}
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-[#1a3826] to-[#07140d] opacity-60 blur-3xl" />
        <div className="relative rounded-[32px] border border-white/5 bg-gradient-to-br from-[#12261a] via-[#050c08] to-[#07140d] p-3 shadow-2xl">
          <div className="overflow-hidden rounded-[28px] border border-white/5">
            <Image
              src="/hero.jpg"
              alt="Arccos experience hero"
              width={900}
              height={900}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 backdrop-blur">
            <div className="flex items-center justify-between">
              <span>Round in progress</span>
              <span className="text-[#7fe099]">+2.3 SG total</span>
            </div>
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/60">
              <span>Drives</span>
              <span>Approach</span>
              <span>Short game</span>
              <span>Putting</span>
            </div>
            <div className="flex gap-3">
              <div className="h-2 flex-1 rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-[#56c271]" />
              </div>
              <div className="h-2 flex-1 rounded-full bg-white/10">
                <div className="h-full w-1/2 rounded-full bg-[#56c271]" />
              </div>
              <div className="h-2 flex-1 rounded-full bg-white/10">
                <div className="h-full w-5/6 rounded-full bg-[#56c271]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const StatsRow = () => (
  <section className="section-shell" aria-label="Arccos stats">
    <div className="glass-panel rounded-3xl px-6 py-8">
      <div className="grid gap-6 text-center md:grid-cols-3">
        {statHighlights.map((stat) => (
          <div key={stat.label}>
            <p className="text-3xl font-semibold text-gradient">{stat.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/60">
              {stat.label}
            </p>
            <p className="mt-2 text-sm text-white/70">{stat.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PlansSection = () => (
  <section id="plans" className="section-shell py-16">
    <SectionHeader
      eyebrow="Plans & Pricing"
      title="Choose the membership that fits your game"
      description="Get the full Strava-inspired experience with Arccos-specific data, pricing, and CTA flows."
    />
    <div className="grid gap-8 lg:grid-cols-3">
      {planOptions.map((plan) => (
        <div
          key={plan.id}
          className="relative flex flex-col rounded-3xl border border-white/10 bg-[#07140d] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
        >
          {plan.badge && (
            <span className="absolute -top-3 right-6 rounded-full bg-[#1f3a28] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#7fe099]">
              {plan.badge}
            </span>
          )}
          <h3 className="text-2xl font-semibold">{plan.title}</h3>
          <p className="mt-3 text-4xl font-semibold">{plan.price}</p>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">
            {plan.cadence}
          </p>
          <p className="mt-4 text-sm text-white/70">{plan.description}</p>
          <div className="mt-6 space-y-3 text-sm text-white/80">
            {plan.perks.map((perk) => (
              <div key={perk} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#56c271]/20 text-[#56c271]">
                  <CheckIcon />
                </span>
                <span>{perk}</span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <CTAButton href={plan.ctaHref} label={plan.ctaLabel} />
            {plan.footnote && (
              <p className="mt-3 text-xs text-white/60">{plan.footnote}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const CheckIcon = () => (
  <svg
    viewBox="0 0 16 16"
    className="h-3.5 w-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 8.5 6.5 12 13 4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FeatureStories = () => (
  <section id="features" className="section-shell space-y-16 py-12">
    {featureStories.map((feature, index) => {
      const reverse = index % 2 === 1;
      return (
        <div
          key={feature.id}
          className={`grid items-center gap-10 rounded-[32px] border border-white/5 bg-[#040b07] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.45)] md:p-10 ${
            reverse ? "md:grid-cols-[0.9fr,1.1fr]" : "md:grid-cols-[1.1fr,0.9fr]"
          }`}
        >
          <div className={`${reverse ? "md:order-2" : ""}`}>
            <SectionHeader
              eyebrow={feature.eyebrow}
              title={feature.title}
              description={feature.copy}
            />
            <div className="space-y-3 text-sm text-white/80">
              {feature.highlights.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#7fe099]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <CTAButton href={feature.href} label="Learn more" variant="ghost" />
            </div>
          </div>
          <div className="relative">
            <div className="gradient-ring" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/5">
              <Image
                src={feature.image}
                alt={feature.title}
                width={900}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );
    })}
  </section>
);

const ComparisonSection = () => (
  <section className="section-shell py-16">
    <SectionHeader
      eyebrow="Compare"
      title="Everything from Strava’s subscribe flow, tailored to golf"
      description="See how the free Arccos app compares with a full membership inspired by Strava’s premium tiers."
    />
    <div className="overflow-hidden rounded-3xl border border-white/10">
      <table className="w-full border-collapse text-left text-sm text-white/80">
        <thead className="bg-white/5 text-xs uppercase tracking-[0.3em] text-white/60">
          <tr>
            <th className="px-6 py-4 font-medium">Feature</th>
            <th className="px-6 py-4 font-medium">App (Free)</th>
            <th className="px-6 py-4 font-medium text-[#7fe099]">
              Membership
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisonMatrix.map((row, idx) => (
            <tr
              key={row.label}
              className={idx % 2 === 0 ? "bg-white/[0.03]" : "bg-transparent"}
            >
              <td className="px-6 py-5 font-medium text-white">{row.label}</td>
              <td className="px-6 py-5">{row.free}</td>
              <td className="px-6 py-5 text-white">{row.premium}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const AddOnSection = () => (
  <section
    id="add-on"
    className="section-shell py-16"
    aria-label="Hardware add-ons"
  >
    <div className="grid gap-10 rounded-[32px] border border-white/10 bg-gradient-to-br from-[#142d1f] via-[#061008] to-[#030a06] p-10 md:grid-cols-2">
      <div>
        <SectionHeader
          eyebrow={addOnBundle.eyebrow}
          title={addOnBundle.title}
          description={addOnBundle.copy}
        />
        <ul className="space-y-3 text-sm text-white/80">
          {addOnBundle.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-[#7fe099]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <CTAButton
            href={addOnBundle.ctaHref}
            label={addOnBundle.ctaLabel}
          />
        </div>
      </div>
      <div className="relative">
        <div className="gradient-ring" />
        <div className="relative overflow-hidden rounded-[28px] border border-white/5">
          <Image
            src={addOnBundle.image}
            alt="Arccos hardware bundle"
            width={900}
            height={700}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section id="testimonials" className="section-shell py-16">
    <SectionHeader
      eyebrow="Stories"
      title="What golfers see after switching to Arccos"
      description="Structure inspired by Strava’s testimonial grid, with Arccos voices and metrics."
    />
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((testimonial) => (
        <div
          key={testimonial.author}
          className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#050d08] p-6"
        >
          <p className="text-lg text-white/90">&ldquo;{testimonial.quote}&rdquo;</p>
          <div className="mt-6 text-sm text-white/70">
            <p className="font-semibold text-white">{testimonial.author}</p>
            <p>{testimonial.role}</p>
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[#7fe099]">
            {testimonial.result}
          </p>
        </div>
      ))}
    </div>
  </section>
);

const FAQSection = () => (
  <section id="faq" className="section-shell py-16">
    <SectionHeader
      eyebrow="Support"
      title="Popular membership questions"
      description="Modeled after Strava’s accordion but tailored to Arccos membership specifics."
    />
    <div className="space-y-4">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-2xl border border-white/10 bg-[#050d08] p-6"
        >
          <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-white">
            {faq.question}
            <span className="text-[#7fe099] transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 text-sm text-white/75">{faq.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="section-shell pb-20 pt-10">
    <div className="rounded-[32px] border border-white/10 bg-gradient-to-r from-[#0f2217] via-[#1f3a28] to-[#0f2217] p-10 text-center">
      <p className="text-xs uppercase tracking-[0.4em] text-[#b4f5cc]">
        Ready to activate
      </p>
      <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
        Rebuilt like Strava. Powered by Arccos data.
      </h3>
      <p className="mt-4 text-white/80">
        Activate now to unlock the full Arccos platform with a 30-day free trial
        and access to Smart Sensors, Link Pro, and more.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <CTAButton
          href="https://activate.arccosgolf.com"
          label="Activate membership"
        />
        <CTAButton href="#plans" label="See all plans" variant="secondary" />
      </div>
    </div>
  </section>
);

const FooterSection = () => (
  <footer className="border-t border-white/10 bg-[#020603] py-12">
    <div className="section-shell grid gap-10 md:grid-cols-[1.2fr,2fr]">
      <div>
        <Image
          src="/arccos-logo.svg"
          alt="Arccos"
          width={150}
          height={50}
          className="mb-4"
        />
        <p className="text-sm text-white/70">
          A Strava-inspired experience rebuilt for Arccos Golf. Compare plans,
          add hardware, and access the Official Game Tracker of the PGA TOUR.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {footerColumns.map((column) => (
          <div key={column.title}>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              {column.title}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                    target={isExternal(link.href) ? "_blank" : undefined}
                    rel={isExternal(link.href) ? "noreferrer" : undefined}
                    prefetch={!isExternal(link.href)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
    <div className="section-shell mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-white/60">
      <span>© {new Date().getFullYear()} Arccos Golf</span>
      <div className="flex gap-4">
        {legalLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            prefetch={false}
            className="transition hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030a06] text-white">
      <AnnouncementBar />
      <SiteHeader />
      <main className="space-y-16 pb-10">
        <HeroSection />
        <StatsRow />
        <PlansSection />
        <FeatureStories />
        <ComparisonSection />
        <AddOnSection />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <FooterSection />
    </div>
  );
}
