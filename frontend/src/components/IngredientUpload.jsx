import React, { useState } from "react";
import Tesseract from "tesseract.js";

const IngredientUpload = ({ onExtractedText, onStartProcessing }) => {
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [ocrText, setOcrText] = useState("");

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 🔥 CLEAR OLD RESULTS IN PARENT
    onStartProcessing?.();

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
    setOcrText(""); // clear previous OCR text
    setLoading(true);

    try {
      const { data } = await Tesseract.recognize(file, "eng");
      setOcrText(data.text);
      onExtractedText(data.text, imageUrl);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* HIDDEN FILE INPUT */}
      <input
        type="file"
        accept="image/*"
        id="ingredient-upload"
        onChange={handleImage}
        className="hidden"
        disabled={loading}
      />
 
      {/* BUTTON */}
      <label
        htmlFor="ingredient-upload"
        className={`inline-block mb-4 px-5 py-2 rounded-lg
          text-white font-medium border transition duration-200
          ${
            loading
              ? "bg-gray-500 border-gray-500 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 border-indigo-500 cursor-pointer"
          }`}
      >
        {loading ? "⏳ Processing..." : "📁 Upload Ingredient Image"}
      </label>

      {/* IMAGE PREVIEW */}
      {preview && (
        <img
          src={preview}
          alt="Uploaded ingredient"
          className={`rounded-lg mb-3 max-h-48 border border-gray-600 ${
            loading ? "opacity-50 blur-sm" : ""
          }`}
        />
      )}

      {/* LOADING */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-6">
          <div className="animate-spin text-4xl mb-3">🔄</div>
          <p className="text-indigo-300 font-medium">
            Extracting text from image...
          </p>
          <p className="text-xs text-gray-400 mt-1">
            This may take a few seconds
          </p>
        </div>
      )}

      {/* OCR TEXT */}
      {!loading && ocrText && (
        <textarea
          rows={4}
          value={ocrText}
          readOnly
          className="w-full p-3 rounded-lg
                     bg-gray-700 border border-gray-600
                     text-gray-200 mb-3"
        />
      )}
    </div>
  );
};

export default IngredientUpload;