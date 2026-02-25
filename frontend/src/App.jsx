/**
 * App.jsx — VisionTalk Ana Bileşeni
 *
 * Uygulamanın kök bileşenidir. Görsel yükleme, sohbet ve analiz
 * durumlarını yönetir. Layout olarak responsive iki kolonlu grid
 * yapısı kullanır; mobilde tek kolon olarak akar.
 */

import { useState } from "react";
import ImageUploader from "./components/ImageUploader";
import ChatBox from "./components/ChatBox";
import { analyzeImage } from "./services/api";

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  /**
   * Kullanıcı mesajını işler ve backend'e gönderir.
   * @param {string} question - Kullanıcının sorusu (boşsa captioning).
   */
  const handleSend = async (question) => {
    if (!selectedFile) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "⚠️ Lütfen önce bir görsel yükleyin." },
      ]);
      return;
    }

    // Kullanıcı mesajını sohbete ekle
    setMessages((prev) => [
      ...prev,
      { role: "user", text: question || "📝 Görseli açıkla" },
    ]);

    setLoading(true);
    try {
      const result = await analyzeImage(selectedFile, question);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: result.answer, badge: result.type },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `❌ Hata: ${err.response?.data?.detail || err.message || "Bilinmeyen hata"}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ───────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[var(--color-surface)]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-40 blur-sm group-hover:opacity-60 transition-opacity" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-lg font-bold shadow-lg">
                👁️
              </div>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                VisionTalk
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                BLIP destekli görsel analiz &amp; soru-cevap
              </p>
            </div>
          </div>

          {/* Status badge */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="hidden sm:inline">API Bağlı</span>
          </div>
        </div>
      </header>

      {/* ── Main Content ─────────────────────────────────── */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6 h-full">
          {/* Sol panel — Görsel yükleme (2/5) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {/* Durum göstergesi */}
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full transition-colors"
                style={{
                  backgroundColor: selectedFile
                    ? "var(--color-success)"
                    : "var(--color-text-secondary)",
                }}
              />
              <span className="text-xs font-medium text-slate-400">
                {selectedFile ? "Görsel hazır" : "Görsel bekleniyor"}
              </span>
            </div>

            <ImageUploader onImageSelect={setSelectedFile} disabled={loading} />

            {/* Bilgi kartı */}
            <div className="rounded-xl p-4 bg-[var(--color-glass)] backdrop-blur-md border border-white/[0.06]">
              <p className="text-sm font-semibold text-slate-200 mb-2">
                💡 Nasıl kullanılır?
              </p>
              <ul className="space-y-1.5 text-xs text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-0.5">›</span>
                  Bir görsel yükleyin (sürükle-bırak veya tıklayın)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">›</span>
                  Soru sorun → <strong className="text-slate-300">
                    VQA
                  </strong>{" "}
                  modunda cevap alın
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">›</span>
                  "Açıkla" butonuna tıklayın →{" "}
                  <strong className="text-slate-300">Captioning</strong> modunda
                  açıklama alın
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">›</span>
                  Türkçe ve İngilizce desteklenir
                </li>
              </ul>
            </div>
          </div>

          {/* Sağ panel — Chat (3/5) */}
          <div className="lg:col-span-3 min-h-[500px] lg:min-h-0">
            <ChatBox
              onSend={handleSend}
              loading={loading}
              messages={messages}
            />
          </div>
        </div>
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] py-4 px-4 text-center text-xs text-slate-600">
        VisionTalk &copy; {new Date().getFullYear()} — Powered by{" "}
        <span className="text-indigo-400/80">BLIP</span> &amp;{" "}
        <span className="text-cyan-400/80">FastAPI</span>
      </footer>
    </div>
  );
}
