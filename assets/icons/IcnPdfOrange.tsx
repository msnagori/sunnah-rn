import type { ReactElement } from "react";
import Svg, { G, Path, type SvgProps } from "react-native-svg";

export const IcnPdfOrange = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G
      opacity={0.6}
      stroke={props.stroke ?? "#D9AD56"}
      strokeWidth={1.666}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M14.486 3.655H6.988A1.666 1.666 0 0 0 5.32 5.322v13.33a1.666 1.666 0 0 0 1.667 1.666h9.998a1.666 1.666 0 0 0 1.666-1.666V7.822l-4.166-4.167Z" />
      <Path d="M13.653 3.655v3.333a1.666 1.666 0 0 0 1.666 1.666h3.333M10.32 9.487H8.654M15.32 12.82H8.653M15.32 16.153H8.653" />
    </G>
  </Svg>
  );
};
