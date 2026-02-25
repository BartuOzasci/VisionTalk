/**
 * api.js — Backend İletişim Servisi
 *
 * Axios ile FastAPI backend'ine istek gönderir.
 * Görseli ve opsiyonel soruyu multipart/form-data formatında iletir.
 */

import axios from "axios";

/** Backend API adresi */
const API_BASE = "http://localhost:8000";

/**
 * Görseli backend'e gönderir ve analiz sonucunu döndürür.
 *
 * @param {File} file - Yüklenen resim dosyası.
 * @param {string} question - Opsiyonel soru metni.
 * @returns {Promise<{status: string, type: string, answer: string}>} Analiz sonucu.
 */
export async function analyzeImage(file, question = "") {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("question", question);

  const response = await axios.post(`${API_BASE}/api/v1/analyze`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
}
