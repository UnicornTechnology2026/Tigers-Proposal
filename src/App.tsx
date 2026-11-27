import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { CLIENT_NAME, COMPANY, PROPOSAL, SERVICES } from "./data";
import logoText from "../public/logo text.png";
import {
  CalendarIcon,
  CheckIcon,
  ImageIcon,
  ReelIcon,
  ReportIcon,
  ServiceGlyph,
  StoryIcon,
  VisitIcon,
} from "./components/Icons";

const NAV = [
  ["Services", "services"],
  ["Scope", "scope"],
  ["Monthly", "monthly"],
  ["Setup", "setup"],
  ["Duration", "duration"],
];

/** stagger delay helper: style={d(i)} */
const d = (i: number, step = 90): CSSProperties =>
  ({ "--d": `${i * step}ms` }) as CSSProperties;

/** Counts up from 0 when scrolled into view. */
function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t: number) => {
          const p = Math.min((t - t0) / dur, 1);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {n}
    </span>
  );
}

function Section({
  id,
  no,
  title,
  sub,
  tone = "white",
  children,
}: {
  id: string;
  no: string;
  title: string;
  sub?: string;
  tone?: "white" | "soft" | "brand";
  children: ReactNode;
}) {
  const bg =
    tone === "brand"
      ? "bg-brand text-white"
      : tone === "soft"
        ? "bg-iris-50 text-navy-900"
        : "bg-white text-navy-900";
  return (
    <section id={id} className={`${bg} px-6 py-20 md:py-28`}>
      <div className="mx-auto max-w-6xl">
        <div data-reveal className="mb-12 flex items-center gap-5">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold ${
              tone === "brand"
                ? "bg-white text-iris-600"
                : "bg-linear-to-br from-iris-500 to-azure-500 text-white"
            }`}
          >
            {no}
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">
              {title}
            </h2>
            {sub && (
              <p
                className={`mt-1 text-base ${tone === "brand" ? "text-navy-300" : "text-navy-500"}`}
              >
                {sub}
              </p>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const progressRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-on");

    // scroll reveal
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    // scrollspy
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((el) => spy.observe(el));

    // progress bar + nav state
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      spy.disconnect();
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("reveal-on");
    };
  }, []);

  const chips = [
    { label: "Reels", Icon: ReelIcon },
    { label: "Stories", Icon: StoryIcon },
    { label: "Reporting", Icon: ReportIcon },
  ];
  const monthly: {
    value: number | string;
    label: string;
    sub: string;
    Icon: typeof ReelIcon;
  }[] = [
    { value: 2, label: "Reels per month", sub: "Shoot + edit", Icon: ReelIcon },
    {
      value: 15,
      label: "Stories per month",
      sub: "Audience engagement",
      Icon: StoryIcon,
    },
    {
      value: 10,
      label: "Posts per month",
      sub: "Creative post design",
      Icon: ImageIcon,
    },
    {
      value: "Monthly",
      label: "Performance reporting",
      sub: "Analysis and reporting",
      Icon: ReportIcon,
    },
  ];
  const stages = ["Content Planning", "Execution", "Performance Monitoring"];

  return (
    <div className="min-h-screen font-sans">
      {/* scroll progress */}
      <div
        ref={progressRef}
        className="fixed left-0 top-0 z-60 h-0.75 w-full origin-left scale-x-0 bg-linear-to-r from-white to-iris-400"
      />

      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 text-white backdrop-blur transition-all duration-300 ${
          scrolled
            ? "bg-navy-950/95 shadow-xl shadow-black/30"
            : "bg-navy-950/70"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="group flex items-center gap-3">
            <img
              src="/tigers-barrel-logo.png"
              alt={`${CLIENT_NAME} logo`}
              className="h-11 w-auto transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            />
            <span className="font-display text-lg font-extrabold tracking-wide">
              {CLIENT_NAME.toUpperCase()}
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            {NAV.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`relative py-1 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-white after:transition-all after:duration-300 hover:text-white hover:after:w-full ${
                  active === id
                    ? "text-white after:w-full"
                    : "text-navy-300 after:w-0"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      {/* HERO */}
      <section
        id="top"
        className="bg-brand hero-pan relative flex min-h-screen items-center overflow-hidden px-6 pt-18 text-white"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 py-14 md:grid-cols-2">
          {/* LEFT: text column */}
          <div className="flex flex-col items-start">
            {/* brand wordmark */}
            <img
              src={logoText}
              alt={CLIENT_NAME}
              style={d(2, 120)}
              className="anim-up h-auto w-60 max-w-full object-contain object-left sm:w-75 md:w-85"
            />

            {/* heading */}
            <h1 className="font-display text-4xl mt-5 font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
              {["SOCIAL MEDIA", "MARKETING", "PROPOSAL"].map((line, i) => (
                <span
                  key={line}
                  style={d(4 + i, 130)}
                  className="anim-up block"
                >
                  {line}
                </span>
              ))}
            </h1>

            {/* description */}
            <p
              style={d(8, 120)}
              className="anim-up mt-6 max-w-md text-base leading-relaxed text-white/80 md:text-lg"
            >
              Creative content, consistent engagement and strategic social media
              marketing.
            </p>

            {/* CTA */}
            <div style={d(13, 110)} className="anim-up mt-10">
              <a
                href="#services"
                className="btn-pulse inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-iris-600 shadow-lg transition hover:scale-105 hover:bg-iris-100"
              >
                View proposal
                <span className="nudge">↓</span>
              </a>
            </div>
          </div>

          {/* RIGHT: tiger logo */}
          <div className="relative flex justify-center md:justify-end">
            <div className="logo-glow pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl md:left-[58%]" />
            <div className="anim-logo relative">
              <img
                src="/tigers-barrel-logo.png"
                alt={`${CLIENT_NAME} logo`}
                className="logo-float max-h-[60vh] w-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)] md:max-h-[68vh]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <Section
        id="services"
        no="01"
        title="Services Overview"
        sub="The services included in this engagement."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.name}
              data-reveal
              style={d(i)}
              className="group rounded-2xl border border-iris-100 bg-white p-8 shadow-sm hover:-translate-y-1.5 hover:shadow-xl"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-iris-500 to-azure-500 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <ServiceGlyph name={s.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold">{s.name}</h3>
              <p className="mt-2 leading-relaxed text-navy-500">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* SCOPE */}
      <Section
        id="scope"
        no="02"
        title="Scope of Services"
        sub="Services, descriptions and monthly quantities included in this engagement."
        tone="soft"
      >
        <div
          data-reveal
          className="overflow-x-auto rounded-2xl border border-iris-100 bg-white shadow-sm"
        >
          <table className="w-full min-w-180 border-collapse text-left">
            <thead>
              <tr className="bg-linear-to-r from-navy-900 to-navy-700 text-xs uppercase tracking-wider text-white">
                <th className="w-[32%] px-6 py-5 font-semibold">Service</th>
                <th className="px-6 py-5 font-semibold">Service Description</th>
                <th className="w-[22%] px-6 py-5 font-semibold">
                  Quantity / Frequency
                </th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((s, i) => (
                <tr
                  key={s.name}
                  data-reveal="fade"
                  style={d(i + 2, 110)}
                  className={`transition-colors hover:bg-iris-100/60 ${i % 2 ? "bg-iris-50" : "bg-white"}`}
                >
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-iris-500 to-azure-500 text-white">
                        <ServiceGlyph name={s.icon} className="h-6 w-6" />
                      </span>
                      <span className="font-bold">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-navy-500">{s.description}</td>
                  <td className="px-6 py-6">
                    <span className="inline-block whitespace-nowrap rounded-full bg-iris-100 px-4 py-1.5 text-sm font-bold text-iris-600">
                      {s.quantity}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* MONTHLY */}
      <Section
        id="monthly"
        no="03"
        title="Monthly Deliverables"
        sub="What is delivered each month of the engagement."
        tone="brand"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {monthly.map(({ value, label, sub, Icon }, i) => (
            <div
              key={label}
              data-reveal="zoom"
              style={d(i, 120)}
              className="rounded-2xl border border-white/20 bg-navy-950/45 p-8 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:bg-navy-950/60"
            >
              <Icon className="h-9 w-9 text-iris-400" />
              <div className="mt-10 font-display text-5xl font-extrabold leading-none">
                {typeof value === "number" ? <CountUp value={value} /> : value}
              </div>
              <div className="mt-4 text-lg font-semibold">{label}</div>
              <div className="mt-1 text-sm text-navy-300">{sub}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* SETUP */}
      <Section
        id="setup"
        no="04"
        title="One-time Setup"
        sub="Set up once at the start of the engagement."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.filter((s) => s.quantity === "One-time setup").map(
            (s, i) => (
              <div
                key={s.name}
                data-reveal={i === 0 ? "left" : "right"}
                className="bg-brand group flex items-center gap-7 rounded-2xl p-9 text-white shadow-lg hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy-950/40 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <ServiceGlyph
                    name={s.icon}
                    className="h-10 w-10 text-white"
                  />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold">
                    {s.name}
                  </h3>
                  <p className="mt-2 text-navy-300">{s.description}</p>
                  <span className="mt-4 inline-block rounded-full bg-white/20 px-3.5 py-1 text-sm font-bold">
                    {s.quantity}
                  </span>
                </div>
              </div>
            ),
          )}
        </div>
      </Section>

      {/* DURATION */}
      <Section
        id="duration"
        no="05"
        title="Service Duration"
        sub="A three-month engagement with a repeating monthly cycle."
        tone="soft"
      >
        <div
          data-reveal="zoom"
          className="bg-brand mb-8 flex items-center gap-8 rounded-2xl p-10 text-white"
        >
          <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl bg-navy-950/40">
            <CountUp
              value={3}
              className="font-display text-6xl font-extrabold leading-none"
            />
            <span className="mt-1 text-xs font-semibold uppercase tracking-widest">
              Months
            </span>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-300">
              Engagement Period
            </div>
            <div className="mt-1 font-display text-3xl font-bold md:text-4xl">
              3 consecutive months
            </div>
          </div>
        </div>

        <div className="mb-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((m, i) => (
            <div
              key={m}
              data-reveal
              style={d(i, 140)}
              className="rounded-2xl border border-iris-100 bg-white p-8 shadow-sm hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="mb-6 flex items-center gap-3 text-iris-500">
                <CalendarIcon className="h-6 w-6" />
                <span className="text-lg font-extrabold text-navy-900">
                  Month {m}
                </span>
              </div>
              <ul className="space-y-4">
                {(m === 3 ? [...stages, "4 Reels (Shoot + Edit)"] : stages).map(
                  (s, j) => (
                    <li
                      key={s}
                      data-reveal="fade"
                      style={d(i * 3 + j + 3, 90)}
                      className="flex items-center gap-3 text-navy-500"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-iris-100 text-iris-600">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      {s}
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>
        <ul className="space-y-4 text-lg">
          {[
            "Engagement Period: 3 consecutive months.",
            "Services will be delivered throughout the agreed engagement period.",
            "Monthly content planning, execution, and performance monitoring.",
            "Month 3 includes 4 Reels.",
          ].map((t, i) => (
            <li
              key={t}
              data-reveal="left"
              style={d(i, 130)}
              className="flex items-start gap-4"
            >
              <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-linear-to-br from-iris-500 to-azure-500" />
              {t}
            </li>
          ))}
        </ul>
      </Section>

      {/* FOOTER */}
      <footer className="bg-navy-950 px-6 py-12 text-white">
        <div
          data-reveal
          className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"
        >
          <div></div>
          <div className="text-sm text-navy-300 md:text-right">
            <div className="font-semibold text-white">
              {COMPANY.name} · {COMPANY.type}
            </div>
            <div className="mt-1">{COMPANY.website}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
