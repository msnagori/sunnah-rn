import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnBackwardWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={props.width || 17}
      height={props.height || 17}
      fill="none"
      viewBox="0 0 17 17"
      {...props}
    >
      <Path
        d="m7.345 4.81-2.51-2.205L6.09 1.503 7.345.4v4.41Z"
        stroke="#fff"
        strokeWidth={0.802}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M5.242 2.537 7.125.883v3.515L5.242 2.537Z"
        fill="#fff"
        stroke="#fff"
        strokeWidth={0.301}
      />
      <Path
        d="M6.477 2.574a5.907 5.907 0 0 1 4.504.54 5.929 5.929 0 0 1-1.306 10.878 5.936 5.936 0 0 1-4.507-.536 5.936 5.936 0 0 1-2.26-8.08"
        stroke="#fff"
        strokeWidth={1.29}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
};
