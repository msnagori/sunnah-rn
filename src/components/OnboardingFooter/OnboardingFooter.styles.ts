import {
  colorPrimitives,
  normalizedSizes,
  normalizedSizesWidth,
} from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  viewContainer: {
    paddingVertical: normalizedSizes.size16,
    paddingHorizontal: normalizedSizesWidth.size16,
    backgroundColor: colorPrimitives["white"],
  },
});
