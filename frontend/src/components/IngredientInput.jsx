import React, { useState } from "react";

const IngredientInput = ({ onAnalyze, disabled }) => {
  const [text, setText] = useState("");

  const handleAnalyze = () => {
    if (!text.trim() || disabled) return;

    const ingredients = text
      .split(/[,\\n]+/)
      .map((i) => i.trim())
      .filter(Boolean);

    onAnalyze(ingredients);
  };

  const isDisabled = !text.trim() || disabled;

  return (
    <>
      <textarea
        rows={6}
        className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 mb-4 text-white"
        placeholder="Enter ingredients (comma or new line separated)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
      />

      <button
        onClick={handleAnalyze}
        disabled={isDisabled}
        className={`px-5 py-2 rounded-lg transition duration-200
          ${
            isDisabled
              ? "bg-gray-500 cursor-not-allowed opacity-60"
              : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
          }
        `}
      >
        {disabled ? "Analyzing..." : "Analyze"}
      </button>
    </>
  );
};

export default IngredientInput;