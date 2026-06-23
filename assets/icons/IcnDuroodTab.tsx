import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnDuroodTab = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={24}
    fill={props.color || props.fill || "#fff"}
    {...props}
  >
    <Path
      d="m22.093 12-2.004-2.629.076-3.305-3.168-.946-1.878-2.722L12 3.497 8.88 2.398 7.002 5.12l-3.168.946.077 3.305L1.906 12l2.005 2.629-.077 3.304 3.168.947 1.878 2.722 3.12-1.1 3.12 1.1 1.877-2.722 3.169-.947-.077-3.305L22.093 12ZM12 14.534a2.534 2.534 0 1 1 0-5.068 2.534 2.534 0 0 1 0 5.068Z"
      fill={props.color || props.fill || "#fff"}
    />
  </Svg>
  );
};
