import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const tipOptions = [15, 18, 20, 25];

const formatMoney = (value: number) => currency.format(value);

const steps: Array<{
  number: string;
  image: string;
  badgeClass: string;
  title: string;
  description: string;
}> = [
  {
    number: '01',
    image: '/images/how-it-works-bill.webp',
    badgeClass: 'bg-coral text-white',
    title: 'Enter your bill',
    description:
      'Start with the pre-tax bill and add your local tax rate if you know it.',
  },
  {
    number: '02',
    image: '/images/how-it-works-tip.webp',
    badgeClass: 'bg-[#f7b94f] text-white',
    title: 'Choose your tip',
    description:
      'Pick a common percentage or type your own amount for the service you received.',
  },
  {
    number: '03',
    image: '/images/how-it-works-split.webp',
    badgeClass: 'bg-[#79b96c] text-white',
    title: 'Split and settle',
    description:
      'Add your party size to see exactly what each person should pay.',
  },
];

const Index = () => {
  const [bill, setBill] = useState('84.5');
  const [taxRate, setTaxRate] = useState('8.25');
  const [tipRate, setTipRate] = useState(20);
  const [customTip, setCustomTip] = useState('');
  const [people, setPeople] = useState('2');
  const [tipOnAfterTax, setTipOnAfterTax] = useState(false);
  const [roundUp, setRoundUp] = useState(false);

  const result = useMemo(() => {
    const billAmount = Math.max(Number.parseFloat(bill) || 0, 0);
    const taxAmount =
      (Math.max(Number.parseFloat(taxRate) || 0, 0) * billAmount) / 100;
    const peopleCount = Math.max(Number.parseInt(people, 10) || 1, 1);
    const tipBase = tipOnAfterTax ? billAmount + taxAmount : billAmount;
    const tipAmount = (tipBase * tipRate) / 100;
    const total = billAmount + taxAmount + tipAmount;
    const perPerson = roundUp
      ? Math.ceil((total / peopleCount) * 100) / 100
      : total / peopleCount;

    return {
      billAmount,
      taxAmount,
      tipAmount,
      total,
      perPerson,
      peopleCount,
    };
  }, [bill, people, roundUp, taxRate, tipOnAfterTax, tipRate]);

  const resetCalculator = () => {
    setBill('84.5');
    setTaxRate('8.25');
    setTipRate(20);
    setCustomTip('');
    setPeople('2');
    setTipOnAfterTax(false);
    setRoundUp(false);
  };

  const adjustPeople = (amount: number) => {
    const currentPeople = Math.max(Number.parseInt(people, 10) || 1, 1);
    setPeople(String(Math.max(currentPeople + amount, 1)));
  };

  const chooseTip = (option: number) => {
    setTipRate(option);
    setCustomTip('');
  };

  return (
    <>
      <Meta title={AppConfig.title} description={AppConfig.description} />
      <Head>
        <meta name="theme-color" content="#fffaf3" />
      </Head>

      <div className="min-h-screen overflow-hidden bg-cream text-ink">
        <header className="absolute inset-x-0 top-0 z-10">
          <div className="mx-auto flex max-w-6xl items-center justify-between p-5 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="Tip Calculator home"
            >
              <span className="flex size-10 items-center justify-center rounded-2xl bg-ink text-lg font-bold text-cream shadow-soft">
                %
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                Tip Calculator
              </span>
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-8 text-sm font-semibold text-muted md:flex"
            >
              <Link
                className="transition-colors hover:text-ink"
                href="#calculator"
              >
                Calculator
              </Link>
              <Link
                className="transition-colors hover:text-ink"
                href="#how-it-works"
              >
                How it works
              </Link>
              <Link className="transition-colors hover:text-ink" href="#faq">
                FAQ
              </Link>
            </nav>
          </div>
        </header>

        <main>
          <section className="relative mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-12 pt-24 lg:px-8 lg:py-20">
            <div className="pointer-events-none absolute -right-40 -top-24 size-96 rounded-full bg-coral/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-52 top-80 size-80 rounded-full bg-mint/50 blur-3xl" />

            <div className="relative grid w-full items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div className="max-w-xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  <span className="size-2 rounded-full bg-coral" />
                  Simple. Fast. Fair.
                </div>
                <h1 className="lg:text-7xl font-display text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl">
                  Tip the right amount,
                  <span className="block text-coral">every time.</span>
                </h1>
                <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
                  A clear, no-stress tip calculator for restaurants, coffee
                  shops, delivery, and any shared bill. Add tax, split the
                  check, and get back to the table.
                </p>
                <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-muted">
                  <span className="flex items-center gap-2">
                    <span className="text-coral">✓</span> Works on any device
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-coral">✓</span> No sign-up required
                  </span>
                </div>
              </div>

              <div id="calculator" className="min-w-0 scroll-mt-8">
                <div className="w-full min-w-0 rounded-[2rem] border border-ink/10 bg-white p-5 shadow-card sm:p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.14em] text-coral">
                        Your bill
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
                        Calculate a tip
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={resetCalculator}
                      className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-cream hover:text-ink focus:outline-none focus:ring-2 focus:ring-coral/40"
                    >
                      Reset
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-bold text-ink">
                        Bill amount
                      </span>
                      <span className="relative block">
                        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">
                          $
                        </span>
                        <input
                          className="field pl-9"
                          inputMode="decimal"
                          min="0"
                          step="0.01"
                          type="number"
                          value={bill}
                          onChange={(event) => setBill(event.target.value)}
                          aria-label="Bill amount"
                        />
                      </span>
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-bold text-ink">
                        Tax rate{' '}
                        <span className="font-normal text-muted">
                          (optional)
                        </span>
                      </span>
                      <span className="relative block">
                        <input
                          className="field pr-9"
                          inputMode="decimal"
                          min="0"
                          step="0.01"
                          type="number"
                          value={taxRate}
                          onChange={(event) => setTaxRate(event.target.value)}
                          aria-label="Tax rate"
                        />
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-muted">
                          %
                        </span>
                      </span>
                    </label>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="mb-2 text-sm font-bold text-ink">
                      Tip percentage
                    </legend>
                    <div className="grid min-w-0 grid-cols-4 gap-1.5 sm:grid-cols-6">
                      {tipOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => chooseTip(option)}
                          aria-pressed={tipRate === option}
                          className={`min-h-11 min-w-0 rounded-lg text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-coral/40 ${tipRate === option ? 'bg-ink text-cream shadow-sm' : 'border border-ink/10 bg-cream text-muted hover:border-ink/30 hover:text-ink'}`}
                        >
                          {option}%
                        </button>
                      ))}
                      <label className="col-span-4 block min-w-0 sm:col-span-2">
                        <span className="sr-only">Custom tip percentage</span>
                        <span className="relative block">
                          <input
                            className="field h-11 min-w-0 bg-white/40 px-3 pr-9 text-center text-sm placeholder:text-muted/70 focus:bg-white"
                            inputMode="decimal"
                            min="0"
                            step="1"
                            type="number"
                            placeholder="Custom"
                            value={customTip}
                            onChange={(event) => {
                              setCustomTip(event.target.value);
                              setTipRate(Number(event.target.value) || 0);
                            }}
                            aria-label="Custom tip percentage"
                          />
                          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
                            %
                          </span>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <div className="mt-5 rounded-2xl bg-ink p-4 text-cream sm:p-5">
                    <div className="flex min-w-0 items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-cream/60">
                          Each person pays
                        </p>
                        <p className="mt-1 font-display text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
                          {formatMoney(result.perPerson)}
                        </p>
                      </div>
                      <div className="mb-1 flex shrink-0 items-center gap-2 text-xs font-semibold text-cream/60">
                        <span className="hidden sm:inline">For</span>
                        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1 text-cream">
                          <button
                            type="button"
                            onClick={() => adjustPeople(-1)}
                            disabled={result.peopleCount <= 1}
                            className="flex size-11 items-center justify-center rounded-full bg-white/10 text-lg transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="Decrease number of people"
                          >
                            −
                          </button>
                          <span className="min-w-7 text-center text-sm font-bold">
                            {result.peopleCount}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustPeople(1)}
                            className="flex size-11 items-center justify-center rounded-full bg-white/10 text-lg transition-colors hover:bg-white/20"
                            aria-label="Increase number of people"
                          >
                            +
                          </button>
                        </div>
                        <span>people</span>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/10 pt-3 text-xs sm:text-sm">
                      <div>
                        <p className="text-cream/50">Tip</p>
                        <p className="mt-1 font-bold">
                          {formatMoney(result.tipAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-cream/50">Tax</p>
                        <p className="mt-1 font-bold">
                          {formatMoney(result.taxAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-cream/50">Total</p>
                        <p className="mt-1 font-bold">
                          {formatMoney(result.total)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl bg-ink/[0.04] px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-ink/[0.07]">
                      <span>Tip before tax</span>
                      <input
                        className="toggle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
                        type="checkbox"
                        checked={!tipOnAfterTax}
                        onChange={(event) =>
                          setTipOnAfterTax(!event.target.checked)
                        }
                        aria-label="Calculate tip before tax"
                      />
                    </label>
                    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl bg-ink/[0.04] px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-ink/[0.07]">
                      <span>Round up share</span>
                      <input
                        className="toggle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
                        type="checkbox"
                        checked={roundUp}
                        onChange={(event) => setRoundUp(event.target.checked)}
                        aria-label="Round up each person's share"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="how-it-works"
            className="scroll-mt-8 border-y border-ink/10 bg-white/55"
          >
            <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
              <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden">
                  <Image
                    src="/images/tip-split-illustration.png"
                    alt="Three friends splitting a restaurant bill together"
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, calc(100vw - 2.5rem)"
                    className="object-cover object-center mix-blend-multiply"
                  />
                </div>
                <div className="max-w-2xl">
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-coral">
                    How it works
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    The math, without the mental math.
                  </h2>
                  <p className="mt-4 text-lg leading-8 text-muted">
                    Tip Calculator keeps the numbers visible so you can make a
                    quick, confident decision at the table.
                  </p>
                </div>
              </div>
              <div className="mx-auto mt-12 grid max-w-[68rem] gap-5 md:grid-cols-3 lg:gap-7">
                {steps.map(
                  ({ number, image, badgeClass, title, description }) => (
                    <article
                      key={number}
                      className="group overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream/70 p-6"
                    >
                      <div className="relative aspect-[3/2] overflow-hidden">
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 30vw, calc(100vw - 4.5rem)"
                          className="object-cover object-center mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span
                          className={`absolute left-4 top-4 flex size-11 items-center justify-center rounded-full font-display text-xl font-bold shadow-soft ${badgeClass}`}
                        >
                          {number}
                        </span>
                      </div>
                      <h3 className="mt-5 text-xl font-bold">{title}</h3>
                      <p className="mt-3 leading-7 text-muted">{description}</p>
                    </article>
                  ),
                )}
              </div>
            </div>
          </section>

          <section
            id="faq"
            className="mx-auto max-w-4xl scroll-mt-8 px-5 py-16 lg:py-24"
          >
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-coral">
                Good to know
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Common tip questions
              </h2>
            </div>
            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              <details className="group py-6" open>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold">
                  <span>Should I tip before or after tax?</span>
                  <span className="text-2xl font-normal text-coral transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl leading-7 text-muted">
                  There is no universal rule. Tipping before tax is common and
                  keeps the calculation simple; tipping after tax is also fine
                  if that is your preference. Use the toggle above to compare
                  both.
                </p>
              </details>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold">
                  <span>What is a good tip percentage?</span>
                  <span className="text-2xl font-normal text-coral transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl leading-7 text-muted">
                  For full-service dining in the United States, 15–20% is a
                  common range. Consider the quality of service, the type of
                  venue, and your own budget.
                </p>
              </details>
              <details className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-bold">
                  <span>Can I use this for a group bill?</span>
                  <span className="text-2xl font-normal text-coral transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl leading-7 text-muted">
                  Yes. Enter the full bill, choose the tip, and set the number
                  of people. The calculator shows the even share for each
                  person.
                </p>
              </details>
            </div>
          </section>
        </main>

        <footer className="border-t border-ink/10 bg-ink text-cream">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p className="font-display font-bold">Tip Calculator</p>
            <p className="text-cream/50">
              A simple way to split the check fairly.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;
