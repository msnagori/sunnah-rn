import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnMySunnahTab = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      d="M10.266 20.996a2 2 0 0 0 3.464 0M3.261 15.323A1 1 0 0 0 4 16.997h15.997a1 1 0 0 0 .74-1.673c-1.33-1.37-2.74-2.828-2.74-7.326A5.999 5.999 0 1 0 6 7.998c0 4.498-1.41 5.955-2.738 7.325Z"
      stroke={props.color || props.stroke || "#fff"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
