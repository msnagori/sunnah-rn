import React, { forwardRef, type ForwardedRef, type ReactElement } from "react";
import { View as RNView, type ViewProps } from "react-native";
import Animated from "react-native-reanimated";

import {
  Color,
  colorPrimitives,
  normalizedSizes,
  normalizedSizesWidth,
  Sizes,
} from "@/theme";
import { styles } from "./View.styles";

export interface BoxProps extends ViewProps {
  space?: Sizes;
  row?: boolean;
  isFlex?: boolean;
  px?: Sizes;
  py?: Sizes;
  p?: Sizes;
  m?: Sizes;
  mx?: Sizes;
  my?: Sizes;
  radius?: Sizes;
  center?: boolean;
  centerX?: boolean;
  centerY?: boolean;
  color?: Color;
  width?: Sizes;
  height?: Sizes;
  maxHeight?: Sizes;
  isAbsolute?: boolean;
}

export const View = forwardRef<RNView, BoxProps>(
  (
    {
      isFlex,
      row,
      radius,
      p,
      px,
      py,
      m,
      mx,
      my,
      space,
      center,
      centerX,
      centerY,
      color = "clear",
      style,
      width,
      height,
      maxHeight,
      isAbsolute = false,
      ...rest
    }: BoxProps,
    ref: ForwardedRef<RNView>,
  ): ReactElement => (
    <RNView
      ref={ref}
      style={[
        isFlex && { flex: 1 },
        height && { height: normalizedSizes[height] },
        p && { padding: normalizedSizes[p] },
        px && { paddingHorizontal: normalizedSizesWidth[px] },
        py && { paddingVertical: normalizedSizes[py] },
        m && { margin: normalizedSizes[m] },
        mx && { marginHorizontal: normalizedSizesWidth[mx] },
        my && { marginVertical: normalizedSizes[my] },
        space && { gap: normalizedSizes[space] },
        maxHeight && { maxHeight: normalizedSizes[maxHeight] },
        width && { width: normalizedSizes[width] },
        radius && { borderRadius: normalizedSizes[radius] },

        {
          backgroundColor: colorPrimitives[color],
        },
        (row ?? false) && styles.row,
        (center ?? false) && styles.center,
        (centerX ?? false) && styles.centerX,
        (centerY ?? false) && styles.centerY,
        isAbsolute && styles.absolute,
        style,
      ]}
      {...rest}
    />
  ),
);

View.displayName = "View";

export const AnimatedBox = Animated.createAnimatedComponent(View);
