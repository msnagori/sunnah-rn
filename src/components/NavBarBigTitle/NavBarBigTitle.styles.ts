import { colorPrimitives } from "@/theme";
import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    height: normalize(70),
    flexDirection: "row",
    alignItems: "center",
    //justifyContent: "space-between",
    paddingHorizontal: normalize(16),
  },
  title: {
    color: colorPrimitives.white,
    fontSize: normalize(34),
    lineHeight: normalize(41),
    flex: 1,
  },
});
