"use client";
import { useState, useRef, useEffect } from "react";
import { personalInfo } from "@/lib/data";
import clsx from "clsx";

const suggestedQuestions = [
  "What are your skills?",
  "Show me your projects",
  "Are you available for hire?",
  "How to contact you?",
];

const botName = personalInfo.name.split(" ")[0] + " AI";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hey there! 👋 I'm ${botName}. Ask me anything about ${personalInfo.name.split(" ")[0]}'s skills, projects, or how to hire them!`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasNotification, setHasNotification] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setHasNotification(false);
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  }, [isOpen]);

  const sendMessage = async (text) => {
    const userMessage = (text || input).trim();
    if (!userMessage || loading) return;
    setInput("");
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { role: "user", content: userMessage, time: now }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, {
        role: "assistant",
        content: data.reply || "I'm not sure about that. Try asking about skills or projects!",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    } catch {
      setMessages((prev) => [...prev, {
        role: "assistant",
        content: "Sorry, having trouble connecting. Please use the contact form instead!",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Chat window — properly anchored bottom-right */}
      <div
        className={clsx(
          "fixed z-50 transition-all duration-300",
          // "bottom-[88px] right-6",
          // "w-[calc(100vw-48px)] sm:w-[360px] max-w-[360px]",
          "bottom-24 right-6",
          "w-[340px] max-w-[calc(100vw-32px)]",
          isOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none translate-y-4"
        )}
        style={{ transformOrigin: "bottom right" }}
      >
        <div className={clsx(
          "rounded-2xl overflow-hidden flex flex-col",
          "bg-light-card dark:bg-dark-card",
          "border border-light-border dark:border-dark-border",
          "shadow-chat-light dark:shadow-chat-dark",
          isOpen && "animate-slide-up"
        )} 
        // style={{ height: "480px" }}
        style={{ height: "min(480px, calc(100vh - 120px))" }}
        >

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary/8 to-accent/8 dark:from-primary/15 dark:to-accent/15 border-b border-light-border dark:border-dark-border flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold font-display text-xs flex-shrink-0">
                AI
              </div>
              <div>
                <div className="text-sm font-display font-semibold text-light-heading dark:text-dark-heading">{botName}</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs text-light-muted dark:text-dark-muted">Always online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-lg bg-light-bg2 dark:bg-dark-bg2 hover:bg-light-border dark:hover:bg-dark-border flex items-center justify-center text-light-muted dark:text-dark-muted transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={clsx("flex gap-2", msg.role === "user" ? "flex-row-reverse" : "flex-row")}>
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold mt-0.5">
                    AI
                  </div>
                )}
                <div className={clsx(
                  "max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-gradient-to-br from-primary to-accent text-white rounded-tr-sm shadow-btn-light dark:shadow-btn-dark"
                    : "bg-light-bg2 dark:bg-dark-bg2 text-light-body dark:text-dark-body border border-light-border dark:border-dark-border rounded-tl-sm"
                )}>
                  {msg.content}
                  <div className={clsx("text-[10px] mt-1 opacity-60", msg.role === "user" ? "text-right text-white/80" : "text-left text-light-muted dark:text-dark-muted")}>
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">AI</div>
                <div className="bg-light-bg2 dark:bg-dark-bg2 border border-light-border dark:border-dark-border px-4 py-3 rounded-2xl rounded-tl-sm">
                  <div className="flex gap-1 items-center">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="w-2 h-2 rounded-full bg-primary dark:bg-primary-dark animate-bounce" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-primary/8 dark:bg-primary/10 border border-primary/20 text-primary dark:text-primary-dark hover:bg-primary/15 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-light-border dark:border-dark-border flex-shrink-0">
            <div className="flex gap-2 items-end">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Ask me anything..."
                rows={1}
                className="flex-1 input-field rounded-xl px-3.5 py-2.5 text-sm resize-none focus:outline-none"
                style={{ minHeight: "40px", maxHeight: "80px" }}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-xl btn-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 !text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button — fixed bottom-right */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open AI chat"}
        className={clsx(
          "fixed bottom-6 right-6 z-50",
          "w-14 h-14 rounded-2xl",
          "btn-primary !text-white",
          "flex items-center justify-center",
          "shadow-btn-light dark:shadow-btn-dark",
          "hover:scale-110 transition-all duration-300",
          isOpen && "rotate-0"
        )}
      >
        <span className="relative flex items-center justify-center">
          {/* Chat icon */}
          <svg
            className={clsx("w-6 h-6 absolute transition-all duration-300", isOpen ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100")}
            fill="currentColor" viewBox="0 0 24 24"
          >
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
          </svg>
          {/* Close icon */}
          <svg
            className={clsx("w-6 h-6 absolute transition-all duration-300", isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50")}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
          {/* Notification dot */}
          {hasNotification && !isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 border-2 border-white dark:border-dark-bg animate-pulse" />
          )}
        </span>
      </button>
    </>
  );
}
