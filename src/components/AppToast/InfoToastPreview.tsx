import { BlurView } from "expo-blur";
import type { ReactElement } from "react";

import { Text } from "../Text/Text";
import { styles } from "./AppToast.styles";

export function InfoToastPreview({
  text1,
  text2,
}: {
  text1?: string;
  text2: string;
}): ReactElement {
  return (
    <BlurView
      experimentalBlurMethod={"dimezisBlurView"}
      intensity={30}
      tint="light"
      style={styles.toastInfo}
    >
      <Text color="white" fontSize="size14" fontWeight="semibold">
        {text1}
      </Text>

      <Text color="white" fontSize="size14">
        {text2}
      </Text>
    </BlurView>
  );
}
