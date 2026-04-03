import { Bot } from "lucide-react";

export default function Home() {
  return (
    <main className="flex items-center justify-center h-screen">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        AI Chatbot <Bot color="pink" size={50} />
      </h1>
    </main>
  );
}
