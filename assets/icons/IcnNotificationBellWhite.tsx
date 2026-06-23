import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnNotificationBellWhite = (props: SvgProps): ReactElement => {
  return (
     <Svg
    width={16}
    height={16}
    fill={props.fill ?? "none"}
    viewBox="0 0 16 16"
    {...props}
  >
    <Path
      d="M6.844 13.997a1.333 1.333 0 0 0 2.309 0M2.174 10.215a.666.666 0 0 0 .492 1.116h10.665a.668.668 0 0 0 .493-1.115c-.887-.914-1.826-1.885-1.826-4.884a4 4 0 0 0-7.999 0c0 2.999-.94 3.97-1.825 4.883Z"
      stroke={props.stroke ?? "#fff"}
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
