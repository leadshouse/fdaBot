"use client";
import { useState, useEffect, useRef } from "react";

// ------------------ Types ------------------
type Message = {
  text: string;
  sender: "user" | "bot";
};

// ------------------ Component ------------------
export default function Chatbot() {
  // --- State ---
  const [input, setInput] = useState(""); // user typing
  const [messages, setMessages] = useState<Message[]>([
    { text: "👋 Welcome! Start chatting below.", sender: "bot" }
  ]);

  // --- Refs ---
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // --- Effects ---
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // --- Handlers ---
  const handleSend = () => {
    const userText = input.trim();
    if (!userText) return;

    // Add user message
    setMessages(prev => [...prev, { text: userText, sender: "user" }]);

    // Simple rules + echo
    let reply = `You said: ${userText}`;
    const lower = userText.toLowerCase();
    if (lower === "hi") reply = "Hello 👋";
    else if (lower === "bye") reply = "Goodbye 👋";
    else if (lower.includes("help")) reply = "How can I help you? 🤔";

    // Add bot reply after delay
    setTimeout(() => {
      setMessages(prev => [...prev, { text: reply, sender: "bot" }]);
    }, 500);

    // Clear input
    setInput("");
  };

  // --- Render ---
  return (
    <div className="w-80 h-96 flex flex-col border rounded-2xl shadow-md bg-white">
      {/* Header */}
      <div className="p-3 bg-blue-600 text-white font-semibold rounded-t-2xl">
        Chatbot
      </div>

      {/* Messages */}
      <div className="flex-1 p-3 overflow-y-auto space-y-2">
        {messages.length === 0 ? (
          <p className="text-gray-400">No messages yet...</p>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-2 rounded-xl max-w-[80%] ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white self-end ml-auto"
                  : "bg-gray-200 text-black"
              }`}
            >
              {msg.text}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Footer */}
      <div className="p-3 border-t flex gap-2">
        <input
          type="text"
          aria-label="Type your message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="flex-1 border rounded-xl px-3 py-2 text-sm focus:outline-none text-gray-800 placeholder-gray-500"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!input.trim()}
          className={`px-4 py-2 rounded-xl text-white ${
            input.trim()
              ? "bg-blue-600"
              : "bg-blue-600/60 cursor-not-allowed"
          }`}
        >
          Send
        </button>
      </div>
    </div>
  );
}
