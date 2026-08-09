# AIIAS – AI-Based Ingredient Analysis and Safety System

AIIAS is an AI-powered ingredient analysis system designed to help users understand the potential risks associated with ingredients found in food and other consumer products.

The system allows users to enter ingredients manually or upload an image containing an ingredient list. When an image is uploaded, OCR technology extracts the ingredient information automatically. The extracted ingredients are then cleaned, processed, matched, and analyzed using machine-learning techniques.

> **Note:** AIIAS is an academic project intended for informational purposes. The results should not be considered professional medical, dietary, or health advice.

---

## 🚀 Features

- 🔍 Ingredient analysis
- 🤖 Machine-learning based ingredient risk prediction
- 📷 Ingredient image upload
- 🔤 OCR-based ingredient extraction
- 🧹 Ingredient text cleaning and normalization
- 🔎 Fuzzy ingredient matching
- 📊 Risk analysis and results
- ⚛️ React-based frontend
- 🐍 FastAPI backend
- 🧠 LightGBM machine-learning model
- 📱 User-friendly interface

---

## 🏗️ How AIIAS Works

```text
                     User
                       │
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
   Manual Ingredient          Upload Ingredient
       Input                       Image
          │                         │
          │                         ▼
          │                    OCR Processing
          │                         │
          └────────────┬────────────┘
                       ▼
                Text Processing
                       │
                       ▼
             Ingredient Parsing
                       │
                       ▼
            Ingredient Matching
                       │
                       ▼
          Machine Learning Model
                       │
                       ▼
                Risk Analysis
                       │
                       ▼
                   Results


🛠️ Technologies Used
Frontend
    React.js
    JavaScript
    HTML5
    CSS3
    Tesseract OCR  
Backend
    Python
    FastAPI
    Uvicorn
    REST API
Machine Learning and Data Processing
    LightGBM
    Scikit-learn
    Pandas
    NumPy
    RapidFuzz
Development Tools
    Visual Studio Code
    Git
    GitHub
    
*PRoject structure

AIIAS/
│
├── backend/
│   ├── model/
│   │   └── ...
│   ├── main.py
│   └── ...
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── IngredientAnalysisPage.jsx
│       │   ├── IngredientInput.jsx
│       │   ├── IngredientResults.jsx
│       │   └── IngredientUpload.jsx
│       │
│       ├── utils/
│       │   └── ingredientParser.js
│       │
│       ├── main.jsx
│       └── ...
│
├── .gitignore
├── README.md
├── index.html
├── package.json
└── package-lock.json