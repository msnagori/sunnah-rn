import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnInfoWhite = (props: SvgProps): ReactElement => {
  return (
     <Svg
    width={30}
    height={30}
    fill="none"
    viewBox="0 0 30 30"
    {...props}
  >
    <Path
      d="M15 27.5c6.904 0 12.5-5.596 12.5-12.5S21.904 2.5 15 2.5 2.5 8.096 2.5 15 8.096 27.5 15 27.5ZM15 20v-5M15 10h.012"
      stroke="#fff"
      strokeWidth={1.666}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
