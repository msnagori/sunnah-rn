import { colorPrimitives } from "@/theme";
import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    height: normalize(34),
    borderRadius: normalize(40),
    backgroundColor: colorPrimitives.yellowBG,
    paddingHorizontal: normalize(10),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: normalize(5),
  },
  title: {
    color: colorPrimitives.themeBg,
  },
});
