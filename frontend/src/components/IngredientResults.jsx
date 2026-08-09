const getRiskEmoji = (item) => {
  const risk = (item.risk_level || item.Predicted_Risk || "")
    .toString()
    .toLowerCase();

  // Numeric risk support
  if (!isNaN(risk)) {
    const val = parseFloat(risk);
    if (val < 0.25) return "🙂";
    if (val < 0.5) return "😐";
    if (val < 0.75) return "😟";
    return "😡";
  }

  // Text risk support
  if (risk.includes("low")) return "🙂";
  if (risk.includes("medium")) return "😐";
  if (risk.includes("high")) return "😡";

  return "😟"; // fallback
};

const IngredientResults = ({ results }) => {
  return (
    <div className="space-y-4">
      {results.map((item, idx) => (
        <div
          key={idx}
          className="bg-gray-900 p-4 rounded-xl border border-gray-700"
        >
          {/* INGREDIENT NAME */}
          <h3 className="text-lg font-semibold mb-2">
            {item.matched_name || item.Ingredient}
          </h3>

          {/* RISK WITH EMOJI */}
          <p className="flex items-center gap-2 mb-1">
            <strong>Predicted Risk:</strong>
            <span className="text-2xl">
              {getRiskEmoji(item)}
            </span>
          </p>

          {/* TOXIC EFFECT */}
          <p className="text-sm mb-1">
            <strong>Toxic Effect:</strong>{" "}
            {item.toxic_effect || item.Toxic_Effect || "Not specified"}
          </p>

          {/* DISEASE ASSOCIATION */}
          <p className="text-sm text-gray-300">
            <strong>Disease Association:</strong>{" "}
            {item.disease || item.Disease_Association || "No known association"}
          </p>
        </div>
      ))}
    </div>
  );
};

export default IngredientResults;
