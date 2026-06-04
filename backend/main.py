from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ml_service import InsectClassifier
from gemini_service import GeminiExpert
from dotenv import load_dotenv
import os

# =========================
# LOAD ENV
# =========================

load_dotenv()

# =========================
# FASTAPI APP
# =========================

app = FastAPI(
    title="Smart Insect Identifier & AI Insights"
)

# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# LOAD MODEL
# =========================

classifier = InsectClassifier(
    model_path="artifacts/best_model.pth",
    classes_path="artifacts/classes.json"
)

# =========================
# LOAD GEMINI
# =========================

gemini_expert = GeminiExpert(
    api_key=os.getenv("GEMINI_API_KEY")
)

# =========================
# ROOT ENDPOINT
# =========================

@app.get("/")
async def root():

    return {
        "message": "Smart Insect Identifier API Running"
    }

# =========================
# ANALYZE IMAGE
# =========================

@app.post("/analyze")
async def analyze_image(
    file: UploadFile = File(...)
):

    # Validasi file gambar
    if not file.content_type.startswith("image/"):

        raise HTTPException(
            status_code=400,
            detail="File harus berupa gambar"
        )

    try:

        # Baca file
        image_bytes = await file.read()

        # Prediksi model
        predictions = classifier.predict(
            image_bytes
        )

        # Prediksi terbaik
        top_prediction = predictions[0]["class_name"]

        # Gemini Insight
        try:

            ai_insight = gemini_expert.get_insect_info(
                top_prediction
            )

        except Exception as gemini_error:

            print(
                f"Gemini Error: {gemini_error}"
            )

            ai_insight = (
                f"Sistem berhasil mengidentifikasi serangga ini sebagai "
                f"{top_prediction}.\n\n"
                f"Namun layanan Gemini sedang tidak tersedia "
                f"(High Demand / Rate Limit).\n\n"
                f"Silakan coba lagi beberapa saat."
            )

        return {
            "success": True,
            "top_prediction": top_prediction,
            "predictions": predictions,
            "ai_insight": ai_insight
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

# =========================
# HEALTH CHECK
# =========================

@app.get("/health")
async def health_check():

    return {
        "status": "healthy"
    }