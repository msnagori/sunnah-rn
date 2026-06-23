import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnEyeWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M2.062 12.346a1 1 0 0 1 0-.696 10.748 10.748 0 0 1 19.872 0 1 1 0 0 1 0 .696 10.748 10.748 0 0 1-19.872 0Z"
      stroke="#fff"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M11.998 14.997a3 3 0 1 0 0-5.999 3 3 0 0 0 0 5.999Z"
      stroke="#fff"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
