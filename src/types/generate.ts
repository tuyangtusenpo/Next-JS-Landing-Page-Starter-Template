export const GOALS = ['reengage', 'playful', 'escalate'] as const;

export type Goal = (typeof GOALS)[number];

export const REPLY_TONES = ['playful', 'confident', 'unexpected'] as const;

export type ReplyTone = (typeof REPLY_TONES)[number];

export type GeneratedReplies = Record<ReplyTone, string>;

export type GenerateRequestBody = {
  chat_text: string;
  goal: Goal;
};

export type GenerateResponseBody = {
  replies: GeneratedReplies;
};

export const isGoal = (value: unknown): value is Goal =>
  typeof value === 'string' && GOALS.includes(value as Goal);
