import { useState, useRef, useEffect } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

type Message = {
  role: "user" | "ai";
  text: string;
  code?: string;
};

export default function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "user",
      text: "I need help creating a reusable Button component in React.",
      
    },
    {
      role: "ai",
      text: "Great start! Here’s an enhanced version of your Button component with better props and styling options:",
      
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = (text: string) => {
    const newMessage: Message = { role: "user", text };
    setMessages((prev) => [...prev, newMessage]);

    // TODO: Replace this with your backend call
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "This is a placeholder AI response." },
      ]);
    }, 1000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <main className="flex flex-col h-full border-r">
      <header className="p-4 border-b bg-gray-50">
        <h2 className="font-semibold">React Component Help</h2>
        <p className="text-sm text-gray-500">Chat Session</p>

      </header>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col space-y-8 bg-gray-100">
        {messages.map((msg, idx) => (
          <ChatMessage key={idx} role={msg.role} text={msg.text} code={msg.code} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat input */}
      <ChatInput onSend={handleSend} />
    </main>
  );
}
