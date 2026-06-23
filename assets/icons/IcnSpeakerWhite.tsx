import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnSpeakerWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={80}
      height={80}
      fill="none"
      viewBox="0 0 80 80"
      {...props}
    >
      <Path
        d="M36.66 15.67a2.35 2.35 0 0 0-4.01-1.66L21.372 25.286a4.666 4.666 0 0 1-3.322 1.376H9.998a3.333 3.333 0 0 0-3.333 3.333V49.99a3.333 3.333 0 0 0 3.333 3.333h8.052a4.665 4.665 0 0 1 3.322 1.376l11.275 11.278a2.35 2.35 0 0 0 4.012-1.663V15.67ZM53.322 29.994a16.663 16.663 0 0 1 0 19.996M64.533 61.201a29.994 29.994 0 0 0 0-42.418"
        stroke="#fff"
        strokeWidth={4.999}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
