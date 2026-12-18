import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  Stethoscope,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import CountUp from "@/components/CountUp";
import { milestones, services } from "@/data/content";
import { doctor, site, whatsappLink } from "@/data/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in Latur`,
    description: `${service.short} ${service.title} at ${site.name}, Latur, by ${doctor.name}.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} – ${site.name}, Latur`,
      url: `/services/${service.slug}`,
    },
  };
}

const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-brand-red";
const h2 = "mt-3 text-3xl font-extrabold leading-tight text-plum-900 md:text-4xl";
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition duration-200 hover:-translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  const service = services[index];
  const Icon = service.icon;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: `${service.title} – ${site.name}`,
          about: { "@type": "MedicalSpecialty", name: "Urology" },
          mainEntity: {
            "@type": "FAQPage",
            mainEntity: service.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        }}
      />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-plum-900 via-plum-800 to-plum-700 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-plum-500/40 blur-3xl"
        />
        <div className="container-x relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.3fr_0.7fr] lg:py-24">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-plum-100">
              <Link href="/" className="hover:text-white">Home</Link>{" "}
              <span aria-hidden>/</span>{" "}
              <Link href="/services" className="hover:text-white">Services</Link>{" "}
              <span aria-hidden>/</span>{" "}
              <span className="text-accent">{service.title}</span>
            </nav>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {service.group}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] md:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-plum-100">
              {service.short}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact#appointment"
                className={`${btnBase} bg-accent text-plum-900 shadow-lg hover:shadow-xl`}
              >
                <CalendarCheck size={18} aria-hidden /> Book Appointment
              </Link>
              <a
                href={whatsappLink(`Hello, I would like to know more about ${service.title} at ${site.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnBase} border border-white/40 text-white hover:bg-white/10`}
              >
                <MessageCircle size={18} aria-hidden /> Ask on WhatsApp
              </a>
            </div>
          </div>

          <Reveal delay={100}>
            <div className="relative mx-auto grid aspect-square w-full max-w-xs place-items-center rounded-[2.5rem] border border-white/15 bg-white/5 backdrop-blur-sm">
              <span className="grid h-32 w-32 place-items-center rounded-3xl bg-accent text-plum-900 shadow-2xl shadow-accent/30">
                <Icon size={64} aria-hidden />
              </span>
              <div className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-center shadow-xl">
                <p className="text-xl font-extrabold leading-none text-plum-800">
                  <CountUp end={milestones.surgeries} suffix="+" />
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Surgeries since {milestones.since}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ OVERVIEW + TREATMENTS ============ */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <p className={eyebrow}>Overview</p>
            <h2 className={h2}>Understanding {service.title.toLowerCase()}</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 md:text-lg">
              {service.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <aside className="rounded-3xl border border-plum-100 bg-cream p-8 shadow-sm">
              <p className={eyebrow}>Treatments We Offer</p>
              <ul className="mt-5 space-y-4">
                {service.points.map((p) => (
                  <li key={p} className="flex gap-3 text-slate-700">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent-600" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* ============ SYMPTOMS ============ */}
      <section className="bg-plum-50 py-20 md:py-24">
        <div className="container-x">
          <Reveal>
            <p className={eyebrow}>When To See A Urologist</p>
            <h2 className={`${h2} max-w-2xl`}>Signs you should not ignore</h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.symptoms.map((s, i) => (
              <Reveal key={s} delay={(i % 3) * 80}>
                <li className="flex h-full items-start gap-4 rounded-2xl border border-plum-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="text-2xl font-extrabold leading-none text-plum-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold text-plum-900">{s}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ BENEFITS ============ */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="group relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/Doctor.avif"
                alt={`${doctor.name}, ${doctor.title}`}
                fill
                sizes="(min-width:1024px) 35vw, 90vw"
                className="object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 backdrop-blur">
                <p className="font-bold text-plum-900">{doctor.name}</p>
                <p className="text-sm text-plum-600">{doctor.title}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className={eyebrow}>Why Choose Us</p>
            <h2 className={h2}>Why patients trust us for {service.title.toLowerCase()}</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-3 rounded-2xl bg-cream p-4 text-slate-700">
                  <Stethoscope size={20} className="mt-0.5 shrink-0 text-plum-700" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-2xl border-l-4 border-accent bg-plum-50 p-5 text-plum-900">
              Since <strong>{milestones.since}</strong>, more than{" "}
              <strong>{milestones.surgeries.toLocaleString("en-IN")} surgeries</strong> have
              been performed at {site.name} for patients from{" "}
              {milestones.districts.slice(0, -1).join(", ")} and{" "}
              {milestones.districts[milestones.districts.length - 1]}.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-x max-w-4xl">
          <Reveal>
            <p className={`${eyebrow} text-center`}>FAQs</p>
            <h2 className={`${h2} text-center`}>Common questions</h2>
          </Reveal>
          <div className="mt-10 space-y-4">
            {service.faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-plum-100 bg-white p-6 shadow-sm open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-plum-900">
                  {f.q}
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-plum-500 transition group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="mt-4 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            This information is general. Treatment decisions are always made after
            proper consultation and examination.
          </p>
        </div>
      </section>

      {/* ============ RELATED ============ */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-x">
          <Reveal>
            <p className={eyebrow}>Explore More</p>
            <h2 className={h2}>Other services</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((r, i) => {
              const RIcon = r.icon;
              return (
                <Reveal key={r.slug} delay={i * 80}>
                  <Link
                    href={`/services/${r.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-plum-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-plum-700 text-white">
                      <RIcon size={26} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-xl font-bold text-plum-900">{r.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.short}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-plum-700 transition-all group-hover:gap-3">
                      Learn More <ArrowRight size={16} aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-plum-100 pt-8 sm:flex-row">
            <Link href={`/services/${prev.slug}`} className="inline-flex items-center gap-2 font-semibold text-plum-700 hover:text-brand-red">
              <ArrowLeft size={16} aria-hidden /> {prev.title}
            </Link>
            <Link href="/services" className="font-semibold text-slate-500 hover:text-plum-700">
              All Services
            </Link>
            <Link href={`/services/${next.slug}`} className="inline-flex items-center gap-2 font-semibold text-plum-700 hover:text-brand-red">
              {next.title} <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="px-4 pb-16 md:pb-24">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-3xl bg-gradient-to-br from-plum-900 via-plum-800 to-plum-700 px-6 py-12 shadow-2xl md:px-14 md:py-16">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight text-white md:text-4xl">
                Need help with {service.title.toLowerCase()}?
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-plum-100">
                Book a consultation with {doctor.name} at {site.name}, Latur.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/contact#appointment"
                className={`${btnBase} bg-accent py-4 text-base text-plum-900 shadow-lg hover:shadow-xl`}
              >
                <CalendarCheck size={18} aria-hidden /> Book Appointment
              </Link>
              <a
                href={site.phoneHref}
                className={`${btnBase} border border-white/40 text-white hover:bg-white/10`}
              >
                <Phone size={18} aria-hidden /> Call Hospital · {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
