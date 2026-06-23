import { normalizedSizes } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    height: normalizedSizes.size6,
    borderRadius: normalizedSizes.size16,
    overflow: "hidden",
    marginHorizontal: 13,
  },
  progressBar: {
    borderRadius: normalizedSizes.size16,
    alignItems: "flex-end",
    justifyContent: "center",
    //paddingRight: normalizedSizesWidth["size8"],
  },
});
