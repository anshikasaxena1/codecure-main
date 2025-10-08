type ChatMessageProps = {
  role: "user" | "ai";
  text: string;
  code?: string;
};

export default function ChatMessage({ role, text, code }: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[70%] p-3 rounded-lg ${
          isUser ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"
        }`}
      >
        {/* Text message */}
        <p className="whitespace-pre-wrap">{text}</p>

        {/* Optional code block */}
        {code && (
          <pre className="mt-2 p-2 bg-gray-800 text-white rounded-md overflow-x-auto text-sm">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
