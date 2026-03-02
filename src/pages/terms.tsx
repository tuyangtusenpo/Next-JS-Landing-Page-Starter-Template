import { SiteChrome } from '@/components/SiteChrome';

const TermsPage = () => (
  <SiteChrome
    description="Terms of service for DryTextFix."
    title="Terms of Service"
  >
    <section className="mx-auto w-full max-w-screen-lg px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900">Terms of Service</h1>
      <p className="mt-3 text-sm text-gray-500">Last updated: March 2, 2026</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <section>
          <h2 className="text-xl font-bold text-gray-900">Service scope</h2>
          <p className="mt-2 text-gray-700">
            DryTextFix provides suggested conversation replies for reference
            only. You are responsible for how you use generated text.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Acceptable use</h2>
          <p className="mt-2 text-gray-700">
            Do not use this service for harassment, abuse, or harmful behavior.
            Content should remain respectful and lawful.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Payments</h2>
          <p className="mt-2 text-gray-700">
            Pro unlock is a one-time payment processed by PayPal. Access
            behavior for MVP is tied to local device state.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">No guarantees</h2>
          <p className="mt-2 text-gray-700">
            We do not guarantee conversation outcomes, dates, or specific user
            results.
          </p>
        </section>
      </div>
    </section>
  </SiteChrome>
);

export default TermsPage;
