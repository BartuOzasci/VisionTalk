/**
 * ChatBox.jsx — Sohbet Arayüzü Bileşeni
 *
 * Kullanıcı-asistan mesajlaşma panelini oluşturur. Mesaj girişi,
 * "Gönder" ve "Açıkla" butonlarını barındırır. Yeni mesaj geldiğinde
 * otomatik olarak en alta kayar.
 */

import { useState, useRef, useEffect } from "react";
import LoadingSpinner from "./LoadingSpinner";

export default function ChatBox({ onSend, loading, messages }) {
  const [question, setQuestion] = useState("");
  const messagesEndRef = useRef(null);

  /** Yeni mesaj geldiğinde otomatik scroll. */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /** Form gönderimini yakalar. */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    onSend(question.trim());
    setQuestion("");
  };

  return (
    <div className="flex flex-col h-full rounded-2xl bg-[var(--color-glass)] backdrop-blur-xl border border-white/[0.06] overflow-hidden">
      {/* Başlık */}
      <div className="px-5 py-4 flex items-center gap-3 border-b border-white/[0.06] bg-indigo-500/[0.03]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center text-base">
          💬
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-200">Sohbet</h3>
          <p className="text-[10px] text-slate-500">
            {messages.length > 0
              ? `${messages.length} mesaj`
              : "Henüz mesaj yok"}
          </p>
        </div>
      </div>

      {/* Mesajlar */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px] max-h-[480px]">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 border border-white/[0.06] flex items-center justify-center text-3xl mb-4">
              🤖
            </div>
            <p className="text-sm text-slate-400 max-w-[240px] leading-relaxed">
              Bir görsel yükleyin ve soru sorun veya otomatik açıklama alın.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className="flex"
            style={{
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              animation:
                msg.role === "user"
                  ? "slide-in-right 0.3s ease-out"
                  : "slide-in-left 0.3s ease-out",
            }}
          >
            <div
              className={`
                max-w-[85%] px-4 py-3 text-sm leading-relaxed
                ${
                  msg.role === "user"
                    ? "rounded-2xl rounded-br-md bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                    : "rounded-2xl rounded-bl-md bg-[var(--color-surface-light)] text-slate-200 border border-white/[0.06]"
                }
              `}
            >
              {msg.badge && (
                <span
                  className={`
                    inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2
                    ${
                      msg.badge === "VQA"
                        ? "bg-cyan-500/15 text-cyan-400"
                        : "bg-emerald-500/15 text-emerald-400"
                    }
                  `}
                >
                  {msg.badge}
                </span>
              )}
              <p>{msg.text}</p>
            </div>
          </div>
        ))}

        {loading && <LoadingSpinner />}
        <div ref={messagesEndRef} />
      </div>

      {/* Girdi alanı */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 p-3 sm:p-4 border-t border-white/[0.06] bg-[var(--color-surface)]/40"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Görselle ilgili bir soru sorun..."
          disabled={loading}
          className="flex-1 px-4 py-2.5 rounded-xl text-sm bg-[var(--color-surface-light)] text-slate-200 border border-white/[0.06] placeholder-slate-500 outline-none transition-all duration-200 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20"
        />

        <button
          type="submit"
          disabled={loading}
          className="px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
        >
          Gönder
        </button>

        <button
          type="button"
          onClick={() => onSend("")}
          disabled={loading}
          className="px-3 sm:px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-95 disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap"
          title="Görseli otomatik olarak açıkla"
        >
          📝 <span className="hidden sm:inline">Açıkla</span>
        </button>
      </form>
    </div>
  );
}
