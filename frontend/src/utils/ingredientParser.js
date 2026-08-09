export const extractIngredients = (text) => {
  if (!text) return [];

  let cleaned = text.toLowerCase();

  // ✅ Remove common labels
  cleaned = cleaned.replace(/ingredients?\s*:/g, "");
  cleaned = cleaned.replace(/contains\s*:/g, "");
  cleaned = cleaned.replace(/may contain\s*:/g, "");

  // ✅ Remove INS/E numbers like (INS 954) or E102
  cleaned = cleaned.replace(/\b(ins|e)\s*\d+\b/g, "");

  // ✅ Remove brackets but KEEP content outside
  cleaned = cleaned.replace(/\(.*?\)/g, "");

  // ✅ Replace multiple spaces
  cleaned = cleaned.replace(/\s+/g, " ");

  // ✅ If no commas, try splitting by common ingredient separators
  let parts;
  if (cleaned.includes(",")) {
    parts = cleaned.split(",");
  } else {
    parts = cleaned.split(/\n|  /); // newline or double space
  }

  const STOP_WORDS = ["ingredients", "ingredient", "contains"];

  const ingredients = parts
    .map((i) => i.trim())
    .filter((i) => 
      i.length > 2 && 
      !STOP_WORDS.includes(i)
    );

  return ingredients;
};