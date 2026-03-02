export const AI_PROVIDERS = ['mock', 'openai_compatible'] as const;

export type AIProvider = (typeof AI_PROVIDERS)[number];

const parseProvider = (providerValue: string | undefined): AIProvider => {
  if (!providerValue) {
    return 'mock';
  }

  if (providerValue === 'openai_compatible') {
    return 'openai_compatible';
  }

  return 'mock';
};

const parseOptionalNumber = (value: string | undefined) => {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return undefined;
  }

  return parsed;
};

const parseOptionalBoolean = (value: string | undefined) => {
  if (!value) {
    return undefined;
  }

  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  return undefined;
};

export const AIConfig = {
  provider: parseProvider(process.env.AI_PROVIDER),
  model: process.env.AI_MODEL ?? '',
  baseUrl: process.env.AI_BASE_URL ?? 'https://api.openai.com/v1',
  apiKey: process.env.AI_API_KEY ?? '',
  debugLog: parseOptionalBoolean(process.env.AI_DEBUG_LOG) ?? false,
  timeoutMs: Number(process.env.AI_TIMEOUT_MS ?? '6000'),
  temperature: Number(process.env.AI_TEMPERATURE ?? '0.8'),
  topP: parseOptionalNumber(process.env.AI_TOP_P),
  maxTokens: Number(process.env.AI_MAX_TOKENS ?? '180'),
  doSample: parseOptionalBoolean(process.env.AI_DO_SAMPLE),
  thinkingType: process.env.AI_THINKING_TYPE ?? '',
  userId: process.env.AI_USER_ID ?? '',
};

export const hasConfiguredModel = () =>
  AIConfig.provider === 'openai_compatible' &&
  AIConfig.model.length > 0 &&
  AIConfig.apiKey.length > 0;
