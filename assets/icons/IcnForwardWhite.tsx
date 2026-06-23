import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnForwardWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={props.width || 17}
      height={props.height || 17}
      viewBox="0 0 17 17"
      fill="none"
      {...props}
    >
      <Path
        d="m8.804 4.81 2.51-2.205-1.255-1.102L8.804.4v4.41Z"
        stroke="#fff"
        strokeWidth={0.802}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10.906 2.537 9.023.883v3.515l1.883-1.861Z"
        fill="#fff"
        stroke="#fff"
        strokeWidth={0.301}
      />
      <Path
        d="M9.672 2.574a5.906 5.906 0 0 0-4.504.54 5.929 5.929 0 0 0 1.305 10.878 5.936 5.936 0 0 0 4.508-.536 5.936 5.936 0 0 0 2.259-8.08"
        stroke="#fff"
        strokeWidth={1.29}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
};
