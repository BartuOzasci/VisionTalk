/**
 * ImageUploader.jsx — Görsel Yükleme Bileşeni
 *
 * Sürükle-bırak ve tıklama ile görsel yükleme destekler.
 * Yüklenen görselin önizlemesini gösterir ve "kaldır" aksiyonu sunar.
 * Drag-over durumunda gradient border animasyonu ile görsel geri bildirim sağlar.
 */

import { useState, useRef } from "react";

export default function ImageUploader({ onImageSelect, disabled }) {
  const [preview, setPreview] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef(null);

  /** Dosyayı doğrular, önizleme oluşturur ve parent'a bildirir. */
  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setPreview(URL.createObjectURL(file));
    onImageSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);
  const handleClick = () => inputRef.current?.click();
  const handleChange = (e) => handleFile(e.target.files[0]);

  /** Görseli temizler ve state'i sıfırlar. */
  const handleClear = (e) => {
    e.stopPropagation();
    setPreview(null);
    onImageSelect(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      onClick={!preview ? handleClick : undefined}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className="relative rounded-2xl p-px transition-all duration-300"
      style={{
        cursor: !preview ? "pointer" : "default",
        background: isDragOver
          ? "linear-gradient(135deg, var(--color-primary), var(--color-accent))"
          : "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(6,182,212,0.15), transparent)",
      }}
    >
      <div
        className={`
          rounded-2xl min-h-[240px] sm:min-h-[280px] flex flex-col items-center justify-center gap-3
          transition-all duration-300
          ${isDragOver ? "bg-indigo-500/[0.06]" : "bg-[var(--color-glass)]"}
          backdrop-blur-xl border border-white/[0.04]
        `}
      >
        {preview ? (
          <div
            className="w-full p-4 flex flex-col items-center gap-3"
            style={{ animation: "fade-in-up 0.4s ease-out" }}
          >
            <div className="relative group w-full">
              <img
                src={preview}
                alt="Yüklenen görsel"
                className="max-h-[300px] w-full object-contain rounded-xl"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <button
                  onClick={handleClear}
                  disabled={disabled}
                  className="opacity-0 group-hover:opacity-100 transition-all duration-200 px-4 py-2.5 rounded-xl text-sm font-medium bg-rose-500/90 text-white hover:bg-rose-500 backdrop-blur-sm active:scale-95"
                  style={{ opacity: disabled ? 0.4 : undefined }}
                >
                  ✕ Kaldır
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 p-6">
            {/* Upload ikonu */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                animation: "float 3s ease-in-out infinite",
              }}
            >
              📷
            </div>
            <div className="text-center">
              <p className="text-base font-semibold text-slate-200">
                Görsel Yükle
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Sürükle &amp; bırak veya tıklayın
              </p>
              <p className="text-[10px] text-slate-600 mt-2">
                JPG, PNG, WEBP desteklenir
              </p>
            </div>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
