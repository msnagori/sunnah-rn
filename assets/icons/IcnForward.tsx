import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnForward = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={props.width ?? 32}
      height={props.height ?? 32}
      viewBox="0 0 32 32"
      fill="none"
      {...props}
    >
      <Path
        d="m16.293 13.566 5.977-4.782-2.988-2.391-2.99-2.391v9.564Z"
        stroke={props.color ?? "#4A5565"}
        strokeWidth={props.strokeWidth ?? 1.196}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="m21.3 8.635-4.485-3.587v7.623L21.3 8.635Z"
        fill={props.color ?? "#4A5565"}
        stroke={props.color ?? "#4A5565"}
        strokeWidth={0.448}
      />
      <Path
        d="M20.1 9.442a8.808 8.808 0 0 0-6.734-.65A8.842 8.842 0 0 0 11.8 25.055a8.853 8.853 0 0 0 6.738.657 8.853 8.853 0 0 0 5.867-11.05"
        stroke={props.color ?? "#4A5565"}
        strokeWidth={2.676}
        strokeMiterlimit={10}
        strokeLinecap="round"
      />
    </Svg>
  );
};
