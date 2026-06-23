import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnHeadphoneBold = (props: SvgProps): ReactElement => {
  return (
   <Svg
    width={14}
    height={14}
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <Path
      d="M1.75 8.167H3.5a1.167 1.167 0 0 1 1.167 1.166v1.75A1.167 1.167 0 0 1 3.5 12.25h-.583a1.167 1.167 0 0 1-1.167-1.167V7a5.25 5.25 0 1 1 10.5 0v4.083a1.167 1.167 0 0 1-1.167 1.167H10.5a1.167 1.167 0 0 1-1.167-1.167v-1.75A1.167 1.167 0 0 1 10.5 8.167h1.75"
      stroke={props.stroke ?? "#006838"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
