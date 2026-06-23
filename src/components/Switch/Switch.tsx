import React, { type ReactElement, useEffect } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { colorPrimitives } from "@/theme";
import { styles } from "./Switch.styles";

const DURATION = 200;

export type Callback<T> = (item: T) => void;

interface SwitchProps {
  onChange: () => void;
  isToggled: boolean;
}

export const Switch = ({ onChange, isToggled }: SwitchProps): ReactElement => {
  const toggledOffset = 26;
  const offset = useSharedValue(isToggled ? toggledOffset : 0);
  const color = useSharedValue(
    isToggled ? colorPrimitives["color262626"] : colorPrimitives.frostedGray,
  );

  const animatedStyles = {
    toggleStyle: useAnimatedStyle(() => ({
      transform: [{ translateX: offset.value }],
    })),
    toggleInnerStyle: useAnimatedStyle(() => ({
      backgroundColor: color.value,
    })),
  };

  useEffect(() => {
    offset.value = withTiming(isToggled ? toggledOffset : 0, {
      easing: Easing.ease,
      duration: DURATION,
    });
    color.value = withTiming(
      isToggled ? colorPrimitives["color262626"] : colorPrimitives.frostedGray,
      {
        duration: DURATION,
      },
    );
  }, [isToggled, offset, color, toggledOffset]);

  const flatBackgroundStyle = [
    styles.flatBackground,
    animatedStyles.toggleInnerStyle,
  ];

  return (
    <Pressable
      style={styles.container}
      onPressIn={() => {
        onChange();
      }}
    >
      <Animated.View style={flatBackgroundStyle} />

      <Animated.View style={[styles.toggle, animatedStyles.toggleStyle]}>
        <Animated.View style={[StyleSheet.absoluteFill]} />
      </Animated.View>
    </Pressable>
  );
};
