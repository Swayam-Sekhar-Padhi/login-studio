import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Eye,
  GraduationCap,
  Layers,
  Mail,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  User,
  Wand2,
} from 'lucide-react';
import creatorPhoto from '../assets/creator-swayam.jpg';
import { TEMPLATES } from '../data/templates';
import { copyToClipboard } from '../utils/clipboard';

const CONTACT_EMAIL = 'padhiswayamsekhar2008@gmail.com';

const UPCOMING_UPDATES = [
  {
    icon: Layers,
    status: 'In Progress',
    statusClass:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30',
    eta: 'Next Release',
    title: '10+ Brand-New Login Aesthetics',
    description:
      'Expanding the gallery with Bento Grid, Retro Terminal, Liquid Glass, Luxury Editorial, and Botanical Serif sign-in layouts.',
  },
  {
    icon: Palette,
    status: 'Coming Soon',
    statusClass:
      'bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-500/10 dark:text-brand-300 dark:border-brand-500/30',
    eta: 'Q1 Roadmap',
    title: 'Live Accent & Theme Customizer',
    description:
      'Tweak primary colors, border radius, and typography directly inside the Live Preview workbench before copying or exporting your ZIP.',
  },
  {
    icon: Code2,
    status: 'Coming Soon',
    statusClass:
      'bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-500/10 dark:text-brand-300 dark:border-brand-500/30',
    eta: 'Q1 Roadmap',
    title: 'React, Tailwind & Vue Export Tabs',
    description:
      'View and download every login screen in pure HTML/CSS/JS as well as ready-to-paste React JSX, Tailwind CSS, and Vue single-file components.',
  },
  {
    icon: Eye,
    status: 'Planned',
    statusClass:
      'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
    eta: 'Upcoming',
    title: 'Side-by-Side Device Comparison',
    description:
      'Compare Desktop and Mobile viewports simultaneously inside Live Preview to verify responsiveness in a single glance.',
  },
  {
    icon: ShieldCheck,
    status: 'Planned',
    statusClass:
      'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
    eta: 'Upcoming',
    title: 'Accessibility & Contrast Badges',
    description:
      'Automated WCAG contrast scores, keyboard focus indicators, and screen-reader readiness checks surfaced on every template card.',
  },
  {
    icon: Wand2,
    status: 'Planned',
    statusClass:
      'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
    eta: 'Future',
    title: 'Micro-Interaction Motion Controls',
    description:
      'Preview entrance choreography and hover animations at normal speed, slow motion, or reduced-motion accessibility mode.',
  },
];

const FOCUS_AREAS = [
  'Frontend Architecture',
  'UI / UX Craft',
  'Responsive Design',
  'Interactive Prototyping',
  'Clean Standalone Code',
];

export default function AboutPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(CONTACT_EMAIL);
    if (ok) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* HERO HEADER */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -top-28 left-1/2 h-[360px] w-[700px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl dark:bg-brand-500/20" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <Sparkles className="h-3.5 w-3.5" />
              About LOGIN STUDIO
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
              Built for people who care about{' '}
              <span className="bg-gradient-to-r from-brand-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-brand-400 dark:via-violet-400 dark:to-fuchsia-400">
                first impressions
              </span>
              .
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              The login page is the front door of every digital product — yet it&rsquo;s often treated
              as an afterthought. LOGIN STUDIO exists exclusively to showcase genuinely distinct,
              production-ready login interfaces you can inspect, test, and download in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* MEET THE CREATOR */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-zinc-200/90 bg-white shadow-card dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-card-dark">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Creator Portrait */}
            <div className="relative min-h-[380px] overflow-hidden bg-zinc-950 lg:col-span-5 lg:min-h-[480px]">
              <img
                src={creatorPhoto}
                alt="Swayam Sekhar Padhi — Creator of LOGIN STUDIO"
                className="h-full w-full object-cover object-[56%_14%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-base font-extrabold tracking-tight text-white">
                    Swayam Sekhar Padhi
                  </p>
                  <p className="text-xs font-medium text-orange-200/90">
                    Creator &amp; Developer · LOGIN STUDIO
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Building
                </span>
              </div>
            </div>

            {/* Creator Bio */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <User className="h-3.5 w-3.5 text-brand-500" />
                Meet the Creator
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                Hi, I&rsquo;m Swayam Sekhar Padhi.
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                <p>
                  I created <strong className="font-semibold text-zinc-900 dark:text-zinc-100">LOGIN STUDIO</strong> out
                  of a passion for crisp frontend engineering, modern UI/UX design, and thoughtful
                  attention to detail. Too many websites reuse the same generic box for their sign-in
                  screen — I wanted to build a dedicated space where every style feels intentional,
                  responsive, and genuinely inspiring.
                </p>
                <p>
                  From minimalist Swiss typography and frosted glassmorphism to bold neo-brutalism,
                  esports HUDs, and interactive 3D depth, every design here is crafted as clean,
                  standalone HTML, CSS, and JavaScript so anyone can preview it live, learn from
                  the source code, and drop it straight into a project.
                </p>
              </div>

              {/* Focus Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-500" />
                    {area}
                  </span>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-zinc-100 pt-6 dark:border-zinc-800">
                <div>
                  <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                    {TEMPLATES.length}
                  </div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Handcrafted Designs
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                    100%
                  </div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Mobile Responsive
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-zinc-900 dark:text-white">
                    Free
                  </div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    ZIP Downloads
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW UPDATES COMING SOON / ROADMAP */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Rocket className="h-3.5 w-3.5" />
              What&rsquo;s Next
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              New Updates Coming Soon
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
              Here is a peek at the new login templates, preview tools, and developer upgrades
              currently on the roadmap for LOGIN STUDIO.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
            <Clock className="h-3.5 w-3.5" />
            Actively Updated
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {UPCOMING_UPDATES.map(({ icon: Icon, status, statusClass, eta, title, description }) => (
            <article
              key={title}
              className="group flex flex-col rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-card-dark dark:hover:border-brand-500/40"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-transform duration-300 group-hover:scale-105 dark:bg-brand-500/15 dark:text-brand-400">
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusClass}`}
                >
                  {status}
                </span>
              </div>

              <h3 className="mt-5 text-base font-bold tracking-tight text-zinc-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {description}
              </p>

              <div className="mt-5 border-t border-zinc-100 pt-3.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
                Target: {eta}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPLORE CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-12 text-center text-white sm:px-12 sm:py-14 dark:border dark:border-zinc-800">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-600/35 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-orange-500/25 blur-3xl" />

          <div className="relative mx-auto max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Explore the current collection
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Preview all {TEMPLATES.length} live login designs across desktop and mobile, copy
              clean code, or download ready-to-use ZIP bundles today.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-100"
              >
                Explore Templates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/preview/3d"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/70 px-6 py-3 text-sm font-semibold text-zinc-100 transition-all hover:border-zinc-500 hover:bg-zinc-800"
              >
                <Eye className="h-4 w-4" />
                Live Preview
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-7 shadow-card sm:p-10 lg:p-12 dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-card-dark">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
              <Mail className="h-3.5 w-3.5" />
              Get in Touch
            </span>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              Contact Me
            </h2>

            {/* Email row with direct mailto + copy button */}
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-3.5 font-mono text-xs font-semibold text-zinc-900 transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-brand-500/50 dark:hover:bg-brand-500/10 dark:hover:text-brand-300 sm:w-auto sm:text-sm"
              >
                <Mail className="h-4 w-4 flex-shrink-0 text-brand-600 dark:text-brand-400" />
                <span className="break-all">{CONTACT_EMAIL}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-semibold transition-all sm:w-auto sm:text-sm ${
                  copiedEmail
                    ? 'bg-emerald-600 text-white'
                    : 'bg-zinc-900 text-white hover:bg-brand-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-brand-500 dark:hover:text-white'
                }`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4" />
                    Email Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            {/* Personal Note */}
            <div className="mt-7 rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 p-5 text-left sm:p-6 dark:border-brand-500/30 dark:bg-brand-500/5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700 dark:text-brand-300">
                <GraduationCap className="h-4 w-4" />
                A Quick Note from Me
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                I&rsquo;m currently focusing on my studies while building projects like LOGIN STUDIO
                to keep sharpening my skills. Feel free to reach out with feedback, ideas, or
                suggestions anytime — I&rsquo;d be{' '}
                <strong className="font-semibold text-zinc-900 dark:text-white">
                  happy to collaborate with you in the future after completing my studies
                </strong>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
