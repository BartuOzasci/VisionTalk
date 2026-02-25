"""
main.py — VisionTalk FastAPI Uygulaması

Bu modül, VisionTalk projesinin ana giriş noktasıdır. FastAPI framework'ü
üzerinde çalışan RESTful API sunucusunu yapılandırır. CORS middleware ile
frontend-backend iletişimini güvenli biçimde sağlar ve gelen HTTP isteklerini
ilgili servis katmanına yönlendirir.

Kullanım:
    uvicorn main:app --reload

Swagger UI:
    http://localhost:8000/docs
"""

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from service import analyze_image

# ── Uygulama Tanımı ──────────────────────────────────────────
app = FastAPI(
    title="VisionTalk API",
    description=(
        "BLIP tabanlı görsel analiz ve soru-cevap (Captioning + VQA) API'si. "
        "Yüklenen görseller üzerinde otomatik açıklama üretir veya Türkçe/İngilizce "
        "sorulara görsel bağlamında yanıt verir."
    ),
    version="1.0.0",
    contact={"name": "Bartu Özaşçı", "url": "https://github.com/BartuOzasci"},
)

# ── CORS Ayarları ─────────────────────────────────────────────
# Geliştirme ortamında frontend origin'lerine izin verilir.
# Prodüksiyonda bu liste kısıtlanmalıdır.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Sağlık Kontrolü ──────────────────────────────────────────
@app.get("/", tags=["Sistem"])
async def health_check() -> dict:
    """API'nin ayakta olup olmadığını kontrol eden basit sağlık uç noktası."""
    return {"status": "ok", "message": "VisionTalk API çalışıyor 🚀"}


# ── Görsel Analiz Endpoint'i ──────────────────────────────────
@app.post("/api/v1/analyze", tags=["Analiz"])
async def analyze(
    file: UploadFile = File(..., description="Analiz edilecek resim dosyası (jpg, png, webp)"),
    question: str = Form(default="", description="Görsel hakkında sorulacak soru (opsiyonel)"),
) -> dict:
    """
    Yüklenen görseli analiz eder.

    İki çalışma modu vardır:
    - **Captioning**: ``question`` boş bırakıldığında görsel otomatik olarak
      açıklanır ve Türkçe'ye çevrilir.
    - **VQA (Visual Question Answering)**: ``question`` doldurulduğunda soru
      İngilizce'ye çevrilir, BLIP modeli ile yanıtlanır ve sonuç Türkçe'ye
      geri çevrilir.

    Args:
        file: Yüklenen resim dosyası (binary).
        question: Opsiyonel soru metni.

    Returns:
        dict: ``{status, type, answer}`` formatında JSON yanıt.

    Raises:
        HTTPException: Geçersiz dosya türü veya işleme hatası durumunda.
    """
    # Dosya türü doğrulama
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Yalnızca resim dosyaları kabul edilir (jpg, png, webp vb.).",
        )

    image_bytes = await file.read()
    result = analyze_image(image_bytes, question if question else None)
    return result
