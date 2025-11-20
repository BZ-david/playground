/**
 * @function generateBackground
 * @description generate a background color from a string
 */

export const generateUserColor = (arg1 = "", arg2 = "") => {
  let hash = 0;

  // Convert the first and last names to lowercase.
  arg1 = arg1.toLowerCase();
  arg2 = arg2.toLowerCase();

  const combinedString = arg1 + arg2;

  for (let i = 0; i < combinedString.length; i++) {
    hash = combinedString.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = "#";
  for (let j = 0; j < 3; j++) {
    const value = (hash >> (j * 8)) & 0xff;

    // Reduce the brightness by subtracting a fixed value (e.g., 20) from each RGB component
    const darkValue = Math.max(0, value - 45);

    // Convert the darkened value back to a hexadecimal string
    const darkHex = `00${darkValue.toString(16)}`.substr(-2);

    color += darkHex;
  }
  return color;
};

/**
 * @function generateBackground
 * @description Generate a background color from a string
 */
export const generateBackground = (str: string): string => {
  if (!str) return "#000000";
  if (str.length === 1) str += str;
  if (str.length > 2) str = str.substring(0, 2);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  const c = (hash & 0x00_ff_ff_ff).toString(16).toUpperCase();
  return `#${"00000".substring(0, 6 - c.length)}${c}`;
};

/**
 * @function generateTextColor
 * @description Generate a lighter text color based on the background color
 */
export const generateTextColor = (backgroundColor: string): string => {
  const hex = backgroundColor.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // Calculate a lighter shade for the text color
  const lightR = Math.min(255, r + 240);
  const lightG = Math.min(255, g + 240);
  const lightB = Math.min(255, b + 240);

  return `rgb(${lightR}, ${lightG}, ${lightB})`;
};

/**
 * @function getInitials
 * @description Build display initials from a name or code.
 * Rules:
 * - If the text contains spaces: return two letters → first letter of the first word + first letter of the last word. Example: "hello world" → "HW".
 * - If it's a single word with 2 letters: return both, uppercased. Example: "hw" → "HW".
 * - If it's a single word with 1+ letters (not equal to 2): return only the first letter, uppercased. Example: "Hello" → "H".
 */
export const getInitials = (input: string): string => {
  if (!input) return "";
  const trimmed = input.trim();
  if (!trimmed) return "";

  const parts = trimmed.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    const first = parts[0]?.charAt(0) ?? "";
    const last = parts[parts.length - 1]?.charAt(0) ?? "";
    return `${first}${last}`.toUpperCase();
  }

  const word = parts[0] ?? "";
  if (word.length === 2) return word.toUpperCase();
  return word.charAt(0).toUpperCase();
};

/**
 * @function darkenHex
 * @description Darken a hex color by a fixed amount (0-255 per channel).
 */
export const darkenHex = (hexColor: string, amount = 45): string => {
  if (!hexColor) return "#000000";
  const hex = hexColor.replace("#", "");
  const r = Math.max(0, parseInt(hex.substring(0, 2), 16) - amount);
  const g = Math.max(0, parseInt(hex.substring(2, 4), 16) - amount);
  const b = Math.max(0, parseInt(hex.substring(4, 6), 16) - amount);
  const toHex = (v: number) => v.toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
};
