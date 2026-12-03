"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Sparkles, X, Send, MessageCircle, ArrowUpRight } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const QUICK_PROMPTS = [
  "Estimate for 3 BHK?",
  "Modular kitchen materials",
  "45-day process",
  "Cities you serve",
];

export default function AiConcierge() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm the DreamNest Wood AI Design Concierge. Ask me about 2 BHK / 3 BHK estimates, modular kitchens, our 45-day workflow, or booking a free consultation.",
    },
  ]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            data.reply ||
            "Please reach us on +91 9537272095 or info@dreamnestwood.com for immediate assistance.",
        },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "I couldn't connect right now—please message us on WhatsApp (+91 9537272095) or use the Contact page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="w-[340px] sm:w-[380px] rounded-[28px] bg-[#F8F6F2] border border-[#E7DCC8] shadow-[0_25px_80px_rgba(26,26,26,0.2)] overflow-hidden flex flex-col max-h-[540px]">
          {/* Header */}
          <div className="bg-[#1A1A1A] text-white px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C89B63]/20 border border-[#C89B63]/40 flex items-center justify-center">
                <Sparkles size={17} className="text-[#C89B63]" />
              </div>
              <div>
                <p className="text-sm font-bold tracking-wide">
                  DreamNest AI Concierge
                </p>
                <p className="text-[11px] text-[#E7DCC8]">
                  Instant Interior &amp; Estimate Guide
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Concierge"
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition"
            >
              <X size={17} />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 overflow-y-auto flex-1">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#1A1A1A] text-white"
                      : "bg-white border border-[#E7DCC8] text-[#1A1A1A]"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E7DCC8] rounded-2xl px-4 py-2.5 text-xs text-gray-500">
                  Thinking...
                </div>
              </div>
            )}

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="text-xs px-3 py-1.5 rounded-full bg-white border border-[#E7DCC8] text-[#1A1A1A] hover:border-[#C89B63] hover:text-[#C89B63] transition"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Handoff Bar */}
          <div className="px-4 py-2 bg-white/80 border-t border-[#E7DCC8] flex items-center justify-between gap-2 text-xs">
            <a
              href="https://wa.me/919537272095?text=Hello%20DreamNest%20Wood!%20I%20would%20like%20an%20interior%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#25D366] font-semibold hover:underline"
            >
              <MessageCircle size={14} />
              WhatsApp Studio
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1 text-[#C89B63] font-semibold hover:underline"
            >
              Book Consultation
              <ArrowUpRight size={13} />
            </Link>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#E7DCC8] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about kitchens, 3 BHK cost..."
              className="flex-1 h-10 px-4 rounded-full bg-[#F8F6F2] border border-[#E7DCC8] text-sm text-[#1A1A1A] outline-none focus:border-[#C89B63]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[#C89B63] text-white flex items-center justify-center hover:bg-[#1A1A1A] transition disabled:opacity-50"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#1A1A1A] text-white border border-[#C89B63]/40 shadow-[0_12px_35px_rgba(26,26,26,0.25)] hover:bg-[#C89B63] transition-all duration-300"
        >
          <Sparkles size={18} className="text-[#C89B63] group-hover:text-white" />
          <span className="text-sm font-semibold">AI Design Help</span>
        </button>
      )}
    </div>
  );
}
