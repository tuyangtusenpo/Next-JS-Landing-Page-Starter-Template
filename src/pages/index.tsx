import type { FormEvent } from 'react';
import { useState } from 'react';

import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    className="size-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
  >
    <path
      d="m5 12 4.2 4.2L19 6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg
    aria-hidden="true"
    className="size-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      d="M5 12h13M13 6l6 6-6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PresenceMark = () => (
  <span className="grid size-9 place-items-center rounded-xl bg-teal-400 text-slate-950 shadow-sm">
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
    >
      <path d="M5 19V9m7 10V5m7 14v-7" strokeLinecap="round" />
    </svg>
  </span>
);

const auditChecks = [
  ['Google Business Profile', 'Can nearby customers find the correct details?'],
  ['Reviews & trust', 'Do recent reviews support the choice to call?'],
  ['Business directories', 'Is your name, address and phone consistent?'],
  ['Your website', 'Does the next step feel clear on a mobile screen?'],
  ['Local search basics', 'Are the essentials in place for local discovery?'],
];

const steps = [
  [
    '01',
    'Tell us the basics',
    'Share a business name, website and city. No account required.',
  ],
  [
    '02',
    'See the gaps',
    'Get a simple snapshot of the places that shape a customer’s decision.',
  ],
  [
    '03',
    'Fix what matters first',
    'Leave with a focused 30-day checklist, not another dashboard.',
  ],
];

const faqs = [
  [
    'Is this a full marketing audit?',
    'No. It is a practical first pass for local visibility. It helps you spot obvious gaps before deciding what deserves deeper work.',
  ],
  [
    'Who is it for?',
    'It is designed for local service businesses that rely on calls, bookings, visits or quote requests from nearby customers.',
  ],
  [
    'Will I need to install anything?',
    'No. Start with a few business details and receive a clear checklist you can use with your team or an existing marketing partner.',
  ],
];

type CheckFinding = {
  detail: string;
  label: string;
  status: 'found' | 'needs-attention';
};

type CheckResult = {
  findings: CheckFinding[];
  score: number;
  summary: string;
  url: string;
};

const Index = () => {
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setIsChecking(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch('/api/check', {
        body: JSON.stringify({
          businessName: formData.get('business-name'),
          city: formData.get('city'),
          website: formData.get('website'),
        }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'We could not check this website.');
      }

      setResult(data as CheckResult);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'We could not check this website.',
      );
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <>
      <Meta
        title={AppConfig.title}
        description={AppConfig.description}
        canonical={AppConfig.site_url}
      />
      <main className="min-h-screen overflow-hidden bg-stone-50 text-slate-900">
        <section className="relative isolate overflow-hidden bg-slate-950 px-5 pb-20 pt-5 text-white sm:px-8 lg:px-12">
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-50"
            aria-hidden="true"
          >
            <div className="absolute -left-24 top-24 size-80 rounded-full bg-teal-400/20 blur-3xl" />
            <div className="absolute right-0 top-0 size-96 rounded-full bg-sky-400/10 blur-3xl" />
          </div>
          <nav
            className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-sm sm:px-5"
            aria-label="Primary navigation"
          >
            <a
              className="flex items-center gap-3 font-semibold tracking-tight"
              href="#top"
              aria-label="Presence Check home"
            >
              <PresenceMark />
              <span>Presence Check</span>
            </a>
            <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
              <a
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                href="#how-it-works"
              >
                How it works
              </a>
              <a
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                href="#what-we-check"
              >
                What we check
              </a>
              <a
                className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                href="#questions"
              >
                Questions
              </a>
            </div>
            <a
              className="rounded-xl bg-teal-300 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              href="#check"
            >
              Check my business
            </a>
          </nav>

          <div
            id="top"
            className="mx-auto grid max-w-6xl gap-12 pb-3 pt-16 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:pt-24"
          >
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/10 px-3 py-1.5 text-sm font-medium text-teal-200">
                <span className="size-2 rounded-full bg-teal-300" />A practical
                check for local service businesses
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl sm:leading-[1.06] lg:text-6xl">
                Find the online gaps costing your business customers.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                Get a clear, prioritized view of where people may lose
                confidence before they call, book or visit.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
                {[
                  'No account required',
                  'Built for local businesses',
                  'Clear next steps',
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="text-teal-300">
                      <CheckIcon />
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div
              id="check"
              className="rounded-3xl border border-white/15 bg-white p-5 text-slate-900 shadow-2xl shadow-black/20 sm:p-7"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">
                    Instant website check
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                    Start with your homepage.
                  </h2>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-700">
                  <PresenceMark />
                </span>
              </div>
              {result ? (
                <div
                  className="rounded-2xl border border-teal-200 bg-teal-50 p-6"
                  role="status"
                >
                  <span className="mb-4 grid size-10 place-items-center rounded-full bg-teal-600 text-white">
                    <CheckIcon />
                  </span>
                  <h3 className="text-lg font-semibold">{result.summary}</h3>
                  <p className="mt-2 leading-6 text-slate-600">
                    Here are the visible basics we found on{' '}
                    <span className="font-medium text-slate-800">
                      {result.url}
                    </span>
                  </p>
                  <ul className="mt-5 space-y-3">
                    {result.findings.map((finding) => (
                      <li
                        className="flex items-start gap-3"
                        key={finding.label}
                      >
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            finding.status === 'found'
                              ? 'bg-teal-600 text-white'
                              : 'bg-amber-300 text-amber-950'
                          }`}
                        >
                          <CheckIcon />
                        </span>
                        <span className="text-sm leading-6 text-slate-700">
                          <strong>{finding.label}.</strong> {finding.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-teal-200 pt-4 text-sm text-slate-600">
                    Website baseline score: <strong>{result.score}/100</strong>
                  </p>
                  <button
                    className="mt-5 text-sm font-semibold text-teal-700 underline underline-offset-4 transition-colors hover:text-teal-900"
                    type="button"
                    onClick={() => setResult(null)}
                  >
                    Check another website
                  </button>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label
                      className="mb-1.5 block text-sm font-medium"
                      htmlFor="business-name"
                    >
                      Website URL
                    </label>
                    <input
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                      id="website"
                      name="website"
                      placeholder="https://yourbusiness.com"
                      required
                      type="url"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium"
                        htmlFor="city"
                      >
                        Business name{' '}
                        <span className="font-normal text-slate-500">
                          (optional)
                        </span>
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                        id="business-name"
                        name="business-name"
                        placeholder="Cedar & Stone Plumbing"
                      />
                    </div>
                    <div>
                      <label
                        className="mb-1.5 block text-sm font-medium"
                        htmlFor="website"
                      >
                        City or service area{' '}
                        <span className="font-normal text-slate-500">
                          (optional)
                        </span>
                      </label>
                      <input
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-100"
                        id="city"
                        name="city"
                        placeholder="Austin, TX"
                      />
                    </div>
                  </div>
                  <button
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3.5 font-semibold text-white transition-colors hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200 disabled:cursor-not-allowed disabled:bg-teal-800"
                    disabled={isChecking}
                    type="submit"
                  >
                    {isChecking ? 'Checking your website…' : 'Check my website'}{' '}
                    {!isChecking && <ArrowIcon />}
                  </button>
                  {error && (
                    <p
                      className="rounded-xl bg-rose-50 px-3 py-2 text-center text-sm leading-5 text-rose-700"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}
                  <p className="text-center text-xs leading-5 text-slate-500">
                    We scan your public homepage and do not save these details.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12"
          aria-label="Example visibility snapshot"
        >
          <div className="overflow-hidden rounded-3xl bg-slate-900 p-6 text-white shadow-xl sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-300">
                  An easier starting point
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  See the signals customers see first.
                </h2>
                <p className="mt-4 max-w-md leading-7 text-slate-300">
                  The goal is not a perfect score. It is a calmer, more
                  confident next decision about what to fix.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-sm text-slate-400">
                      Example visibility snapshot
                    </p>
                    <p className="mt-1 font-medium">Cedar & Stone Plumbing</p>
                  </div>
                  <div className="relative grid size-16 place-items-center rounded-full border-4 border-teal-300 text-xl font-semibold text-teal-200">
                    72<span className="text-xs">/100</span>
                  </div>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    'Google profile is complete',
                    'Recent reviews are visible',
                    'Directory details need attention',
                    'Mobile call-to-action is clear',
                  ].map((item, index) => (
                    <div
                      className="flex items-start gap-3 text-sm text-slate-200"
                      key={item}
                    >
                      <span
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${index === 2 ? 'bg-amber-300 text-amber-950' : 'bg-teal-300 text-slate-950'}`}
                      >
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="what-we-check"
          className="border-y border-stone-200 bg-white px-5 py-20 sm:px-8 lg:px-12"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">
                What we check
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Five places people decide whether to trust you.
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                A customer rarely sees just one thing. Your checklist brings the
                essentials into one useful starting point.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {auditChecks.map(([title, description], index) => (
                <article
                  className={`rounded-2xl border p-6 transition-colors hover:border-teal-300 hover:bg-teal-50/40 ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
                  key={title}
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-slate-900 text-sm font-semibold text-teal-200">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">
                  How it works
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                  A clearer next step in three minutes.
                </h2>
              </div>
              <p className="max-w-sm leading-7 text-slate-600">
                Designed to help a busy owner move from “we should improve this”
                to a practical first move.
              </p>
            </div>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map(([number, title, description]) => (
                <li className="rounded-2xl bg-stone-100 p-6" key={number}>
                  <span className="font-mono text-sm font-semibold text-teal-700">
                    {number}
                  </span>
                  <h3 className="mt-10 text-xl font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="questions"
          className="bg-teal-50 px-5 py-20 sm:px-8 lg:px-12"
        >
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">
                Questions, answered
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Useful before you commit more time or budget.
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map(([question, answer]) => (
                <details
                  className="group rounded-2xl bg-white p-5 shadow-sm"
                  key={question}
                >
                  <summary className="cursor-pointer list-none pr-8 font-semibold outline-none marker:hidden focus-visible:ring-2 focus-visible:ring-teal-600">
                    {question}
                  </summary>
                  <p className="mt-3 leading-7 text-slate-600">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 rounded-3xl bg-teal-600 px-6 py-10 text-white sm:p-12 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-100">
                Take the first step
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Make it easier for local customers to choose you.
              </h2>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 font-semibold text-teal-800 transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-200"
              href="#check"
            >
              Check my business <ArrowIcon />
            </a>
          </div>
        </section>

        <footer className="border-t border-stone-200 px-5 py-8 text-sm text-slate-600 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 sm:flex-row">
            <span className="flex items-center gap-2 font-medium text-slate-900">
              <PresenceMark /> Presence Check
            </span>
            <span>© 2026 Presence Check. A practical place to start.</span>
          </div>
        </footer>
      </main>
    </>
  );
};

export default Index;
