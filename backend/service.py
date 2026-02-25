"""
service.py — İş Mantığı Katmanı (Inference + Çeviri)

Bu modül, API katmanından gelen görsel verilerini alır, uygun BLIP modeline
iletir ve elde edilen İngilizce sonuçları ``deep-translator`` aracılığıyla
Türkçe'ye çevirir. İki ana işlem desteklenir:

- **Captioning**: Soru verilmediğinde görsel otomatik olarak açıklanır.
- **VQA (Visual Question Answering)**: Soru verildiğinde, soru İngilizce'ye
  çevrilir, model ile yanıtlanır ve sonuç Türkçe'ye geri çevrilir.

Çeviri sırasında oluşabilecek hatalar sessizce yakalanır; orijinal metin
korunur.
"""

from __future__ import annotations

import io

import torch
from PIL import Image
from deep_translator import GoogleTranslator

from model_loader import DEVICE, get_caption_model, get_vqa_model


# ── Çeviri Yardımcıları ──────────────────────────────────────

def _translate_to_english(text: str) -> str:
    """
    Verilen metni otomatik dil algılama ile İngilizce'ye çevirir.

    Args:
        text: Çevrilecek metin (herhangi bir dilde).

    Returns:
        str: İngilizce metin. Çeviri başarısız olursa orijinal metin döner.
    """
    try:
        translated = GoogleTranslator(source="auto", target="en").translate(text)
        return translated or text
    except Exception:
        return text


def _translate_to_turkish(text: str) -> str:
    """
    Verilen metni otomatik dil algılama ile Türkçe'ye çevirir.

    Args:
        text: Çevrilecek metin (herhangi bir dilde).

    Returns:
        str: Türkçe metin. Çeviri başarısız olursa orijinal metin döner.
    """
    try:
        translated = GoogleTranslator(source="auto", target="tr").translate(text)
        return translated or text
    except Exception:
        return text


# ── Ana Analiz Fonksiyonu ─────────────────────────────────────

def analyze_image(image_bytes: bytes, question: str | None = None) -> dict:
    """
    Görseli analiz eder ve uygun modda (Captioning / VQA) sonuç üretir.

    İşlem akışı:
        1. Byte verisi → PIL Image dönüşümü (RGB).
        2. ``question`` doluysa → VQA; boşsa → Captioning.
        3. Model çıktısı İngilizce → Türkçe'ye çevrilir.

    Args:
        image_bytes: Yüklenen resmin ham byte verisi.
        question: Opsiyonel soru metni (Türkçe veya İngilizce).

    Returns:
        dict: ``{"status": "success", "type": "VQA|Captioning", "answer": "..."}``
    """
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    if question and question.strip():
        # ── VQA modu ──────────────────────────────────────────
        english_question = _translate_to_english(question.strip())

        processor, model = get_vqa_model()
        inputs = processor(image, english_question, return_tensors="pt").to(DEVICE)

        with torch.no_grad():
            output = model.generate(**inputs, max_new_tokens=50)

        english_answer = processor.decode(output[0], skip_special_tokens=True)
        turkish_answer = _translate_to_turkish(english_answer)

        return {
            "status": "success",
            "type": "VQA",
            "answer": turkish_answer,
        }

    # ── Captioning modu ───────────────────────────────────────
    processor, model = get_caption_model()
    inputs = processor(image, return_tensors="pt").to(DEVICE)

    with torch.no_grad():
        output = model.generate(**inputs, max_new_tokens=80)

    english_caption = processor.decode(output[0], skip_special_tokens=True)
    turkish_caption = _translate_to_turkish(english_caption)

    return {
        "status": "success",
        "type": "Captioning",
        "answer": turkish_caption,
    }
