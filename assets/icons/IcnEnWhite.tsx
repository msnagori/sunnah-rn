import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnEnWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      {...props}
    >
      <Path
        d="M17 14h1.666v.63a3.75 3.75 0 0 1 5.834 3.12v4.583h-1.667V17.75a2.086 2.086 0 0 0-2.083-2.083 2.086 2.086 0 0 0-2.084 2.083v4.583H17V14Zm-1.667-5v1.667H8.666v4.166h6.667V16.5H8.666v4.167h6.667v1.666H7V9h8.333Z"
        fill="#fff"
      />
    </Svg>
  );
};
