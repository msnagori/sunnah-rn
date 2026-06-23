import {
  Color,
  colorPrimitives,
  FontFamily,
  fonts,
  Fonts,
  FontWeightOptions,
  getFontFamily,
} from "@/theme";
import React, { type ReactElement } from "react";
import { Text as RnText, type TextProps as RNTextProps } from "react-native";
import { styles } from "./Text.styles";

export interface TextProps extends RNTextProps {
  color?: Color;
  center?: boolean;
  underline?: boolean;
  fontWeight?: FontWeightOptions;
  fontFamily?: FontFamily;
  fontSize?: Fonts;
  lineHeight?: number;
  textFit?: boolean;
  allowLineHeight?: boolean;
  allowShrink?: boolean;
}
export const Text = ({
  color = "white",
  fontWeight = "regular",
  fontFamily = "Montserrat",
  center,
  underline = false,
  fontSize = "size16",
  lineHeight,
  textFit = false,
  allowLineHeight = true,
  allowShrink = false,
  style,
  ...rest
}: TextProps): ReactElement => {
  return (
    <RnText
      allowFontScaling={rest.allowFontScaling ?? false}
      style={[
        {
          fontFamily: getFontFamily(fontWeight, fontFamily),
          fontSize: fonts[fontSize].fontSize,
          color: colorPrimitives[color],
        },
        allowLineHeight && {
          lineHeight: lineHeight ?? fonts[fontSize].lineHeight,
        },
        allowShrink && { flexShrink: 1 },
        (center ?? false) && styles.center,
        styles.letterSpacing,
        underline && styles.underline,
        styles.verticalAlignText,
        textFit && { flex: 1 },

        style,
      ]}
      {...rest}
    />
  );
};
