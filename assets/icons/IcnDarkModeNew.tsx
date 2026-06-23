import type { ReactElement } from "react";
import Svg, { Circle, Path, type SvgProps } from "react-native-svg";

export const IcnDarkModeNew = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={32}
      height={32}
      fill="none"
      {...props}
    >
      <Circle cx={16} cy={16} r={12} fill="#fff" />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 16a16 16 0 1 1 32 0 16 16 0 0 1-32 0Zm16-.043a5.623 5.623 0 0 1 5.623-5.621c.571 0 1.008-.686.59-1.074a9.134 9.134 0 1 0 0 13.394c.418-.389-.019-1.077-.59-1.077A5.623 5.623 0 0 1 16 15.957Z"
        fill="#002340"
      />
    </Svg>
  );
};
