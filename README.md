# 🐞 Smart Insect Identifier & AI Insights

# LINK VIDEO: https://drive.google.com/file/d/1ZZiTRAuD0LkUjkKetIPK3EoIj5DGOKAQ/view?usp=sharing
Smart Insect Identifier & AI Insights adalah aplikasi berbasis Artificial Intelligence yang mampu mengidentifikasi spesies serangga dari gambar menggunakan Deep Learning serta menghasilkan informasi biologis secara otomatis menggunakan Gemini AI.

Proyek ini dikembangkan sebagai Final Project Machine Learning dengan mengintegrasikan Computer Vision, Deep Learning, REST API, dan Generative AI dalam satu sistem end-to-end.

---

## 🚀 Features

- 📷 Upload gambar serangga
- 🧠 Klasifikasi serangga menggunakan EfficientNet-B2
- 🎯 Menampilkan Top-3 Prediction beserta Confidence Score
- 🤖 AI Biological Insight menggunakan Gemini AI
- 🌐 REST API menggunakan FastAPI
- 💻 Frontend modern menggunakan Next.js + TypeScript
- ⚡ Real-time inference
- 📊 Visualisasi hasil prediksi

---

## 🏗️ System Architecture

```text
User
 │
 ▼
Frontend (Next.js)
 │
 ▼
FastAPI Backend
 │
 ▼
EfficientNet-B2 Model
 │
 ├── classes.json
 │
 ▼
Gemini AI
 │
 ▼
Prediction Result + AI Insight
```

---

## 📂 Project Structure

```text
Final-ML-Lab-2026
│
├── backend
│   ├── artifacts
│   │   ├── best_model.pth
│   │   ├── model_torchscript.pt
│   │   └── classes.json
│   │
│   ├── main.py
│   ├── ml_service.py
│   ├── gemini_service.py
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── app
│   ├── components
│   ├── public
│   └── package.json
│
├── Notebook.ipynb
├── 2379_TasyaMaulida_LaporanUASML.pdf
└── README.md
```

---

## 🧠 Machine Learning Model

### Model

- EfficientNet-B2
- Transfer Learning
- PyTorch

### Dataset

- Insect Classification Dataset
- 118 Classes
- 112,000+ Images

### Preprocessing

- Resize (224 × 224)
- ImageNet Normalization
- Data Augmentation
- SafeImageFolder (Corrupted Image Handling)

### Training Configuration

| Parameter | Value |
|------------|---------|
| Model | EfficientNet-B2 |
| Optimizer | AdamW |
| Loss Function | CrossEntropyLoss |
| Batch Size | 32 |
| Epoch | 20 |
| Early Stopping | Yes |

### Results

| Metric | Value |
|----------|---------|
| Validation Accuracy | 81.93% |
| Classes | 118 |
| Framework | PyTorch |

---

## 🤖 AI Biological Insight

Setelah model berhasil mengidentifikasi serangga, sistem akan mengirimkan hasil prediksi ke Gemini AI untuk menghasilkan:

- Scientific Name
- Common Name
- Species
- Genus
- Family
- Habitat
- Fun Facts

Contoh:

```text
Prediction:
Ladybug

Confidence:
88%

AI Insight:
Scientific Name: Coccinellidae
Habitat: Gardens, farms, forests
Fun Fact: Ladybugs are natural predators of aphids.
```

---

## ⚙️ Backend Setup

### 1. Masuk ke folder backend

```bash
cd backend
```

### 2. Install dependency

```bash
pip install -r requirements.txt
```

### 3. Buat file .env

```env
GEMINI_API_KEY=YOUR_API_KEY
```

### 4. Jalankan FastAPI

```bash
uvicorn main:app --reload
```

Swagger Documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 💻 Frontend Setup

### 1. Masuk ke folder frontend

```bash
cd frontend
```

### 2. Install dependency

```bash
npm install
```

### 3. Jalankan aplikasi

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

---

## 📡 API Endpoint

### Root

```http
GET /
```

Response:

```json
{
  "message": "Smart Insect Identifier API Running"
}
```

---

### Health Check

```http
GET /health
```

---

### Analyze Image

```http
POST /analyze
```

Request:

```multipart
file=image.jpg
```

Response:

```json
{
  "success": true,
  "top_prediction": "ladybug",
  "predictions": [
    {
      "class_name": "ladybug",
      "confidence": 88
    }
  ],
  "ai_insight": "..."
}
```

---

## 📸 Application Preview

### API Testing

FastAPI Swagger UI

### Web Application

- Upload Insect Image
- Top Prediction
- Confidence Score
- AI Biological Insight

---

## 🛠️ Technologies Used

### Machine Learning

- Python
- PyTorch
- TorchVision
- EfficientNet-B2

### Backend

- FastAPI
- Uvicorn
- Pydantic

### Frontend

- Next.js
- TypeScript
- Tailwind CSS

### AI Integration

- Gemini API

---

## 🎓 Final Project

Machine Learning Laboratory Final Project

**Title:**
Smart Insect Identifier & AI Insights

**Student:**
Tasya Maulida

**NIM:**
2379

---

## 📄 License

This project is developed for educational and academic purposes.
