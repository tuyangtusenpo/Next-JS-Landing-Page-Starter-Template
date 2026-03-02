import Link from 'next/link';

import { SiteChrome } from '@/components/SiteChrome';
import { AppConfig } from '@/utils/AppConfig';

const faqItems = [
  {
    question: 'Why not just use ChatGPT?',
    answer:
      'You can, but DryTextFix is optimized for this one job: short, usable replies you can send immediately.',
  },
  {
    question: 'Is this safe?',
    answer:
      'Do not paste sensitive personal information. We only need enough chat context to suggest better wording.',
  },
  {
    question: 'Does it work on Tinder, Bumble, and Instagram?',
    answer:
      'Yes. It works with copy-pasted chats from any app where conversations go dry.',
  },
];

const Base = () => (
  <SiteChrome title={AppConfig.title} description={AppConfig.description}>
    <section className="relative overflow-hidden border-b border-gray-200 bg-gradient-to-b from-gray-100 to-slate-50">
      <div className="pointer-events-none absolute -left-32 top-10 size-72 rounded-full bg-primary-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-24 size-64 rounded-full bg-primary-300/40 blur-3xl" />

      <div className="mx-auto flex w-full max-w-screen-lg flex-col items-start gap-8 px-4 pb-20 pt-16 md:pb-28 md:pt-20">
        <span className="rounded-full border border-primary-200 bg-white/80 px-4 py-1 text-sm font-semibold text-primary-700">
          Conversation Confidence Tool
        </span>

        <div className="max-w-3xl">
          <h1 className="text-balance text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            Fix Her Dry Texts In Seconds
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-700 sm:text-xl">
            Paste your chat. Get 3 replies ready to send.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            className="rounded-md bg-primary-500 px-6 py-3 text-base font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            href="/app"
          >
            Open App
          </Link>
          <Link
            className="rounded-md border border-gray-300 bg-white px-6 py-3 text-base font-bold text-gray-900 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            href="/app"
          >
            Fix My Text Now
          </Link>
        </div>
      </div>
    </section>

    <section className="mx-auto w-full max-w-screen-lg px-4 py-14">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <p className="text-lg font-semibold text-gray-900">Pain point</p>
        <p className="mt-2 text-gray-700">
          She keeps replying: <strong>haha / lol / ok / one-word texts</strong>.
          You want to keep momentum without sounding pushy or try-hard.
        </p>
      </div>
    </section>

    <section
      id="how-it-works"
      className="mx-auto w-full max-w-screen-lg px-4 pb-14"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">How it works</h2>
        <p className="mt-3 text-gray-700">
          Three steps from dead chat to better replies.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            Step 1
          </span>
          <h3 className="mt-2 text-xl font-bold text-gray-900">Paste</h3>
          <p className="mt-2 text-gray-700">
            Paste the chat that feels dry or low-energy.
          </p>
        </article>

        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            Step 2
          </span>
          <h3 className="mt-2 text-xl font-bold text-gray-900">Choose goal</h3>
          <p className="mt-2 text-gray-700">
            Re-engage, keep it playful, or move toward a date.
          </p>
        </article>

        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-700">
            Step 3
          </span>
          <h3 className="mt-2 text-xl font-bold text-gray-900">Copy & send</h3>
          <p className="mt-2 text-gray-700">
            Pick your favorite reply, copy, and send in one tap.
          </p>
        </article>
      </div>
    </section>

    <section className="mx-auto w-full max-w-screen-lg px-4 pb-14">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Demo</h2>
        <p className="mt-3 text-gray-700">
          Static mock preview of the generator experience.
        </p>
        <p className="mt-2 text-sm font-medium text-gray-500">
          Real example: turning &ldquo;lol&rdquo; into an actual conversation.
        </p>
      </div>

      <div className="grid gap-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Input
          </p>
          <div className="mt-3 rounded-xl border border-gray-200 bg-gray-50 p-4 text-gray-800">
            me: We should continue this over coffee.
            <br />
            her: haha maybe
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            3 reply options
          </p>
          <ul className="mt-3 space-y-3">
            <li className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <span className="text-xs font-semibold text-primary-700">
                Playful
              </span>
              <p className="mt-1 text-gray-900">
                &ldquo;Maybe&rdquo; is dangerous territory. Is that a shy yes?
              </p>
            </li>
            <li className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <span className="text-xs font-semibold text-primary-700">
                Confident
              </span>
              <p className="mt-1 text-gray-900">
                Sounds like a soft yes to me. When are you free?
              </p>
            </li>
            <li className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <span className="text-xs font-semibold text-primary-700">
                Unexpected
              </span>
              <p className="mt-1 text-gray-900">
                Let&rsquo;s flip a coin. Heads = coffee, tails = you pick the
                place.
              </p>
            </li>
          </ul>
          <p className="mt-3 text-xs text-gray-500">
            Designed to get a better response, not just sound clever.
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm font-medium text-gray-500">
        Works on Tinder &bull; Bumble &bull; Hinge &bull; Instagram DMs
      </p>
    </section>

    <section id="pricing" className="mx-auto w-full max-w-screen-lg px-4 pb-14">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Pricing</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900">Free</h3>
          <p className="mt-2 text-gray-700">
            {AppConfig.free_tries} tries per device.
          </p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>{AppConfig.free_tries} generations</li>
            <li>3 response styles</li>
            <li>Copy to clipboard</li>
          </ul>
        </article>

        <article className="rounded-2xl border-2 border-primary-500 bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900">Pro</h3>
          <p className="mt-2 text-gray-700">{AppConfig.pro_price_label}</p>
          <ul className="mt-4 space-y-2 text-gray-700">
            <li>Unlimited generations</li>
            <li>Faster responses</li>
            <li>More reply styles (coming soon)</li>
          </ul>
          <Link
            className="mt-6 inline-flex rounded-md bg-primary-500 px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            href="/app"
          >
            Upgrade in App
          </Link>
        </article>
      </div>
    </section>

    <section className="mx-auto w-full max-w-screen-lg px-4 pb-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">FAQ</h2>
      </div>

      <div className="space-y-4">
        {faqItems.map((item) => (
          <article
            key={item.question}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-lg font-bold text-gray-900">{item.question}</h3>
            <p className="mt-2 text-gray-700">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  </SiteChrome>
);

export { Base };
