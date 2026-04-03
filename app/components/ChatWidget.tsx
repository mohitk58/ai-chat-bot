"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Bot, X, MessageCircleHeart, User } from "lucide-react";
import { sendMessage } from "../services/api";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const chatRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat, loading]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (chatRef.current && !chatRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", text: message };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const data = await sendMessage(message);

      const botMsg = { role: "bot", text: data.reply };
      setChat((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      setChat((prev) => [
        ...prev,
        { role: "bot", text: "Something went wrong" },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={`fixed bottom-6 right-6 bg-pink-600 text-white p-4 rounded-full shadow-lg transition-transform duration-300 cursor-pointer ${
          open ? "rotate-90 scale-110" : "rotate-0"
        }`}
      >
        {open ? <X /> : <Bot />}
      </button>

      <div
        ref={chatRef}
        className={`fixed bottom-24 right-6 w-80 h-125 bg-gray-900/90 backdrop-blur-lg text-white rounded-2xl shadow-2xl flex flex-col transform transition-all duration-300 origin-bottom-right
        ${
          open
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-90 opacity-0 translate-y-5 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="bg-pink-600 p-3 flex justify-between items-center rounded-t-2xl">
          <h2 className="font-semibold flex items-center gap-1">
            <MessageCircleHeart /> AI Chatbot
          </h2>
          <button
            onClick={() => setOpen(false)}
            className="transition-transform duration-300 hover:rotate-90"
          >
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-3 overflow-y-auto space-y-5">
          {chat.length === 0 && !loading && (
            <div className="text-gray-400 text-sm text-center mt-5">
              Start the conversation!
            </div>
          )}
          {chat.map((msg, i) => (
            <div
              key={i * 5}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "bot" && (
                <div className="w-9 h-9 min-w-9 flex items-center justify-center rounded-full">
                  <Bot size={20} />
                </div>
              )}
              <div
                className={`relative px-4 py-2 text-sm max-w-max wrap-break-word shadow-md
      ${
        msg.role === "user"
          ? "bg-pink-600 text-white rounded-3xl rounded-tr-sm"
          : "bg-gray-700 text-white rounded-3xl rounded-tl-sm"
      }`}
              >
                {msg.text}
              </div>
              {msg.role === "user" && (
                <div className="w-9 h-9 min-w-9 flex items-center justify-center rounded-full">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="text-gray-400 text-sm animate-pulse">
              Thinking...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-700 flex gap-2">
          <input
            id="message"
            className="flex-1 bg-gray-800 p-4 rounded-lg outline-none text-sm"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={loading || !message.trim()}
            className={`${loading || !message.trim() ? "bg-gray-600" : "bg-pink-600"} p-2 w-12 h-12 flex items-center justify-center rounded-lg transition-transform duration-200`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </>
  );
}
