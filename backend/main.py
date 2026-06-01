import json
import traceback
from pathlib import Path
from typing import Any
from io import BytesIO

import numpy as np
import tensorflow as tf
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image


BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "active_model"
DATA_DIR = BASE_DIR / "data"

MODEL_CANDIDATES = [
    MODEL_DIR / "modelo_minerales_v2_8_clases.keras",
    MODEL_DIR / "modelo_minerales_v2_8_clases.h5",
    MODEL_DIR / "modelo_minerales_v1_finetuned.keras",
    MODEL_DIR / "modelo_minerales_v1_finetuned.h5",
]

LABELS_PATH = MODEL_DIR / "labels.txt"
METRICS_PATH = MODEL_DIR / "metrics.json"
MINERALS_PATH = DATA_DIR / "minerals.json"

IMG_SIZE = (224, 224)
MIN_CONFIDENCE = 75.0


app = FastAPI(
    title="MineralDex IA API",
    description="Backend para identificación de minerales con TensorFlow.",
    version="2.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4200",
        "http://127.0.0.1:4200",
        "http://localhost:8100",
        "http://127.0.0.1:8100",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_model_path() -> Path:
    for path in MODEL_CANDIDATES:
        if path.exists():
            return path

    raise FileNotFoundError(
        "No se encontró ningún modelo en backend/active_model. "
        "Coloca modelo_minerales_v2_8_clases.keras o modelo_minerales_v2_8_clases.h5."
    )


def load_labels() -> list[str]:
    if not LABELS_PATH.exists():
        raise FileNotFoundError(f"No existe labels.txt en {LABELS_PATH}")

    with open(LABELS_PATH, "r", encoding="utf-8") as file:
        return [line.strip() for line in file.readlines() if line.strip()]


def load_json(path: Path) -> Any:
    if not path.exists():
        raise FileNotFoundError(f"No existe el archivo {path}")

    with open(path, "r", encoding="utf-8") as file:
        return json.load(file)


def find_mineral_by_label(label: str) -> dict[str, Any]:
    minerals = load_json(MINERALS_PATH)

    for mineral in minerals:
        if mineral.get("label") == label:
            return mineral

    return {
        "label": label,
        "name": label,
        "dexCode": "N/D",
        "group": "No determinado",
        "crystalSystem": "No determinado",
        "formula": "No determinado",
        "hardness": "No determinado",
        "miningImportance": "No aplica.",
        "technicalNote": "No existe ficha técnica registrada para esta clase."
    }


def unknown_response(confidence: float, reason: str) -> dict[str, Any]:
    return {
        "prediction": {
            "label": "unknown",
            "name": "Imagen no reconocida",
            "dexCode": "N/D",
            "confidence": round(confidence, 2)
        },
        "mineralInfo": {
            "label": "unknown",
            "name": "Imagen no reconocida",
            "dexCode": "N/D",
            "group": "No determinado",
            "crystalSystem": "No determinado",
            "formula": "No determinado",
            "hardness": "No determinado",
            "miningImportance": "No aplica.",
            "technicalNote": reason
        },
        "model": {
            "architecture": "MobileNetV2",
            "framework": "TensorFlow",
            "version": "v2_8_clases_no_mineral"
        }
    }


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    try:
        image = Image.open(BytesIO(image_bytes)).convert("RGB")
        image = image.resize(IMG_SIZE)

        image_array = np.array(image).astype("float32")
        image_array = np.expand_dims(image_array, axis=0)

        return image_array

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"No se pudo procesar la imagen: {str(error)}"
        )


try:
    active_model_path = get_model_path()
    model = tf.keras.models.load_model(active_model_path, compile=False)
    labels = load_labels()

    print("Modelo cargado correctamente")
    print(f"Modelo activo: {active_model_path.name}")
    print(f"Clases cargadas: {len(labels)}")
    print(labels)

except Exception as startup_error:
    model = None
    labels = []
    active_model_path = None

    print("Error cargando modelo o labels:")
    print(type(startup_error).__name__)
    print(str(startup_error))
    traceback.print_exc()


@app.get("/")
def root():
    return {
        "message": "MineralDex IA API funcionando",
        "modelLoaded": model is not None,
        "classes": len(labels),
        "modelFile": active_model_path.name if active_model_path else None
    }


@app.get("/api/minerals")
def get_minerals():
    return load_json(MINERALS_PATH)


@app.get("/api/minerals/{label}")
def get_mineral_by_label(label: str):
    mineral = find_mineral_by_label(label)

    if mineral.get("dexCode") == "N/D":
        raise HTTPException(
            status_code=404,
            detail=f"No se encontró ficha para el mineral {label}"
        )

    return mineral


@app.get("/api/model-info")
def get_model_info():
    metrics = load_json(METRICS_PATH)

    return {
        "framework": metrics.get("framework", "TensorFlow"),
        "architecture": metrics.get("architecture", "MobileNetV2"),
        "inputSize": metrics.get("inputSize", "224x224"),
        "totalImages": metrics.get("totalImages", 0),
        "trainImages": metrics.get("trainImages", 0),
        "validationImages": metrics.get("validationImages", 0),
        "version": metrics.get("version", "v2_8_clases_no_mineral"),
        "status": "Activo" if model is not None else "Modelo no cargado",
        "classCount": metrics.get("classes", len(labels)),
        "epochs": metrics.get("total_epochs", metrics.get("epochs", 0)),
        "accuracy": metrics.get("accuracy", 0),
        "valAccuracy": metrics.get("val_accuracy", 0),
        "loss": metrics.get("loss", 0),
        "valLoss": metrics.get("val_loss", 0),
        "labels": metrics.get("labels", labels),
        "modelFile": active_model_path.name if active_model_path else None
    }


@app.post("/api/predict")
async def predict_mineral(file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(
            status_code=500,
            detail="El modelo no está cargado. Revisa backend/active_model."
        )

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="El archivo debe ser una imagen."
        )

    image_bytes = await file.read()
    input_array = preprocess_image(image_bytes)

    try:
        predictions = model.predict(input_array)

        predicted_index = int(np.argmax(predictions[0]))
        confidence = float(np.max(predictions[0]) * 100)

        if predicted_index >= len(labels):
            raise HTTPException(
                status_code=500,
                detail="El índice predicho no coincide con labels.txt."
            )

        predicted_label = labels[predicted_index]

        if confidence < MIN_CONFIDENCE:
            return unknown_response(
                confidence,
                "La imagen no alcanza la confianza mínima para ser considerada un mineral entrenado."
            )

        if predicted_label in ["no_mineral", "not_mineral", "unknown"]:
            return unknown_response(
                confidence,
                "El modelo detectó que la imagen no corresponde a un mineral válido."
            )

        mineral_info = find_mineral_by_label(predicted_label)

        return {
            "prediction": {
                "label": predicted_label,
                "name": mineral_info.get("name", predicted_label),
                "dexCode": mineral_info.get("dexCode", "N/D"),
                "confidence": round(confidence, 2)
            },
            "mineralInfo": mineral_info,
            "model": {
                "architecture": "MobileNetV2",
                "framework": "TensorFlow",
                "version": "v2_8_clases_no_mineral"
            }
        }

    except HTTPException:
        raise

    except Exception as error:
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Error durante la predicción: {type(error).__name__}: {str(error)}"
        )