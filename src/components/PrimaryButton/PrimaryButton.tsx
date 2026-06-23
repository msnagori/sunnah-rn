import { Color, colorPrimitives, Fonts, normalizedSizes, Sizes } from "@/theme";
import { ReactElement } from "react";
import {
  ActivityIndicator,
  StyleProp,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Text } from "../Text/Text";
import { styles } from "./PrimaryButton.styles";

interface PrimaryButtonProps extends TouchableOpacityProps {
  title: string;
  fontSize?: Fonts;
  fontColor?: string;
  buttonHeight?: Sizes;
  startIcon?: ReactElement;
  px?: number;
  bg?: Color;
  loading?: boolean;
  radius?: Sizes;
  varient?: "primary" | "secondary";
}

export function PrimaryButton({
  title,
  fontSize = "size17",
  buttonHeight = "size64",
  startIcon,
  // px = normalizedSizes.size20,
  bg = "white",
  fontColor = "white",
  radius = "size60",
  loading,
  varient = "primary",
  ...props
}: PrimaryButtonProps): ReactElement {
  const defaultStyle: StyleProp<ViewStyle> = {
    height: normalizedSizes[buttonHeight],
    // paddingHorizontal: px,
    backgroundColor:
      colorPrimitives[varient === "primary" ? bg : "colorE2E8F0"],
    borderRadius: normalizedSizes[radius],
  };
  const disabledStyle: StyleProp<ViewStyle> = {
    backgroundColor: colorPrimitives.color262626,
    opacity: 0.5,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.button, defaultStyle, props.disabled && disabledStyle]}
      {...props}
    >
      <LinearGradient
        colors={[
          colorPrimitives.themeGradientStart,
          colorPrimitives.themeGradientEnd,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientBG}
      />
      {loading ? (
        <ActivityIndicator animating={loading} color={"white"} />
      ) : (
        <>
          {startIcon !== undefined && startIcon}
          {title.length > 0 && (
            <Text
              numberOfLines={1}
              fontSize={fontSize}
              fontWeight="semibold"
              color={
                props.disabled
                  ? "white"
                  : varient === "primary"
                    ? fontColor
                    : "color262626"
              }
            >
              {title}
            </Text>
          )}
        </>
      )}
    </TouchableOpacity>
  );
}
