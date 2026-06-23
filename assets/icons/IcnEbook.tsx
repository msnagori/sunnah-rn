import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnEbook = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <Path
      d="M9.998 5.832v11.664M2.5 14.996a.833.833 0 0 1-.834-.833V3.333a.833.833 0 0 1 .833-.834h4.166a3.333 3.333 0 0 1 3.333 3.333 3.333 3.333 0 0 1 3.333-3.333h4.165a.833.833 0 0 1 .834.833v10.831a.833.833 0 0 1-.834.833h-4.999a2.5 2.5 0 0 0-2.5 2.5 2.5 2.5 0 0 0-2.499-2.5H2.5Z"
      stroke={props.stroke ?? "#99A1AF"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
