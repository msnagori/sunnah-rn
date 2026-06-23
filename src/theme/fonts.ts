import { isAndroid, isiOS } from "@/utils";
import { normalizedSizes } from "./sizes";

export type Fonts =
  | "size64"
  | "size48"
  | "size42"
  | "size34"
  | "size32"
  | "size30"
  | "size24"
  | "size26"
  | "size40"
  | "size36"
  | "size28"
  | "size22"
  | "size20"
  | "size18"
  | "size17"
  | "size16"
  | "size15"
  | "size14"
  | "size13"
  | "size12"
  | "size10";

export type FontWeightOptions =
  | "ultralight"
  | "light"
  | "regular"
  | "medium"
  | "semibold"
  | "bold"
  | "extraBold"
  | "black"
  | "italic"
  | "mediumItalic"
  | "semiboldItalic"
  | "boldItalic";

export type FontWeightValue =
  | "Ultralight"
  | "Light"
  | "Regular"
  | "Medium"
  | "Semibold"
  | "Bold"
  | "Black"
  | "Italic"
  | "MediumItalic"
  | "SemiboldItalic"
  | "BoldItalic"
  | "ExtraBold";

export type FontProps = {
  [key in Fonts]: {
    fontSize: number;
    lineHeight: number;
  };
};

export type FontWeightStyles = {
  [key in FontWeightOptions]: FontWeightValue;
};

export type FontFamily = "Montserrat" | "Inter" | "DancingScript" | "AppleChancery" | "Al-Qalam-Quran-Majeed";

export const defaultFontFamily: FontFamily = "Montserrat";

export const fonts: FontProps = {
  size64: {
    fontSize: normalizedSizes.size64,
    lineHeight: normalizedSizes.size72,
  },
  size48: {
    fontSize: normalizedSizes.size48,
    lineHeight: normalizedSizes.size54,
  },
  size42: {
    fontSize: normalizedSizes.size42,
    lineHeight: normalizedSizes.size50,
  },
  size40: {
    fontSize: normalizedSizes.size40,
    lineHeight: normalizedSizes.size48,
  },
  size34: {
    fontSize: normalizedSizes.size34,
    lineHeight: normalizedSizes.size38,
  },
  size32: {
    fontSize: normalizedSizes.size32,
    lineHeight: normalizedSizes.size36,
  },
  size30: {
    fontSize: normalizedSizes.size30,
    lineHeight: normalizedSizes.size34,
  },
  size24: {
    fontSize: normalizedSizes.size24,
    lineHeight: normalizedSizes.size32,
  },
  size26: {
    fontSize: normalizedSizes.size26,
    lineHeight: normalizedSizes.size32,
  },
  size36: {
    fontSize: normalizedSizes.size36,
    lineHeight: normalizedSizes.size42,
  },
  size28: {
    fontSize: normalizedSizes.size28,
    lineHeight: normalizedSizes.size32,
  },
  size22: {
    fontSize: normalizedSizes.size22,
    lineHeight: normalizedSizes.size26,
  },
  size20: {
    fontSize: normalizedSizes.size20,
    lineHeight: normalizedSizes.size24,
  },
  size18: {
    fontSize: normalizedSizes.size18,
    lineHeight: normalizedSizes.size22,
  },
  size17: {
    fontSize: normalizedSizes.size17,
    lineHeight: normalizedSizes.size21,
  },
  size16: {
    fontSize: normalizedSizes.size16,
    lineHeight: normalizedSizes.size24,
  },
  size15: {
    fontSize: normalizedSizes.size15,
    lineHeight: normalizedSizes.size18,
  },
  size14: {
    fontSize: normalizedSizes.size14,
    lineHeight: normalizedSizes.size18,
  },
  size13: {
    fontSize: normalizedSizes.size13,
    lineHeight: normalizedSizes.size16,
  },
  size12: {
    fontSize: normalizedSizes.size12,
    lineHeight: normalizedSizes.size16,
  },
  size10: {
    fontSize: normalizedSizes.size10,
    lineHeight: normalizedSizes.size12,
  },
};

export const fontWeights: FontWeightStyles = {
  ultralight: "Ultralight",
  light: "Light",
  regular: "Regular",
  medium: "Medium",
  semibold: "Semibold",
  semiboldItalic: "SemiboldItalic",
  bold: "Bold",
  boldItalic: "BoldItalic",
  extraBold: "ExtraBold",
  black: "Black",
  italic: "Italic",
  mediumItalic: "MediumItalic",
};

export function getFontFamily(
  weight: FontWeightOptions = "regular",
  family: FontFamily = "Montserrat"
): string {
  // DancingScript only has Regular weight available in app.json
  
  //console.log('font family = ',family);
  
  if (family === "DancingScript") {
    return isAndroid ? "DancingScript-Regular" : "DancingScriptOT";
  }

  if (family === "AppleChancery") {
    return isiOS ?"Apple-Chancery":"Apple-Chancery-100";
  }

  if (family === "Al-Qalam-Quran-Majeed") {
    return "Al-Qalam-Quran-Majeed";
  }

  const weightValue = fontWeights[weight] || "Regular";
  const fontKey = `${family}-${weightValue}`;

  return isAndroid ? fontKey : `${family}-${weightValue}`;
}
