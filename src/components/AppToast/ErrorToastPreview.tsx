import type { ReactElement } from "react";

import {
  colorPrimitives,
  normalizedSizes,
  normalizedSizesWidth,
} from "@/theme";
import { StyleSheet } from "react-native";
import { Text } from "../Text/Text";
import { View } from "../View/View";

export function ErrorToastPreview({ text1 }: { text1?: string }): ReactElement {
  return (
    <View style={styles.viewContainer}>
      <Text color="white" fontSize="size16">
        {text1}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  viewContainer: {
    margin: normalizedSizes.size14,
    marginTop: normalizedSizes.size12,
    flexDirection: "row",
    overflow: "hidden",
    borderRadius: normalizedSizes.size16,
    alignItems: "center",
    paddingHorizontal: normalizedSizesWidth.size14,
    paddingVertical: normalizedSizes.size10,
    backgroundColor: colorPrimitives["colorF97316"],
  },
});
