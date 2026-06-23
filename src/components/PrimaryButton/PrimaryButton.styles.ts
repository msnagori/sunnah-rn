import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: normalize(10),
  },
  gradientBG: {
    height: "100%",
    borderRadius: 90,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    width: "100%",
  },
});
