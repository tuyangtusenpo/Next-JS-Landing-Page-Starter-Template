import Link from 'next/link';
import { useEffect } from 'react';

import { SiteChrome } from '@/components/SiteChrome';
import { StorageKeys } from '@/config/storage';

const SuccessPage = () => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(StorageKeys.isPro, 'true');
    window.localStorage.setItem(
      StorageKeys.proActivatedAt,
      new Date().toISOString(),
    );
  }, []);

  return (
    <SiteChrome
      description="Your Pro unlock is active."
      title="Payment Success | DryTextFix"
    >
      <section className="mx-auto w-full max-w-screen-md px-4 py-12">
        <div className="rounded-2xl border border-green-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-gray-900">
            Payment successful
          </h1>
          <p className="mt-3 text-gray-700">
            Pro is now activated on this device. You can generate unlimited
            replies.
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
              href="/"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
};

export default SuccessPage;
