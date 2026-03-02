const parsePositiveInt = (value: string | undefined, fallback: number) => {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);

  if (Number.isNaN(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
};

export const AppConfig = {
  site_name: 'DryTextFix',
  title: 'Fix Her Dry Texts In Seconds',
  description:
    'Paste your chat and get 3 ready-to-send replies in different styles.',
  locale: 'en',
  free_tries: parsePositiveInt(process.env.NEXT_PUBLIC_FREE_TRIES, 3),
  pro_price_label: '$9.99 one-time (Early access)',
  pro_price: 9.99,
  paypal_checkout_url: process.env.NEXT_PUBLIC_PAYPAL_CHECKOUT_URL ?? '',
  support_email: 'support@drytextfix.com',
};
