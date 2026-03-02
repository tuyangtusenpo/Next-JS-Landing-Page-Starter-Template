import Link from 'next/link';

import { SiteChrome } from '@/components/SiteChrome';

const CancelPage = () => (
  <SiteChrome
    description="Your payment was canceled."
    title="Payment Canceled | DryTextFix"
  >
    <section className="mx-auto w-full max-w-screen-md px-4 py-12">
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900">Payment canceled</h1>
        <p className="mt-3 text-gray-700">
          No charge was completed. You can continue with free tries or upgrade
          later.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            className="rounded-md bg-primary-500 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            href="/app"
          >
            Back to App
          </Link>
          <Link
            className="rounded-md border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            href="/pricing"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  </SiteChrome>
);

export default CancelPage;
