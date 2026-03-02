import Link from 'next/link';
import type { ReactNode } from 'react';

import { Meta } from '@/layout/Meta';
import { Logo } from '@/templates/Logo';
import { AppConfig } from '@/utils/AppConfig';

type ISiteChromeProps = {
  title: string;
  description: string;
  children: ReactNode;
};

const navLinkClass =
  'rounded-md px-2 py-1 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500';

const SiteChrome = (props: ISiteChromeProps) => (
  <div className="min-h-screen bg-slate-50 text-gray-700 antialiased">
    <Meta title={props.title} description={props.description} />

    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-screen-lg items-center justify-between px-4 py-3">
        <Link href="/" aria-label="DryTextFix home">
          <Logo />
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            <li>
              <Link className={navLinkClass} href="/#how-it-works">
                How it works
              </Link>
            </li>
            <li>
              <Link className={navLinkClass} href="/pricing">
                Pricing
              </Link>
            </li>
            <li>
              <Link
                className="rounded-md bg-primary-500 px-3 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                href="/app"
              >
                Open App
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main>{props.children}</main>

    <footer className="border-t border-gray-200 bg-white/70">
      <div className="mx-auto flex w-full max-w-screen-lg flex-col gap-4 px-4 py-8 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {AppConfig.site_name}. Build confidence
          in conversations.
        </p>

        <nav aria-label="Footer links">
          <ul className="flex flex-wrap items-center gap-4">
            <li>
              <Link className="hover:text-primary-700" href="/terms">
                Terms
              </Link>
            </li>
            <li>
              <Link className="hover:text-primary-700" href="/privacy">
                Privacy
              </Link>
            </li>
            <li>
              <a
                className="hover:text-primary-700"
                href={`mailto:${AppConfig.support_email}`}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  </div>
);

export { SiteChrome };
