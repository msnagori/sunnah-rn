import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnDownloadedWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={20}
      height={20}
      fill="none"
      {...props}
    >
      <Path
        d="M17.497 12.497v3.333a1.666 1.666 0 0 1-1.667 1.666H4.166A1.666 1.666 0 0 1 2.5 15.83v-3.333"
        stroke="#fff"
        strokeWidth={1.666}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="m5.832 8.332 4.166 4.166 7.004-7.996"
        stroke="#fff"
        strokeWidth={1.666}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
