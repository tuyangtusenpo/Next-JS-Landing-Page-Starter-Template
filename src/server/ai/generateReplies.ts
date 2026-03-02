import { AIConfig, hasConfiguredModel } from '@/config/ai';
import { buildSystemPrompt, buildUserPrompt } from '@/config/prompt';
import type { GeneratedReplies, Goal } from '@/types/generate';

type OpenAIChatCompletion = {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
  };
};

const logDebug = (label: string, payload: unknown) => {
  if (!AIConfig.debugLog) {
    return;
  }

  // eslint-disable-next-line no-console
  console.info(`[ai-debug] ${label}`, payload);
};

const normalizeWhitespace = (value: string) =>
  value.replace(/\s+/g, ' ').trim();

const toStringValue = (value: unknown) =>
  typeof value === 'string' ? value : '';

const sanitizeReplyText = (value: string) => normalizeWhitespace(value);

const parseJsonBlock = (content: string) => {
  const withoutFence = content.replace(/```json|```/gi, '').trim();
  const firstBracket = withoutFence.indexOf('{');
  const lastBracket = withoutFence.lastIndexOf('}');

  if (firstBracket < 0 || lastBracket <= firstBracket) {
    return null;
  }

  const jsonChunk = withoutFence.slice(firstBracket, lastBracket + 1);

  try {
    return JSON.parse(jsonChunk) as Record<string, unknown>;
  } catch {
    return null;
  }
};

const sanitizeReplies = (
  payload: Record<string, unknown>,
): GeneratedReplies => ({
  playful:
    sanitizeReplyText(toStringValue(payload.playful)) ||
    'You made me curious. What part was actually fun for you?',
  confident:
    sanitizeReplyText(toStringValue(payload.confident)) ||
    'I can work with short replies. Give me one real detail though.',
  unexpected:
    sanitizeReplyText(toStringValue(payload.unexpected)) ||
    'Tiny challenge: answer this in five words. What is your mood now?',
});

const fetchFromOpenAICompatible = async (
  chatText: string,
  goal: Goal,
): Promise<GeneratedReplies> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AIConfig.timeoutMs);

  try {
    const requestBody: Record<string, unknown> = {
      model: AIConfig.model,
      temperature: AIConfig.temperature,
      max_tokens: AIConfig.maxTokens,
      messages: [
        {
          role: 'system',
          content: buildSystemPrompt(goal),
        },
        {
          role: 'user',
          content: buildUserPrompt(chatText),
        },
      ],
    };

    if (typeof AIConfig.topP === 'number') {
      requestBody.top_p = AIConfig.topP;
    }

    if (typeof AIConfig.doSample === 'boolean') {
      requestBody.do_sample = AIConfig.doSample;
    }

    if (AIConfig.thinkingType.length > 0) {
      requestBody.thinking = { type: AIConfig.thinkingType };
    }

    if (AIConfig.userId.length > 0) {
      requestBody.user_id = AIConfig.userId;
    }

    const response = await fetch(`${AIConfig.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${AIConfig.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });

    const payload = (await response.json()) as OpenAIChatCompletion;

    logDebug('request', {
      provider: AIConfig.provider,
      baseUrl: AIConfig.baseUrl,
      model: AIConfig.model,
      goal,
      status: response.status,
      doSample: AIConfig.doSample,
      thinkingType: AIConfig.thinkingType,
    });

    if (!response.ok) {
      throw new Error(payload.error?.message ?? 'AI request failed.');
    }

    const content = payload.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('AI returned an empty response.');
    }

    logDebug('raw-content', content);

    const parsed = parseJsonBlock(content);

    if (!parsed) {
      throw new Error('AI response was not valid JSON.');
    }

    const sanitized = sanitizeReplies(parsed);
    logDebug('sanitized-replies', sanitized);

    return sanitized;
  } finally {
    clearTimeout(timeout);
  }
};

const mockRepliesByGoal: Record<Goal, GeneratedReplies> = {
  reengage: {
    playful:
      'Maybe is dangerous territory. Is that a shy yes or a polite dodge?',
    confident:
      'Sounds like a soft yes to me. When are you actually free this week?',
    unexpected:
      'Let us settle this with a coin toss, coffee or your pick of spot.',
  },
  playful: {
    playful: 'You cannot drop a maybe and act mysterious, now I need details.',
    confident:
      'Fair enough, keep that energy and give me one real answer back.',
    unexpected:
      'Mini game, one honest answer from you and one from me right now.',
  },
  escalate: {
    playful:
      'We should test this vibe offline, coffee and one bad joke this week?',
    confident: 'I like this. Pick a day and let us make a quick coffee plan.',
    unexpected:
      'Plan upgrade, ten minute walk and coffee, low pressure and easy exit.',
  },
};

const generateMockReplies = (
  _chatText: string,
  goal: Goal,
): GeneratedReplies => {
  return mockRepliesByGoal[goal];
};

export const generateReplies = async (
  chatText: string,
  goal: Goal,
): Promise<GeneratedReplies> => {
  if (hasConfiguredModel()) {
    try {
      return await fetchFromOpenAICompatible(chatText, goal);
    } catch (error) {
      logDebug('fallback-to-mock', {
        reason: error instanceof Error ? error.message : 'unknown error',
      });
      return generateMockReplies(chatText, goal);
    }
  }

  logDebug('using-mock-provider', { goal });
  return generateMockReplies(chatText, goal);
};
