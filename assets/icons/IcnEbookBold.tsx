import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnEbookBold = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={14}
    height={14}
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <Path
      d="M7 4.083v8.167M1.75 10.5a.583.583 0 0 1-.584-.583V2.333a.583.583 0 0 1 .584-.583h2.916A2.333 2.333 0 0 1 7 4.083 2.333 2.333 0 0 1 9.333 1.75h2.917a.583.583 0 0 1 .583.583v7.584a.583.583 0 0 1-.583.583h-3.5A1.75 1.75 0 0 0 7 12.25a1.75 1.75 0 0 0-1.75-1.75h-3.5Z"
      stroke={props.stroke ?? "#006838"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
