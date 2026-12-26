
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from io import BytesIO

from app.image_utils import get_image_details
from app.clothing_detector import detect_dominant_colors, get_color_name
from app.recommendation_engine import generate_recommendations

app = FastAPI(
    title="StyleSense AI",
    description="AI-powered fashion recommendation service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://style-sense-ai-lyart.vercel.app"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "StyleSense AI ML Service is running successfully!"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "fashionclip": "experimental in Google Colab",
        "recommendation_engine": "active"
    }


@app.post("/upload-outfit")
async def upload_outfit(
    file: UploadFile = File(...),
    occasion: str = Form("Casual"),
    style: str = Form("Minimal"),
    season: str = Form("All season")
):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    image_data = await file.read(5 * 1024 * 1024 + 1)

    if not image_data:
        raise HTTPException(
            status_code=400,
            detail="Image is empty."
        )

    if len(image_data) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="Image size must be under 5 MB."
        )

    try:
        image = Image.open(BytesIO(image_data))
        image.verify()

        image_details = get_image_details(image_data)
        dominant_colors = detect_dominant_colors(image_data)

        for color in dominant_colors:
            color["name"] = get_color_name(color["rgb"])

        recommendations = generate_recommendations(
            occasion,
            style,
            season,
            dominant_colors
        )

        return {
            "message": "Outfit image processed successfully!",
            "filename": file.filename,
            "size": len(image_data),
            "image_details": image_details,
            "dominant_colors": dominant_colors,
            "user_preferences": {
                "occasion": occasion,
                "style": style,
                "season": season
            },
            "recommendations": recommendations,
            "fashion_analysis": {
                "status": "not_integrated",
                "message": "FashionCLIP is currently experimental in Google Colab."
            }
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid image."
        )
