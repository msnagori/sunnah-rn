import { normalizedSizes } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  viewContainer: {
    height: normalizedSizes.size48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonBack: {
    height: "100%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
