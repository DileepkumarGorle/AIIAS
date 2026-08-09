from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
from model.train_food_model import predict_risk, load_dataset


app = FastAPI(title="Adverse Ingredient Impact Analysis API")

# Allow CORS (for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "model/ingredient_risk_model_emb_lgb_clean.pkl"
DATA_PATH = "model/food_ingredient_disease_dataset_50k_with_risk.csv"

print("🔹 Loading model and dataset...")
model, embed_model = joblib.load(MODEL_PATH)
df = load_dataset(DATA_PATH)
print("✅ Model and dataset loaded successfully.")

class IngredientRequest(BaseModel):
    ingredients: list[str]

@app.post("/predict")
def predict(req: IngredientRequest):
    results = predict_risk(req.ingredients, df, model, embed_model)
    return {"results": results}
