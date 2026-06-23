import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnHeartWhite = (props: SvgProps): ReactElement => {
  return (
     <Svg
    width={30}
    height={30}
    viewBox="0 0 30 30"
    fill={props.fill ??"none"}
    {...props}
  >
    <Path
      d="M20.625 4.244c3.457 0 6.162 2.695 6.162 6.162 0 2.122-.951 4.109-2.77 6.333-1.825 2.234-4.451 4.62-7.684 7.551l-.001.001L15 25.504l-1.332-1.213-.001-.001-2.309-2.102c-2.187-2.013-4.006-3.773-5.376-5.449-1.818-2.224-2.77-4.211-2.77-6.333 0-3.467 2.706-6.162 6.163-6.162 1.96 0 3.852.916 5.084 2.352l.541.63.541-.63c1.232-1.436 3.125-2.352 5.084-2.352Z"
      stroke={props.stroke ?? "#fff"}
      strokeWidth={1.427}
    />
  </Svg>
  );
};
