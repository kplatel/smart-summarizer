import { createGroq } from '@ai-sdk/groq';
import {
  streamText,
  convertToModelMessages,
} from 'ai';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: groq('llama-3.3-70b-versatile'),
    system:
      "Tu es un expert en synthèse de documents. Ton but est de résumer les textes fournis par l'utilisateur en points clés concis.",
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}