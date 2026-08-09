# ============================================
# 🍽 Ingredient → Disease Risk Predictor (Production Version)
# ============================================

import pandas as pd
import re
import os
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
from sklearn.utils import resample
import joblib
import lightgbm as lgb
from sentence_transformers import SentenceTransformer
import numpy as np
from rapidfuzz import process, fuzz

# ---------- CONFIG ----------
DATA_PATH = "model/food_ingredient_disease_dataset_50k_with_risk.csv"
MODEL_PATH = "model/ingredient_risk_model_emb_lgb_clean.pkl"
EMBED_MODEL_NAME = "all-MiniLM-L6-v2"

# ---------- NORMALIZATION ----------
def normalize_text(text):
    if pd.isna(text):
        return ""
    text = text.lower()
    text = text.replace("&", "and")
    text = re.sub(r"[^a-z0-9\s]", "", text)
    return " ".join(text.split())

# ---------- LOAD DATA ----------
def load_dataset(path):
    if not os.path.exists(path):
        raise FileNotFoundError(f"Dataset '{path}' not found!")
    df = pd.read_csv(path).drop_duplicates()
    df["Ingredient"] = df["Ingredient"].apply(normalize_text)
    df["Toxic_Effect"] = df.get("Toxic_Effect", pd.Series(['']*len(df))).apply(normalize_text)
    df["Disease_Association"] = df.get("Disease_Association", pd.Series(['']*len(df))).apply(normalize_text)
    if "Risk_Level" not in df.columns:
        raise ValueError("Dataset must contain 'Risk_Level' column!")
    return df

# ---------- BALANCE TRAINING SET ----------
def balance_training_set(df):
    class_counts = df['Risk_Level'].value_counts()
    max_count = class_counts.max()
    balanced_df = pd.DataFrame()
    for cls in class_counts.index:
        cls_df = df[df['Risk_Level'] == cls]
        if len(cls_df) < max_count:
            cls_df = resample(cls_df, replace=True, n_samples=max_count, random_state=42)
        balanced_df = pd.concat([balanced_df, cls_df])
    return balanced_df.sample(frac=1, random_state=42).reset_index(drop=True)

# ---------- CREATE EMBEDDINGS ----------
def create_embeddings(df, embed_model):
    texts = (df["Ingredient"] + " " + df["Toxic_Effect"] + " " + df["Disease_Association"]).tolist()
    embeddings = embed_model.encode(texts, show_progress_bar=False, convert_to_numpy=True)
    return embeddings

# ---------- TRAIN LIGHTGBM MODEL ----------
def train_model(train_df, test_df):
    embed_model = SentenceTransformer(EMBED_MODEL_NAME)
    X_train = create_embeddings(train_df, embed_model)
    y_train = train_df["Risk_Level"].values
    X_test = create_embeddings(test_df, embed_model)
    y_test = test_df["Risk_Level"].values

    model = lgb.LGBMClassifier(
        n_estimators=500,
        learning_rate=0.05,
        max_depth=12,
        class_weight='balanced',
        random_state=42,
        verbose=-1
    )

    model.fit(X_train, y_train)
    preds = model.predict(X_test)

    print("\n===== MODEL TRAINING REPORT =====")
    print(classification_report(y_test, preds))
    print(f"✅ Test Accuracy: {accuracy_score(y_test, preds)*100:.2f}%")

    joblib.dump((model, embed_model), MODEL_PATH)
    print(f"✅ Model saved at {MODEL_PATH}")
    return model, embed_model

# ---------- PREDICTION ----------
def predict_risk(user_ingredients, df, model, embed_model):
    results = []
    all_ingredients = df["Ingredient"].tolist()

    for ing in user_ingredients:
        ing_norm = normalize_text(ing)
        match, score, _ = process.extractOne(ing_norm, all_ingredients, scorer=fuzz.token_set_ratio)
        if score >= 80:
            matched_row = df[df["Ingredient"] == match].iloc[0]
            combined_text = (
                matched_row["Ingredient"] + " " +
                matched_row.get("Toxic_Effect", "") + " " +
                matched_row.get("Disease_Association", "")
            )
            embedding = embed_model.encode([combined_text], show_progress_bar=False, convert_to_numpy=True)
            risk_pred = model.predict(embedding)[0]
            results.append({
                "Ingredient": ing,
                "Matched_Name": match,
                "Predicted_Risk": str(risk_pred),
                "Toxic_Effect": matched_row.get("Toxic_Effect", "N/A"),
                "Disease_Association": matched_row.get("Disease_Association", "N/A")
            })
    return results

# ---------- MAIN ----------
if __name__ == "__main__":
    df = load_dataset(DATA_PATH)
    train_df, test_df = train_test_split(df, test_size=0.2, stratify=df["Risk_Level"], random_state=42)
    train_df = balance_training_set(train_df)
    train_model(train_df, test_df)
