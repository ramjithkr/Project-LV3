// Capitalize first letter
export const capitalize = (text = "") => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

// Format date nicely
export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Truncate long text
export const truncate = (text = "", length = 50) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
};

// Check if object is empty
export const isEmptyObject = (obj = {}) => {
  return Object.keys(obj).length === 0;
};
