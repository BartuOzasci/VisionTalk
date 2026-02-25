/**
 * LoadingSpinner.jsx — Yükleniyor Göstergesi
 *
 * Çift halkalı dönen animasyon ve nabız efekti içerir.
 * Analiz devam ederken kullanıcıya görsel geri bildirim sağlar.
 */

export default function LoadingSpinner({ message = "Analiz ediliyor..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-6"
      style={{ animation: "fade-in-up 0.3s ease-out" }}
    >
      <div className="relative w-12 h-12">
        {/* Dış halka */}
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "var(--color-primary)",
            borderRightColor: "var(--color-accent)",
            animation: "spin-slow 0.8s linear infinite",
          }}
        />
        {/* İç halka */}
        <div
          className="absolute inset-2 rounded-full border-2 border-transparent"
          style={{
            borderBottomColor: "var(--color-primary-light)",
            borderLeftColor: "var(--color-accent-light)",
            animation: "spin-slow 1.2s linear infinite reverse",
          }}
        />
        {/* Merkez nokta */}
        <div
          className="absolute inset-4 rounded-full"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
            animation: "pulse-glow 2s ease-in-out infinite",
          }}
        />
      </div>
      <p className="text-xs text-slate-500">{message}</p>
    </div>
  );
}
