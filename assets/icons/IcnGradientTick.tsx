import type { ReactElement } from "react";
import Svg, { ClipPath, Defs, G, LinearGradient, Path, Stop, type SvgProps } from "react-native-svg";

export const IcnGradientTick = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={36}
      height={36}
      fill="none"
      {...props}
    >
      <G clipPath="url(#a)">
        <Path
          d="M36 18c0-9.941-8.059-18-18-18S0 8.059 0 18s8.059 18 18 18 18-8.059 18-18Z"
          fill="url(#b)"
        />
        <Path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.328 21.884c1.987-1.99 7.927-7.931 9.444-9.454a1.257 1.257 0 0 1 1.417-.338 1.192 1.192 0 0 1 .805 1.088 1.298 1.298 0 0 1-.434 1.066c-.821.811-7.247 7.245-10.146 10.143a1.327 1.327 0 0 1-2.187-.006c-1.923-1.924-2.844-2.848-4.771-4.767a1.321 1.321 0 0 1-.452-1.1 1.187 1.187 0 0 1 .816-1.077 1.231 1.231 0 0 1 1.358.3c.654.64 3.064 3.058 4.15 4.145Z"
          fill="#fff"
        />
      </G>
      <Defs>
        <LinearGradient
          id="b"
          x1={5.508}
          y1={30.996}
          x2={30.996}
          y2={5.652}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#266F2E" />
          <Stop offset={1} stopColor="#32913C" />
        </LinearGradient>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h36v36H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
