"""
model_loader.py — BLIP Model Yöneticisi

"Lazy Singleton" deseni ile Hugging Face BLIP modellerini yükler ve
bellek içinde önbelleğe alır. Bu sayede her istek için model yeniden
yüklenmez; ilk çağrıda ağırlıklar indirilir/yüklenir, sonraki
çağrılarda doğrudan önbellekteki nesneler kullanılır.

Desteklenen modeller:
    - **Captioning**: ``Salesforce/blip-image-captioning-base``
    - **VQA**: ``Salesforce/blip-vqa-base``

Kullanılabilir cihaz (GPU varsa CUDA, yoksa CPU) otomatik algılanır.
"""

from __future__ import annotations

import torch
from transformers import (
    BlipForConditionalGeneration,
    BlipForQuestionAnswering,
    BlipProcessor,
)

# ── Sabitler ──────────────────────────────────────────────────
CAPTION_MODEL_ID = "Salesforce/blip-image-captioning-base"
VQA_MODEL_ID = "Salesforce/blip-vqa-base"
DEVICE: str = "cuda" if torch.cuda.is_available() else "cpu"

# ── Önbellek (Singleton) ─────────────────────────────────────
_caption_processor: BlipProcessor | None = None
_caption_model: BlipForConditionalGeneration | None = None
_vqa_processor: BlipProcessor | None = None
_vqa_model: BlipForQuestionAnswering | None = None


def get_caption_model() -> tuple[BlipProcessor, BlipForConditionalGeneration]:
    """
    Captioning (görsel açıklama) modelini döndürür.

    İlk çağrıda Hugging Face Hub'dan indirir ve belleğe yükler.
    Sonraki çağrılarda önbellekteki nesneyi döndürür.

    Returns:
        tuple: (processor, model) çifti.
    """
    global _caption_processor, _caption_model

    if _caption_processor is None or _caption_model is None:
        print(f"📥 Captioning modeli yükleniyor ({CAPTION_MODEL_ID})...")
        _caption_processor = BlipProcessor.from_pretrained(CAPTION_MODEL_ID)
        _caption_model = BlipForConditionalGeneration.from_pretrained(
            CAPTION_MODEL_ID
        ).to(DEVICE)
        _caption_model.eval()
        print("✅ Captioning modeli hazır.")

    return _caption_processor, _caption_model


def get_vqa_model() -> tuple[BlipProcessor, BlipForQuestionAnswering]:
    """
    VQA (Görsel Soru-Cevap) modelini döndürür.

    İlk çağrıda Hugging Face Hub'dan indirir ve belleğe yükler.
    Sonraki çağrılarda önbellekteki nesneyi döndürür.

    Returns:
        tuple: (processor, model) çifti.
    """
    global _vqa_processor, _vqa_model

    if _vqa_processor is None or _vqa_model is None:
        print(f"📥 VQA modeli yükleniyor ({VQA_MODEL_ID})...")
        _vqa_processor = BlipProcessor.from_pretrained(VQA_MODEL_ID)
        _vqa_model = BlipForQuestionAnswering.from_pretrained(
            VQA_MODEL_ID
        ).to(DEVICE)
        _vqa_model.eval()
        print("✅ VQA modeli hazır.")

    return _vqa_processor, _vqa_model
