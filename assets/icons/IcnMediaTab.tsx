import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnMediaTab = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      d="M3 13.997h2.999a2 2 0 0 1 2 2v3a2 2 0 0 1-2 1.999h-1a2 2 0 0 1-2-2v-6.998a8.998 8.998 0 1 1 17.997 0v6.998a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-1.999h3"
      stroke={props.color || props.stroke || "#fff"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
