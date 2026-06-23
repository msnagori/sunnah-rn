import { type ReactElement, useCallback, useEffect, useState } from "react";
import {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Color, colorPrimitives, normalizedSizes } from "@/theme";
import { LayoutChangeEvent } from "react-native";
import { Text } from "../Text/Text";
import { AnimatedBox, View } from "../View/View";
import { styles } from "./ProgressBar.styles";

interface ProgressBarProps {
  value: number;
  primaryColor?: Color;
  secondaryColor?: Color;
  maxValue?: number;
  height?: number;
  gridBackground?: boolean;
  showProgressValue?: boolean;
}

export function ProgressBar({
  value,
  primaryColor = "color262626",
  secondaryColor = "white60",
  maxValue = 100,
  height = normalizedSizes.size8,
  gridBackground = false,
  showProgressValue = false,
}: ProgressBarProps): ReactElement {
  const sv = useSharedValue(0);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    sv.value = withTiming(1, {
      duration: 500,
      easing: Easing.out(Easing.ease),
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const targetWidth = (value / maxValue) * containerWidth;
    return {
      width: interpolate(
        sv.value,
        [0, 1],
        [0, targetWidth],
        Extrapolation.CLAMP,
      ),
    };
  });
  const onLayoutChange = useCallback((event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  }, []);

  return (
    <View
      style={{ ...styles.container, height: height }}
      onLayout={onLayoutChange}
      color={gridBackground ? undefined : secondaryColor}
    >
      {/* {gridBackground && (
        <Image
          source={image.ImgOverlayProgress}
          style={StyleSheet.absoluteFill}
        />
      )} */}
      <AnimatedBox
        isFlex
        style={[
          {
            ...styles.progressBar,
            backgroundColor: colorPrimitives[primaryColor],
          },
          animatedStyle,
        ]}
      >
        {showProgressValue && (
          <Text color="white" fontWeight="bold" fontSize="size12">
            {`${value}%`}
          </Text>
        )}
      </AnimatedBox>
    </View>
  );
}
