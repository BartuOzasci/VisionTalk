# VisionTalk 🤖👁️

**BLIP tabanlı görsel analiz ve soru-cevap (VQA) web uygulaması.**

## Teknik Özet

VisionTalk, Salesforce'un BLIP (Bootstrapping Language-Image Pre-training) modellerini kullanarak görseller üzerinde otomatik açıklama üretimi (Image Captioning) ve görsel soru-cevap (Visual Question Answering) işlemleri gerçekleştiren full-stack bir web uygulamasıdır. Backend tarafında FastAPI ile sunulan RESTful API, yüklenen görselleri PyTorch tabanlı BLIP pipeline'ından geçirir; Türkçe soru desteği `deep-translator` kütüphanesi aracılığıyla sağlanır. Frontend tarafında React 19 ve Tailwind CSS 4 ile oluşturulan modern, responsive arayüz, kullanıcılara sürükle-bırak görsel yükleme ve gerçek zamanlı sohbet deneyimi sunar.

---

## Özellikler

- **Image Captioning** — Görseli otomatik olarak açıklar
- **Visual Question Answering (VQA)** — Görsel hakkında sorulan soruları yanıtlar
- **Türkçe Desteği** — `deep-translator` ile otomatik TR↔EN çeviri
- **Modern Arayüz** — Dark tema, glassmorphism, mesh-gradient arka plan
- **Responsive Tasarım** — Mobil, tablet ve masaüstü uyumlu
- **Dosya Doğrulama** — Yalnızca görsel dosyaları kabul edilir
- **Lazy Singleton Model Yükleme** — Model ilk istekte yüklenir, sonraki isteklerde önbellekten sunulur

## Teknoloji Yığını

| Alan         | Teknoloji                                |
| ------------ | ---------------------------------------- |
| **AI**       | Hugging Face Transformers, PyTorch, BLIP |
| **Backend**  | Python 3.11+, FastAPI, Uvicorn           |
| **Frontend** | React 19, Tailwind CSS 4, Vite 7         |
| **Çeviri**   | deep-translator (Google Translate API)   |

## Proje Yapısı

```
VisionTalk/
├── backend/
│   ├── main.py            # FastAPI uygulama giriş noktası
│   ├── service.py         # İş mantığı (inference + çeviri)
│   ├── model_loader.py    # BLIP model yöneticisi (lazy singleton)
│   └── requirements.txt   # Python bağımlılıkları
├── frontend/
│   ├── src/
│   │   ├── App.jsx                  # Ana bileşen
│   │   ├── index.css                # Tailwind + custom stiller
│   │   ├── components/
│   │   │   ├── ChatBox.jsx          # Sohbet arayüzü
│   │   │   ├── ImageUploader.jsx    # Görsel yükleme (drag & drop)
│   │   │   └── LoadingSpinner.jsx   # Yükleniyor göstergesi
│   │   └── services/
│   │       └── api.js               # Axios HTTP istemcisi
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Kurulum

### Backend

```bash
cd VisionTalk/backend

# Sanal ortam oluştur ve aktif et
python -m venv venv
.\venv\Scripts\activate        # Windows
# source venv/bin/activate     # macOS / Linux

# Bağımlılıkları kur
pip install -r requirements.txt

# Sunucuyu başlat
python -m uvicorn main:app --reload
```

> Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)

### Frontend

```bash
cd VisionTalk/frontend

# Bağımlılıkları kur
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

> Uygulama: [http://localhost:5173](http://localhost:5173)

## API Referansı

### `GET /`

Sağlık kontrolü endpoint'i.

### `POST /api/v1/analyze`

| Parametre  | Tip      | Zorunlu | Açıklama                                |
| ---------- | -------- | ------- | --------------------------------------- |
| `file`     | `Binary` | ✅      | Resim dosyası (jpg, png, webp)          |
| `question` | `String` | ❌      | Soru (boş bırakılırsa captioning yapar) |

**Başarılı Yanıt:**

```json
{
  "status": "success",
  "type": "VQA",
  "answer": "Bir kedi pencerenin önünde oturuyor."
}
```

**Hata Yanıtı (400):**

```json
{
  "detail": "Yalnızca resim dosyaları kabul edilir (jpg, png, webp vb.)."
}
```

## Lisans

Bu proje eğitim amaçlıdır.

---

<p align="center">
  <strong>VisionTalk</strong> &copy; 2025 — Powered by <em>BLIP</em> & <em>FastAPI</em>
</p>
