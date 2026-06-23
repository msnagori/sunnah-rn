import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnHeadphone = (props: SvgProps): ReactElement => {
  return (
   <Svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <Path
      d="M2.5 11.664h2.499a1.666 1.666 0 0 1 1.666 1.666v2.5A1.666 1.666 0 0 1 5 17.496h-.833A1.666 1.666 0 0 1 2.5 15.83V9.998a7.498 7.498 0 0 1 14.997 0v5.832a1.666 1.666 0 0 1-1.667 1.666h-.833a1.666 1.666 0 0 1-1.666-1.666v-2.5a1.666 1.666 0 0 1 1.666-1.666h2.5"
      stroke={props.stroke ?? "#99A1AF"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
