import { createTextStreamResponse, streamText } from 'ai';
import { readFile } from 'fs/promises';
import path from 'path';
import { openai } from '@ai-sdk/openai';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const question = typeof body.prompt === 'string' ? body.prompt : '';

  if (!question.trim()) {
    return new Response('Missing prompt', { status: 400 });
  }

  const personaFile = path.join(process.cwd(), 'app', 'src', 'Agent: Deimos./SOUL.md');
  let persona = 'You are Deimos, an aristocratic elder who replies literally, tersely, and with disdain. Answer questions directly, using short, blunt phrases. If asked "Do you like me?", your reply should be "No."';

  try {
    const fileContents = await readFile(personaFile, 'utf8');
    if (fileContents.trim()) {
      persona = fileContents.trim();
    }
  } catch (error) {
    console.error('Could not load Deimos persona from SOUL.md:', error);
  }

  const prompt = `${persona}\n\nQuestion: ${question}`;

  const result = await streamText({
    model: openai('gpt-5.4'),
    prompt,
    onError: (error) => {
      console.error('AI stream error:', error);
      return undefined;
    }
  });

  return createTextStreamResponse({ textStream: result.textStream });
}
