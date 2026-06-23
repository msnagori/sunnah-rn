import type { ReactElement } from "react";
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop, type SvgProps } from "react-native-svg";

export const IcnDone = (props: SvgProps): ReactElement => {
  return (
     <Svg  width={36} height={36} {...props}>
    <Defs>
      <LinearGradient
        id="a"
        x1={0.153}
        y1={0.861}
        x2={0.861}
        y2={0.157}
        gradientUnits="objectBoundingBox"
      >
        <Stop offset={0} stopColor="#266f2e" />
        <Stop offset={1} stopColor="#32913c" />
      </LinearGradient>
    </Defs>
    <G transform="translate(-511 -2413)">
      <Rect
        data-name="Rectangle 20"
        width={36}
        height={36}
        rx={18}
        transform="translate(511 2413)"
        fill="url(#a)"
      />
      <G data-name="Group 29">
        <Path
          data-name="Path 1449"
          d="M526.328 2434.883c1.987-1.989 7.927-7.931 9.444-9.453a1.257 1.257 0 0 1 1.417-.338 1.192 1.192 0 0 1 .805 1.087 1.3 1.3 0 0 1-.434 1.066c-.821.812-7.247 7.245-10.146 10.143a1.327 1.327 0 0 1-2.187-.006c-1.923-1.923-2.844-2.848-4.771-4.767a1.321 1.321 0 0 1-.452-1.1 1.187 1.187 0 0 1 .816-1.077 1.231 1.231 0 0 1 1.358.3c.654.641 3.064 3.058 4.15 4.145Z"
          fill="#fff"
          fillRule="evenodd"
        />
      </G>
    </G>
  </Svg>
  );
};
