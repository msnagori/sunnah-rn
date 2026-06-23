import { colorPrimitives } from "@/theme";
import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    height: normalize(26),
    paddingHorizontal: normalize(12),
    borderRadius: normalize(8),
    backgroundColor: colorPrimitives.bg1C1C1E80,

    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: normalize(12),
    color: colorPrimitives.white,
  },
});
