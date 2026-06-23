import { Sizes } from "@/theme";
import { ReactElement } from "react";
import { Text } from "../Text/Text";
import { View } from "../View/View";
import { styles } from "./OnboardingHeader.styles";

interface OnboardingHeaderProps {
  title: string;
  subtitle?: string;
  px?: Sizes;
}

export function OnboardingHeader({
  title,
  subtitle = "",
  px = "size16",
}: OnboardingHeaderProps): ReactElement {
  return (
    <View style={styles.viewContainer} px={px}>
      <Text fontSize="size24" fontWeight="medium" center>
        {title}
      </Text>
      {subtitle.length > 0 && (
        <Text fontSize="size16" center>
          {subtitle}
        </Text>
      )}
    </View>
  );
}
