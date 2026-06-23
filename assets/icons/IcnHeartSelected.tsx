import theme from "@/theme/theme";
import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnHeartSelected = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={22}
    viewBox="0 0 24 22"
    fill="none"
    {...props}
  >
    <Path
      d="m11.654 21.385-1.69-1.538C3.962 14.404 0 10.803 0 6.41 0 2.809 2.82 0 6.41 0c2.028 0 3.974.944 5.244 2.424C12.924.944 14.871 0 16.898 0c3.59 0 6.41 2.809 6.41 6.41 0 4.393-3.962 7.995-9.964 13.437l-1.69 1.538Z"
      fill={props.fill ?? theme.colors.primary}
    />
  </Svg>
  );
};
