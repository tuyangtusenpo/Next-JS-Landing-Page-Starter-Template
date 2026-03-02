import type { NextApiRequest, NextApiResponse } from 'next';

import { generateReplies } from '@/server/ai/generateReplies';
import type {
  GenerateRequestBody,
  GenerateResponseBody,
  Goal,
} from '@/types/generate';
import { isGoal } from '@/types/generate';

type ErrorResponseBody = {
  error: string;
};

const parseChatText = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';

const validateInput = (chatText: string, goal: unknown): goal is Goal => {
  if (chatText.length < 10 || chatText.length > 4000) {
    return false;
  }

  return isGoal(goal);
};

const handler = async (
  req: NextApiRequest,
  res: NextApiResponse<GenerateResponseBody | ErrorResponseBody>,
) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const body = req.body as Partial<GenerateRequestBody>;
  const chatText = parseChatText(body.chat_text);
  const { goal } = body;

  if (!validateInput(chatText, goal)) {
    return res.status(400).json({
      error: 'Invalid input. Keep chat text between 10 and 4000 chars.',
    });
  }

  try {
    const replies = await generateReplies(chatText, goal);
    return res.status(200).json({ replies });
  } catch {
    return res
      .status(500)
      .json({ error: 'Too many requests, try again in 10s.' });
  }
};

export default handler;
