import { colorPrimitives } from "@/theme";
import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    height: normalize(55),
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: normalize(16),
  },
  title: {
    flex: 1,
    color: colorPrimitives.white,
    fontSize: normalize(20),
    lineHeight: normalize(41),
    textAlign: "center",
  },
  left: {
    alignItems: "center",
    justifyContent: "center",
    height: normalize(40),
    width: normalize(28),
  },
});
