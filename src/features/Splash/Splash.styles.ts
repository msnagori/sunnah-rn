import {
  colorPrimitives,
  normalizedSizes,
  normalizedSizesWidth,
} from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  viewContainer: {
    flex: 1,
    backgroundColor: colorPrimitives.themeBg,
  },
  viewLogoContainer: {
    height: normalizedSizes.size164,
    aspectRatio: 1,
    backgroundColor: colorPrimitives.color121212,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: normalizedSizes.size36,
  },
  imgLogo: { flex:1,resizeMode:'cover' },
  bottomInfoContainer: {
    margin: normalizedSizesWidth.size12,
    alignItems: "center",
    gap: normalizedSizes.size12,
  },
});
