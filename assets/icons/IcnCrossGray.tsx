import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnCrossGray = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={14}
      height={14}
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="m6.676 7.934 5.12 5.12a.905.905 0 0 0 1.28-1.28l-5.12-5.12 5.12-5.12a.905.905 0 0 0-1.28-1.28l-5.12 5.12-5.12-5.12a.905.905 0 0 0-1.279 1.28l5.12 5.12-5.12 5.12a.905.905 0 1 0 1.28 1.28l5.12-5.12Z"
        fill="#99A1AF"
      />
    </Svg>
  );
};
