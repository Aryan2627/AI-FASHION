from fastapi import FastAPI, UploadFile, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastai.vision.all import *
import numpy as np
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
import shutil
import os

app = FastAPI(title="🔥 AI Fashion Recommendation API")

# ---------------- CORS ---------------- #
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- STATIC FILES ---------------- #
STATIC_DIR = "data/raw"
if not os.path.exists(STATIC_DIR):
    os.makedirs(STATIC_DIR)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

# ---------------- GLOBAL VARIABLES ---------------- #
learn = None
embeddings = None
paths_df = None

MODEL_PATH = "models/fashion_model.pkl"
EMBED_PATH = "embeddings/embeddings.npy"
CSV_PATH = "embeddings/image_paths.csv"


# ---------------- HOME ROUTE ---------------- #
@app.get("/")
def home():
    return {"message": "🔥 AI Fashion API Running 🚀"}


# ---------------- LOAD RESOURCES ---------------- #
def load_resources():
    global learn, embeddings, paths_df

    if learn is None:
        print("🚀 Loading model + embeddings...")

        if not os.path.exists(MODEL_PATH):
            raise Exception("Model file not found")

        learn = load_learner(MODEL_PATH)
        embeddings = np.load(EMBED_PATH)
        paths_df = pd.read_csv(CSV_PATH)

        print("✅ Resources loaded successfully!")


# ---------------- GET EMBEDDING ---------------- #
def get_embedding(img_path):
    img = PILImage.create(img_path)
    dl = learn.dls.test_dl([img])
    emb = learn.model.eval()(dl.one_batch()[0])
    return emb.detach().cpu().numpy().flatten()


# ---------------- RECOMMEND API ---------------- #
@app.post("/recommend")
async def recommend(request: Request, file: UploadFile):
    try:
        load_resources()

        # Save uploaded file
        temp_path = f"temp_{file.filename}"
        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Generate embedding
        query_emb = get_embedding(temp_path).reshape(1, -1)

        # Similarity search
        sims = cosine_similarity(query_emb, embeddings)[0]
        indices = sims.argsort()[-5:][::-1]

        # Base URL (IMPORTANT for deployment)
        base_url = str(request.base_url).rstrip("/")

        # Generate result URLs
        results = [
            f"{base_url}/static/{paths_df.iloc[i]['image_path']}"
            for i in indices
        ]

        # Cleanup
        os.remove(temp_path)

        return {"recommendations": results}

    except Exception as e:
        return {"error": str(e)}