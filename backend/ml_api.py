from fastapi import FastAPI, UploadFile, HTTPException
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
app.mount("/static", StaticFiles(directory="data/raw"), name="static")

# ---------------- GLOBAL VARIABLES ---------------- #
learn = None
embeddings = None
paths_df = None

IMAGE_PATH = "data/raw"


# ---------------- HOME ROUTE ---------------- #
@app.get("/")
def home():
    return {"message": "🔥 AI Fashion API Running"}


# ---------------- LOAD RESOURCES ---------------- #
def load_resources():
    global learn, embeddings, paths_df

    if learn is None:
        print("🚀 Loading model + embeddings...")

        learn = load_learner("models/fashion_model.pkl")
        embeddings = np.load("embeddings/embeddings.npy")
        paths_df = pd.read_csv("embeddings/image_paths.csv")

        print("✅ Resources loaded successfully!")


# ---------------- GET EMBEDDING ---------------- #
def get_embedding(img_path):
    img = PILImage.create(img_path)
    dl = learn.dls.test_dl([img])
    emb = learn.model.eval()(dl.one_batch()[0])
    return emb.detach().cpu().numpy().flatten()


# ---------------- RECOMMEND API ---------------- #
@app.post("/recommend")
async def recommend(file: UploadFile):
    try:
        load_resources()

        # save uploaded file
        temp_path = f"temp_{file.filename}"

        with open(temp_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # generate embedding
        query_emb = get_embedding(temp_path).reshape(1, -1)

        # similarity search
        sims = cosine_similarity(query_emb, embeddings)[0]
        indices = sims.argsort()[-5:][::-1]

        # return image URLs
        results = [
            f"http://127.0.0.1:8000/static/{paths_df.iloc[i]['image_path']}"
            for i in indices
        ]

        # cleanup
        os.remove(temp_path)

        return {"recommendations": results}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))