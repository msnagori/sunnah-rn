import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnBackward = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={props.width ?? 32}
      height={props.height ?? 32}
      fill="none"
      viewBox="0 0 32 32"
      {...props}
    >
      <Path
        d="M15.7 13.566 9.724 8.784l2.989-2.391L15.7 4.002v9.564Z"
        stroke={props.color ?? "#4A5565"}
        strokeWidth={props.strokeWidth ?? 1.196}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="m10.694 8.635 4.484-3.587v7.623l-4.484-4.036Z"
        fill={props.color ?? "#4A5565"}
        stroke={props.color ?? "#4A5565"}
        strokeWidth={0.448}
      />
      <Path
        d="M11.893 9.442a8.808 8.808 0 0 1 6.734-.65 8.842 8.842 0 0 1 1.567 16.263 8.853 8.853 0 0 1-6.738.657 8.853 8.853 0 0 1-5.867-11.05"
        stroke={props.color ?? "#4A5565"}
        strokeWidth={2.676}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
};
