import { SiteChrome } from '@/components/SiteChrome';

const PrivacyPage = () => (
  <SiteChrome
    description="Privacy policy for DryTextFix."
    title="Privacy Policy"
  >
    <section className="mx-auto w-full max-w-screen-lg px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
      <p className="mt-3 text-sm text-gray-500">Last updated: March 2, 2026</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <section>
          <h2 className="text-xl font-bold text-gray-900">What we collect</h2>
          <p className="mt-2 text-gray-700">
            We process chat text you paste to generate reply suggestions. Do not
            submit sensitive personal information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">How we use data</h2>
          <p className="mt-2 text-gray-700">
            Data is used to provide responses and improve service reliability.
            Payment processing is handled by PayPal.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">
            Storage and security
          </h2>
          <p className="mt-2 text-gray-700">
            MVP mode stores Pro status and free-try counters locally on your
            device.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Contact</h2>
          <p className="mt-2 text-gray-700">
            For privacy requests, contact support@drytextfix.com.
          </p>
        </section>
      </div>
    </section>
  </SiteChrome>
);

export default PrivacyPage;
