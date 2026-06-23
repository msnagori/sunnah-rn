import type { ReactElement } from "react";

import {
  colorPrimitives,
  normalizedSizes,
  normalizedSizesWidth,
} from "@/theme";
import { StyleSheet } from "react-native";
import { Text } from "../Text/Text";
import { View } from "../View/View";

export function SuccessToastPreview({
  text1,
}: {
  text1?: string;
}): ReactElement {
  return (
    <View style={styles.viewContainer}>
      <Text color="white" fontWeight="medium" fontSize="size18">
        {text1}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  viewContainer: {
    backgroundColor: colorPrimitives["color4E9956"],
    paddingVertical: normalizedSizes["size16"],
    paddingHorizontal: normalizedSizesWidth["size26"],
    borderRadius: normalizedSizes["size14"],
    overflow: "hidden",
  },
});
