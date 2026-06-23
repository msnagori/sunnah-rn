import { Dimensions, PixelRatio } from "react-native";

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
  Dimensions.get("window");

// Base device → iPhone 14
const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

// Maximum allowed scale for large screens (16 Pro Max etc.)
const MAX_SCALE = 1.05; // limit to 5% growth only

const widthBaseScale = Math.min(SCREEN_WIDTH / BASE_WIDTH, MAX_SCALE);
const heightBaseScale = Math.min(SCREEN_HEIGHT / BASE_HEIGHT, MAX_SCALE);

export const normalize = (
  size: number,
  based: "height" | "width" = "width"
): number => {
  const scaled =
    based === "height" ? size * heightBaseScale : size * widthBaseScale;

  return Math.round(PixelRatio.roundToNearestPixel(scaled));
};
