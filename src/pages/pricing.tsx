import { useState } from 'react';

import { SiteChrome } from '@/components/SiteChrome';
import { AppConfig } from '@/utils/AppConfig';

const PricingPage = () => {
  const [message, setMessage] = useState('');

  const handleCheckout = () => {
    if (!AppConfig.paypal_checkout_url) {
      setMessage(
        'PayPal checkout URL not configured. Set NEXT_PUBLIC_PAYPAL_CHECKOUT_URL.',
      );
      return;
    }

    window.location.href = AppConfig.paypal_checkout_url;
  };

  return (
    <SiteChrome
      description="Choose between free tries or one-time Pro unlock."
      title="Pricing | DryTextFix"
    >
      <section className="mx-auto w-full max-w-screen-lg px-4 py-12">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-gray-900">Simple pricing</h1>
          <p className="mt-3 text-lg text-gray-700">
            Start free, then unlock unlimited generations once.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">Free</h2>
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
            <h2 className="text-2xl font-bold text-gray-900">Pro</h2>
            <p className="mt-2 text-gray-700">{AppConfig.pro_price_label}</p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li>Unlimited generations</li>
              <li>Faster responses</li>
              <li>More reply styles (coming soon)</li>
            </ul>

            <button
              className="mt-6 rounded-md bg-primary-500 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              onClick={handleCheckout}
              type="button"
            >
              Unlock Pro with PayPal
            </button>
          </article>
        </div>

        {message && (
          <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
            {message}
          </p>
        )}
      </section>
    </SiteChrome>
  );
};

export default PricingPage;
