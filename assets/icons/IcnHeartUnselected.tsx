import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnHeartUnselected = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={22}
    viewBox="0 0 24 22"
    fill="none"
    {...props}
  >
    <Path
      d="M16.898.665c3.223 0 5.746 2.512 5.746 5.745 0 1.978-.887 3.83-2.582 5.905-1.703 2.082-4.15 4.307-7.165 7.04l-1.244 1.13-1.24-1.13h-.002l-2.151-1.96c-2.04-1.877-3.737-3.518-5.014-5.08C1.551 10.24.666 8.388.665 6.41.665 3.177 3.187.665 6.41.665c1.827 0 3.59.854 4.74 2.192l.504.588.505-.588C13.308 1.52 15.072.665 16.9.665Z"
      fill="#F3F4F6"
      stroke="#4A5565"
      strokeWidth={1.33}
    />
  </Svg>
  );
};
