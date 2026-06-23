import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  center: {
    textAlign: "center",
  },
  letterSpacing: {
    letterSpacing: normalize(0.4),
  },
  verticalAlignText: {
    includeFontPadding: false,
    verticalAlign: "middle",
  },
  underline: {
    textDecorationLine: "underline",
  },
});
