import type { ReactElement } from "react";
import Svg, { G, Path, type SvgProps } from "react-native-svg";

export const IcnAudioGreen = (props: SvgProps): ReactElement => {
  return (
     <Svg
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <G
      opacity={0.6}
      stroke={props.stroke ?? "#006838"}
      strokeWidth={1.666}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path d="M11.154 5.907a.587.587 0 0 0-1.003-.415L7.331 8.31a1.166 1.166 0 0 1-.83.344H4.488a.833.833 0 0 0-.833.833v4.999a.833.833 0 0 0 .833.833h2.013a1.169 1.169 0 0 1 .83.344l2.82 2.82a.588.588 0 0 0 1.003-.416V5.907ZM15.32 9.487a4.166 4.166 0 0 1 0 5M18.122 17.29a7.499 7.499 0 0 0 0-10.605" />
    </G>
  </Svg>
  );
};
