import {
  colorPrimitives,
  normalizedSizes,
  normalizedSizesWidth,
} from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  toastBlur: {
    marginTop: normalizedSizes.size14,
    flexDirection: "row",
    height: normalizedSizes.size48,
    overflow: "hidden",
    borderRadius: normalizedSizes.size60,
    alignItems: "center",
    paddingHorizontal: normalizedSizesWidth.size14,
  },
  toastInfo: {
    padding: normalizedSizes.size12,
    margin: normalizedSizes.size12,
    width: "92%",
    gap: normalizedSizes.size2,
    overflow: "hidden",
    borderRadius: normalizedSizesWidth.size12,
    backgroundColor: colorPrimitives.color0C0C0C,
    borderColor: colorPrimitives.color0A0A0A,
    borderWidth: 1,
  },

  toastEngine: {
    flexDirection: "row",
    marginTop: normalizedSizes.size5,
    paddingVertical: normalizedSizes.size8,
    alignContent: "center",
    overflow: "hidden",
    borderRadius: normalizedSizesWidth.size5,
    alignItems: "flex-start",
    marginHorizontal: normalizedSizesWidth.size14,
    paddingHorizontal: normalizedSizesWidth.size10,
  },

  toastText: {
    marginHorizontal: normalizedSizesWidth.size10,
  },
  flex: {
    flex: 1,
  },
  boxIcon: {
    height: "100%",
    width: normalizedSizesWidth.size54,
    alignItems: "center",
    justifyContent: "center",
  },
  btnCross: {
    position: "absolute",
    top: normalizedSizes.size5,
    right: normalizedSizesWidth.size5,
  },
});
