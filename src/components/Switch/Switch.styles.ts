import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 30,
    overflow: "hidden",
    borderRadius: 50,
    paddingVertical: 2,
    paddingHorizontal: 2,
  },
  toggle: {
    width: 26,
    height: 26,
    borderRadius: 26,
    backgroundColor: "white",
    overflow: "hidden",
  },
  flatBackground: {
    ...StyleSheet.absoluteFillObject,
  },
});
