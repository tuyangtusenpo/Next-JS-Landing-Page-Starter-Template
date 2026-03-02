import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';

import { SiteChrome } from '@/components/SiteChrome';
import { StorageKeys } from '@/config/storage';
import type { GeneratedReplies, Goal } from '@/types/generate';
import { AppConfig } from '@/utils/AppConfig';

type GoalOption = {
  value: Goal;
  label: string;
  hint: string;
};

type ErrorPayload = {
  error?: string;
};

type SuccessPayload = {
  replies?: GeneratedReplies;
};

const goalOptions: GoalOption[] = [
  {
    value: 'reengage',
    label: "Re-engage (She's dry)",
    hint: 'Pull her into a fuller response.',
  },
  {
    value: 'playful',
    label: 'Keep it playful',
    hint: 'Light humor, low pressure.',
  },
  {
    value: 'escalate',
    label: 'Escalate (Move toward a date)',
    hint: 'Confidently suggest a next step.',
  },
];

type PaywallModalProps = {
  open: boolean;
  onClose: () => void;
  onUnlock: () => void;
  checkoutReady: boolean;
};

const PaywallModal = (props: PaywallModalProps) => {
  if (!props.open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 p-4">
      <div
        aria-labelledby="paywall-title"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        role="dialog"
      >
        <h2 className="text-2xl font-bold text-gray-900" id="paywall-title">
          Unlock Unlimited Replies
        </h2>

        <ul className="mt-4 space-y-2 text-gray-700">
          <li>Unlimited generations</li>
          <li>Faster responses</li>
          <li>More reply styles (coming soon)</li>
        </ul>

        <p className="mt-4 text-lg font-semibold text-gray-900">
          {AppConfig.pro_price_label}
        </p>

        {!props.checkoutReady && (
          <p className="mt-2 text-sm text-amber-700">
            PayPal checkout URL is not configured yet.
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-md bg-primary-500 px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            onClick={props.onUnlock}
            type="button"
          >
            Unlock Pro with PayPal
          </button>
          <button
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            onClick={props.onClose}
            type="button"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
};

const AppPage = () => {
  const router = useRouter();
  const [chatText, setChatText] = useState('');
  const [goal, setGoal] = useState<Goal>('reengage');
  const [replies, setReplies] = useState<GeneratedReplies | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [freeTriesUsed, setFreeTriesUsed] = useState(0);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const freeTriesLeft = Math.max(AppConfig.free_tries - freeTriesUsed, 0);
  const checkoutReady = AppConfig.paypal_checkout_url.length > 0;

  const clearToast = () => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    clearToast();

    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 1800);
  };

  useEffect(
    () => () => {
      clearToast();
    },
    [],
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const isProFromStorage =
      window.localStorage.getItem(StorageKeys.isPro) === 'true';
    const triesFromStorage = Number.parseInt(
      window.localStorage.getItem(StorageKeys.freeTriesUsed) ?? '0',
      10,
    );

    setIsPro(isProFromStorage);
    setFreeTriesUsed(Number.isNaN(triesFromStorage) ? 0 : triesFromStorage);
  }, []);

  const validateInput = () => {
    const trimmedText = chatText.trim();

    if (trimmedText.length < 10) {
      setErrorMessage('Please paste at least 10 characters of chat content.');
      return false;
    }

    if (trimmedText.length > 4000) {
      setErrorMessage('Please keep the chat under 4000 characters.');
      return false;
    }

    return true;
  };

  const incrementTry = () => {
    if (typeof window === 'undefined') {
      return;
    }

    const nextUsed = freeTriesUsed + 1;
    setFreeTriesUsed(nextUsed);
    window.localStorage.setItem(StorageKeys.freeTriesUsed, String(nextUsed));
  };

  const handleGenerate = async () => {
    setErrorMessage('');

    if (!validateInput()) {
      return;
    }

    if (!isPro && freeTriesUsed >= AppConfig.free_tries) {
      setIsPaywallOpen(true);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_text: chatText.trim(),
          goal,
        }),
      });

      const data = (await response.json()) as SuccessPayload & ErrorPayload;

      if (!response.ok || !data.replies) {
        throw new Error(data.error ?? 'Request failed.');
      }

      setReplies(data.replies);

      if (!isPro) {
        incrementTry();
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Network error, try again.';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast('Copied!');
    } catch {
      setErrorMessage('Copy failed. Please copy manually.');
    }
  };

  const handleUnlock = () => {
    if (!checkoutReady) {
      setErrorMessage(
        'PayPal checkout URL not configured. Set NEXT_PUBLIC_PAYPAL_CHECKOUT_URL.',
      );
      return;
    }

    router.push(AppConfig.paypal_checkout_url).catch(() => {
      setErrorMessage('Redirect failed. Please retry checkout.');
    });
  };

  return (
    <SiteChrome
      description="Paste your chat and generate 3 replies with different tones."
      title="DryTextFix App"
    >
      <div className="mx-auto w-full max-w-screen-lg px-4 py-10">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-bold text-gray-900">
              Reply Generator
            </h1>

            <div className="flex items-center gap-3">
              {isPro ? (
                <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                  Pro Activated
                </span>
              ) : (
                <span className="text-sm font-semibold text-gray-700">
                  Free tries left: {freeTriesLeft}/{AppConfig.free_tries}
                </span>
              )}

              {!isPro && (
                <button
                  className="rounded-md border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  onClick={() => setIsPaywallOpen(true)}
                  type="button"
                >
                  Upgrade
                </button>
              )}
            </div>
          </div>

          <label
            className="mt-6 block text-sm font-semibold text-gray-900"
            htmlFor="chat_text"
          >
            Paste your chat
          </label>
          <textarea
            className="mt-2 min-h-[180px] w-full rounded-xl border border-gray-300 p-4 text-base text-gray-900 shadow-sm transition-colors duration-200 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            id="chat_text"
            maxLength={4000}
            onChange={(event) => setChatText(event.target.value)}
            placeholder="Paste your chat here... (e.g., she said 'haha' / 'lol' / 'ok')"
            value={chatText}
          />
          <p className="mt-2 text-sm text-gray-500">
            Don&apos;t paste sensitive info.
          </p>

          <div className="mt-6">
            <p className="text-sm font-semibold text-gray-900">Goal</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {goalOptions.map((option) => {
                const isSelected = option.value === goal;

                return (
                  <button
                    className={`rounded-xl border p-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                      isSelected
                        ? 'bg-primary-50 border-primary-500'
                        : 'border-gray-300 bg-white hover:border-primary-300'
                    }`}
                    key={option.value}
                    onClick={() => setGoal(option.value)}
                    type="button"
                  >
                    <p className="text-sm font-semibold text-gray-900">
                      {option.label}
                    </p>
                    <p className="mt-1 text-xs text-gray-600">{option.hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              className="rounded-md bg-primary-500 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:bg-primary-300"
              disabled={isLoading}
              onClick={handleGenerate}
              type="button"
            >
              {isLoading ? 'Thinking...' : 'Generate Replies'}
            </button>

            <Link
              className="text-sm font-semibold text-primary-700 hover:text-primary-800"
              href="/pricing"
            >
              View pricing
            </Link>
          </div>

          {errorMessage && (
            <div className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          {toastMessage && (
            <div className="bg-primary-50 mt-4 rounded-md border border-primary-200 px-4 py-3 text-sm font-semibold text-primary-700">
              {toastMessage}
            </div>
          )}
        </div>

        {replies && (
          <section className="mt-6 grid gap-4 md:grid-cols-3">
            {(
              Object.entries(replies) as Array<[keyof GeneratedReplies, string]>
            ).map(([tone, value]) => (
              <article
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                key={tone}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
                  {tone}
                </p>
                <p className="mt-2 min-h-[72px] text-gray-900">{value}</p>
                <button
                  className="mt-4 rounded-md border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 transition-colors duration-200 hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  onClick={() => handleCopy(value)}
                  type="button"
                >
                  Copy
                </button>
              </article>
            ))}
          </section>
        )}

        <p className="mt-6 text-xs text-gray-500">
          Generated replies are suggestions only. Use your own judgment before
          sending.
        </p>
      </div>

      <PaywallModal
        checkoutReady={checkoutReady}
        onClose={() => setIsPaywallOpen(false)}
        onUnlock={handleUnlock}
        open={isPaywallOpen}
      />
    </SiteChrome>
  );
};

export default AppPage;
