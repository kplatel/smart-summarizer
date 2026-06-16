'use client';

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  const [text, setText] = useState("");
  const { messages, sendMessage, status } = useChat();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;

    await sendMessage({ text });
    setText("");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight mb-8">
        Smart-Summarizer
      </h1>

      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Analyse de texte</CardTitle>
          </CardHeader>

          <CardContent>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Coller votre texte ici..."
            />
          </CardContent>

          <CardFooter>
            <Button
              className="w-full"
              type="submit"
              disabled={status === "streaming"}
            >
              {status === "streaming" ? "Analyse..." : "Analyser avec l'IA"}
            </Button>
          </CardFooter>
        </Card>
      </form>

      <div className="mt-8 w-full max-w-sm space-y-3">
        {messages.map((m) => (
          <div key={m.id} className="p-4 border rounded-lg bg-secondary">
            {m.parts
              .filter((part) => part.type === "text")
              .map((part, index) => (
                <p key={index}>{part.text}</p>
              ))}
          </div>
        ))}
      </div>
    </main>
  );
}