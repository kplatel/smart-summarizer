'use client';
import { useChat } from "@ai-sdk/react" // Import essentiel pour l'IA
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
  // On récupère les outils de l'IA
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight mb-8">
        Smart-Summarizer
      </h1>

      {/* On utilise un formulaire ici */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Analyse de texte</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea 
              value={input}
              onChange={handleInputChange}
              placeholder="Coller votre texte ici..." 
            />
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading ? "Analyse..." : "Analyser avec l'IA"}
            </Button>
          </CardFooter>
        </Card>
      </form>

      {/* Affichage du résultat en dessous */}
      <div className="mt-8 w-full max-w-sm">
        {messages.map((m) => (
          <div key={m.id} className="p-4 border rounded-lg bg-secondary">
            {m.content}
          </div>
        ))}
      </div>
    </main>
  );
}