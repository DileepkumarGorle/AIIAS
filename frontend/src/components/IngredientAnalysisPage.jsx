import React, { useState, useMemo } from "react";
import IngredientInput from "./IngredientInput";
import IngredientUpload from "./IngredientUpload";
import IngredientResults from "./IngredientResults";
import { ToastContainer, toast } from "react-toastify";
import { extractIngredients } from "../utils/ingredientParser";
import "react-toastify/dist/ReactToastify.css";

/* 🍎 FLOATING FOOD IMAGES */
import food1 from "../assets/food1.jpg";
import food2 from "../assets/food2.jpg";
import food3 from "../assets/food3.jpg";
import food4 from "../assets/food4.jpg";
import food5 from "../assets/food5.jpg";
import food6 from "../assets/food6.jpg";
import food7 from "../assets/food7.jpg";
import food8 from "../assets/food8.jpg";
import food9 from "../assets/food9.jpg";
import food10 from "../assets/food10.jpg";
import food11 from "../assets/food11.jpeg";
import food12 from "../assets/food12.jpeg";
import food13 from "../assets/food13.jpeg";
import food14 from "../assets/food14.jpeg";
import food15 from "../assets/food15.jpeg";
import food16 from "../assets/food16.jpeg";
import food17 from "../assets/food17.jpeg";
import food18 from "../assets/food18.jpeg";
import food19 from "../assets/food19.jpeg";

const foodImages = [
  food1, food2, food3, food4, food5,
  food6, food7, food8, food9, food10,
  food11, food12, food13, food14, food15,
  food16, food17, food18, food19
];

const driftClasses = [
  "drift-1","drift-2","drift-3","drift-4","drift-5",
  "drift-6","drift-7","drift-8","drift-9","drift-10",
  "drift-11","drift-12","drift-13","drift-14","drift-15",
  "drift-16","drift-17","drift-18","drift-19"
];

const IngredientAnalysisPage = () => {
  const [results, setResults] = useState([]);
  const [inputMode, setInputMode] = useState("text");
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);

  /* 🌿 Floating icons */
  const floatingIcons = useMemo(() => {
    return foodImages.map((img, index) => ({
      id: index,
      src: img,
      top: `${Math.random() * 80}%`,
      left: `${Math.random() * 80}%`,
      size: 40 + Math.random() * 40,
      opacity: 0.12 + Math.random() * 0.18,
      drift: driftClasses[index % driftClasses.length],
    }));
  }, []);

  /* 🔍 API CALL */
  const analyzeIngredients = async (ingredients) => {
    if (!ingredients || ingredients.length === 0) {
      toast.error("Please enter at least one ingredient");
      return;
    }

    setHasAnalyzed(false);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });

      const data = await res.json();
      setResults(data.results || []);
      setHasAnalyzed(true);
    } catch {
      toast.error("Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  /* 📸 OCR HANDLER */
  const handleOCRText = (text) => {
    const ingredients = extractIngredients(text);

    if (ingredients.length === 0) {
      toast.error("No valid ingredients found");
      return;
    }

    analyzeIngredients(ingredients);
  };

  /* 🔁 MODE SWITCH */
  const switchMode = (mode) => {
    if (loading) return; // prevent switching during loading
    setInputMode(mode);
    setResults([]);
    setHasAnalyzed(false);
  };

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-8 overflow-hidden">

      {/* 🌿 FLOATING BACKGROUND IMAGES */}
      {floatingIcons.map(icon => (
        <img
          key={icon.id}
          src={icon.src}
          alt=""
          className={`absolute pointer-events-none ${icon.drift}
            rounded-2xl shadow-lg bg-white/30 backdrop-blur-sm`}
          style={{
            top: icon.top,
            left: icon.left,
            width: icon.size,
            opacity: icon.opacity,
          }}
        />
      ))}

      {/* MAIN CONTENT */}
      <div className="relative z-10 space-y-8">

        {/* 🧠 HEADING */}
        <div className="bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 text-center">
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl leading-tight">
            🧠 Adverse Ingredient Impact Analysis System
          </h1>
        </div>

        {/* MODE BUTTONS */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => switchMode("text")}
            className={`px-4 py-2 rounded-lg transition duration-200
              ${
                inputMode === "text"
                  ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                  : "bg-gray-700 hover:bg-gray-600 cursor-pointer"
              }
              ${loading ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            ✍️ Text
          </button>

          <button
            onClick={() => switchMode("upload")}
            className={`px-4 py-2 rounded-lg transition duration-200
              ${
                inputMode === "upload"
                  ? "bg-purple-600 hover:bg-purple-700 cursor-pointer"
                  : "bg-gray-700 hover:bg-gray-600 cursor-pointer"
              }
              ${loading ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            📁 Upload
          </button>
        </div>

        {/* INPUT + OUTPUT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* INPUT */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-semibold mb-4">
              Input Ingredients
            </h2>

            {inputMode === "text" && (
              <IngredientInput 
                onAnalyze={analyzeIngredients} 
                disabled={loading}
              />
            )}

            {inputMode === "upload" && (
              <IngredientUpload onExtractedText={handleOCRText} onStartProcessing={() => {
    setResults([]);        // 🔥 clear old results
    setHasAnalyzed(false);
  }} />
            )}
          </div>

          {/* OUTPUT */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-semibold mb-4">
              Analysis Results
            </h2>

            {loading ? (
              <div className="text-center py-10">
                <div className="animate-spin text-4xl mb-3">🔄</div>
                <p className="text-lg font-semibold">
                  Analyzing ingredients...
                </p>
              </div>
            ) : results.length > 0 ? (
              <IngredientResults results={results} />
            ) : hasAnalyzed ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-3">😄</div>
                <p className="text-lg font-semibold">
                  Product is Safe
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  No harmful ingredients detected.
                </p>
              </div>
            ) : (
              <p className="text-gray-400 italic">
                Results will appear here after analysis.
              </p>
            )}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default IngredientAnalysisPage;