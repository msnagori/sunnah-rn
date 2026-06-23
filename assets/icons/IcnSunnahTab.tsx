import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnSunnahTab = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={24}
    height={24}
    fill={ "none"} // Set None unless fill is strictly needed to prevent box fill
    {...props}
  >
    <Path
      d="M14.997 20.996v-7.999a1 1 0 0 0-1-1h-4a1 1 0 0 0-.999 1v7.999"
      stroke={props.color || props.stroke || "#fff"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M3 9.998a2 2 0 0 1 .708-1.528l6.999-5.997a2 2 0 0 1 2.581 0l6.999 5.997a2 2 0 0 1 .709 1.528v8.998a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.998Z"
      stroke={props.color || props.stroke || "#fff"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
