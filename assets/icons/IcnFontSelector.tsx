import type { ReactElement } from "react";
import Svg, { Circle, Defs, G, LinearGradient, Stop, type SvgProps } from "react-native-svg";

export const IcnFontSelector = (props: SvgProps): ReactElement => {
  return (
     <Svg width={24} height={24} {...props}>
    <Defs>
      <LinearGradient
        id="a"
        x1={0.849}
        y1={0.147}
        x2={0.151}
        y2={0.865}
        gradientUnits="objectBoundingBox"
      >
        <Stop offset={0} stopColor="#f5cf59" />
        <Stop offset={1} stopColor="#ac8409" />
      </LinearGradient>
    </Defs>
    <G transform="translate(-74 -850)">
      <Circle
        data-name="Ellipse 51"
        cx={12}
        cy={12}
        r={12}
        transform="translate(74 850)"
        fill="url(#a)"
      />
      <Circle
        data-name="Ellipse 52"
        cx={4}
        cy={4}
        r={4}
        transform="translate(82 858)"
        fill="#fff"
      />
    </G>
  </Svg>
  );
};
