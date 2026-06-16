'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import type { UIMessage } from 'ai';

import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function Home() {
  const { messages, sendMessage, status } = useChat();

  const [input, setInput] = useState('');

  const isLoading =
    status === 'submitted' ||
    status === 'streaming';

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!input.trim()) return;

    await sendMessage({
      text: input,
    });

    setInput('');
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <h1 className="mb-8 text-4xl font-extrabold">
        Smart-Summarizer
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm"
      >
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Analyse</CardTitle>
          </CardHeader>

          <CardContent>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Collez votre texte ici..."
            />
          </CardContent>

          <CardFooter>
            <Button
              className="w-full"
              type="submit"
              disabled={isLoading}
            >
              {isLoading
                ? 'Analyse...'
                : 'Analyser'}
            </Button>
          </CardFooter>
        </Card>
      </form>

      <div className="mt-8 w-full max-w-sm">
        {messages.map((message: UIMessage) => (
          <div
            key={message.id}
            className="mt-2 rounded-lg border bg-secondary p-4"
          >
            {message.parts.map((part, index) => {
              if (part.type === 'text') {
                return (
                  <p key={index}>
                    {part.text}
                  </p>
                );
              }

              return null;
            })}
          </div>
        ))}
      </div>
    </main>
  );
}